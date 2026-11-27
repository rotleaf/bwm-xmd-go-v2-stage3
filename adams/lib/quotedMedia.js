const { normalizeJid, accountAliases } = require('./accountIdentity');
const { downloadQuotedMediaMessage, mediaUrl } = require('./quotedMediaDownload');
const { reportQuotedMedia, reportMediaRefresh, reportMediaOutcome, reportPhoneRecovery } = require('./quotedMediaDiagnostics');
const { requestOriginalMedia } = require('./linkedPhoneMedia');
const { validMediaKey, mediaScore, nativeAliases, nativeAlternate, identityAliases, quoteKeyMatches, selectQuotedMedia } = require('./quotedMediaSelection');

const wrappers = [
    'ephemeralMessage', 'viewOnceMessage', 'viewOnceMessageV2',
    'viewOnceMessageV2Extension', 'documentWithCaptionMessage', 'groupStatusMessageV2'
];

function unwrap(message) {
    for (let depth = 0; message && depth < 12; depth++) {
        if (message.imageMessage || message.videoMessage || message.audioMessage) return message;
        const wrapper = wrappers.find(name => message[name]?.message);
        if (wrapper) message = message[wrapper].message;
        else if (message.message) message = message.message;
        else return null;
    }
    return null;
}

function quotedContext(message) {
    for (let depth = 0; message && depth < 12; depth++) {
        for (const value of Object.values(message)) {
            if (value?.contextInfo?.quotedMessage) return value.contextInfo;
        }
        const wrapper = wrappers.find(name => message[name]?.message);
        if (!wrapper) break;
        message = message[wrapper].message;
    }
    return {};
}

async function createMediaMatcher(client, key, type, quotedMedia) {
    const chats = await identityAliases(client, key.remoteJid, key.remoteJidAlt);
    const authors = await identityAliases(client, key.participant);
    const match = stored => {
        const storedKey = stored?.key;
        if (storedKey?.id !== key.id ||
            ![...nativeAliases(storedKey.remoteJid, storedKey.remoteJidAlt)].some(chat => chats.has(chat)) ||
            Boolean(storedKey.fromMe) !== key.fromMe) return null;
        if (key.remoteJid.endsWith('@g.us') &&
            ![...nativeAliases(storedKey.participant, storedKey.participantAlt)]
                .some(author => authors.has(author))) return null;
        const media = unwrap(stored.message)?.[`${type}Message`];
        if (!media?.mediaKey) return null;
        // Never mix a quote's ciphertext with an unrelated message's key.
        const bytes = value => typeof value === 'string'
            ? Buffer.from(value, 'base64') : Buffer.from(value);
        try {
            if (validMediaKey(quotedMedia) &&
                !bytes(quotedMedia.mediaKey).equals(bytes(media.mediaKey))) return null;
        } catch { return null; }
        return { ...media };
    };
    return { chats, match };
}

async function recoverStoredMedia(client, store, key, type, quotedMedia) {
    if (!key.id || !key.remoteJid || typeof store?.loadMessage !== 'function') return quotedMedia;
    try {
        if (validMediaKey(quotedMedia)) {
            mediaUrl(quotedMedia);
            return quotedMedia;
        }
    } catch { /* Try the original already received by this bot. */ }
    const { chats, match } = await createMediaMatcher(client, key, type, quotedMedia);
    let best = quotedMedia;
    for (const chat of chats) {
        let stored;
        try { stored = await store.loadMessage(chat, key.id); } catch { continue; }
        const media = match(stored);
        if (validMediaKey(media) && mediaScore(media) > mediaScore(best)) best = media;
        if (mediaScore(best) === 3) break;
    }
    return best;
}

async function retrieveQuotedMedia(client, context, download) {
    const info = quotedContext(context.mek?.message);
    const ownIds = new Set([client.user?.id, client.user?.lid].map(normalizeJid).filter(Boolean));
    // A verified local mapping can identify our own LID even when user.lid is
    // absent. Never equate the numeric portions of unrelated PN and LID JIDs.
    for (const own of [...ownIds]) {
        for (const alias of await accountAliases(client, own)) ownIds.add(alias);
    }
    // Raw reply context anchors the original identity. A normalized envelope
    // must not override it with a different message, chat, author or direction.
    const rawKey = info.stanzaId ? {
        id: info.stanzaId,
        remoteJid: normalizeJid(info.remoteJid || context.mek?.key?.remoteJid || context.from),
        participant: normalizeJid(info.participant),
        participantAlt: normalizeJid(info.participantAlt),
        ...(info.participant ? { fromMe: ownIds.has(normalizeJid(info.participant)) } : {})
    } : null;
    const suppliedKey = context.quoted?.key || {};
    const originalKey = rawKey && !await quoteKeyMatches(client, rawKey, suppliedKey) ? {} : suppliedKey;
    const remoteJid = rawKey?.remoteJid ||
        normalizeJid(originalKey.remoteJid || info.remoteJid || context.mek?.key?.remoteJid || context.from);
    const participant = rawKey?.participant || normalizeJid(originalKey.participant || info.participant ||
        context.quoted?.sender || context.quotedSender);
    const author = participant || remoteJid;
    const remoteJidAlt = nativeAlternate(remoteJid, originalKey.remoteJidAlt, originalKey.remoteJid,
        remoteJid === normalizeJid(context.mek?.key?.remoteJid) ? context.mek?.key?.remoteJidAlt : undefined);
    const participantAlt = nativeAlternate(participant, originalKey.participantAlt,
        originalKey.participant, info.participantAlt);
    const key = {
        ...originalKey,
        remoteJid,
        id: rawKey?.id || originalKey.id || context.quotedKey,
        fromMe: typeof originalKey.fromMe === 'boolean' ? originalKey.fromMe : ownIds.has(author),
        ...(participant ? { participant } : {}),
        ...(participantAlt ? { participantAlt } : {}),
        ...(remoteJidAlt ? { remoteJidAlt } : {})
    };
    // Main-bot quotes are raw content; sub-bot quotes can also be envelopes.
    const selected = await selectQuotedMedia(client, context, info, key, unwrap);
    if (!selected) throw Object.assign(new Error('Unsupported quoted media'), { code: 'NO_QUOTED_MEDIA' });
    const { type, original: message } = selected;
    let media = selected.media;
    media = await recoverStoredMedia(client, context.store, key, type, media);
    const envelope = { key, message: { [`${type}Message`]: media } };
    const canRefresh = key.id && key.remoteJid &&
        (!key.remoteJid.endsWith('@g.us') || key.participant) &&
        typeof client.updateMediaMessage === 'function';
    reportQuotedMedia(client, key, { [`${type}Message`]: message[`${type}Message`] },
        envelope.message, typeof context.store?.loadMessage === 'function', canRefresh);
    if ((!validMediaKey(media) || (mediaScore(media) !== 3 && !canRefresh)) &&
        typeof client.requestPlaceholderResend === 'function') {
        const { match } = await createMediaMatcher(client, key, type, media);
        reportPhoneRecovery(client, 'REQUESTED');
        try {
            media = await requestOriginalMedia(client, key, original => {
                const candidate = match(original);
                return validMediaKey(candidate) && (mediaScore(candidate) === 3 || canRefresh) ? candidate : null;
            });
            envelope.message = { [`${type}Message`]: media };
            reportPhoneRecovery(client, 'RECOVERED', envelope.message);
        } catch (error) {
            reportPhoneRecovery(client, error.code);
            throw error;
        }
    }
    // Baileys' refresh logger includes raw account IDs. Keep those out of the
    // console; the caller logs a safe error classification instead.
    const logger = { info() {}, warn() {}, error() {}, debug() {}, trace() {} };
    const buffer = await download(envelope, 'buffer', {}, canRefresh ? {
        logger,
        reuploadRequest: async message => {
            const refreshed = await client.updateMediaMessage(message);
            reportMediaRefresh(client, refreshed);
            return refreshed;
        }
    } : undefined);
    if (!Buffer.isBuffer(buffer) || !buffer.length) {
        const error = new Error('Empty media response');
        error.code = 'EMPTY_MEDIA';
        throw error;
    }
    reportMediaOutcome(client, 'DOWNLOAD_OK');
    if (type === 'audio') return { audio: buffer, mimetype: media.mimetype || 'audio/mpeg' };
    return { [type]: buffer, caption: media.caption || '' };
}

function mediaFailureCode(error) {
    if (['PHONE_RECOVERY_TIMEOUT', 'PHONE_RECOVERY_RATE_LIMITED', 'PHONE_RECOVERY_DISCONNECTED',
        'PHONE_RECOVERY_REQUEST_FAILED', 'PHONE_RECOVERY_IDENTITY_MISSING',
        'PHONE_RECOVERY_UNSUPPORTED'].includes(error?.code)) return error.code;
    if (error?.code === 'NO_QUOTED_MEDIA') return 'NO_QUOTED_MEDIA';
    if (error?.code === 'EMPTY_MEDIA') return 'EMPTY_MEDIA';
    if (error?.code === 'MEDIA_LOCATION_MISSING') return 'MEDIA_LOCATION_MISSING';
    if (error?.code === 'MEDIA_KEY_MISSING') return 'MEDIA_KEY_MISSING';
    const status = error?.output?.statusCode || error?.response?.status || error?.status;
    if ([403, 404, 410].includes(status)) return 'MEDIA_UNAVAILABLE';
    if (status === 408 || error?.code === 'ETIMEDOUT' || error?.code === 'ECONNRESET') return 'NETWORK_TIMEOUT';
    return 'MEDIA_REQUEST_FAILED';
}

async function runQuotedMediaCommand(from, client, context, download, privately = false) {
    if (!context.quotedMsg && !context.quoted && !quotedContext(context.mek?.message).quotedMessage) {
        return context.reply('📌 Reply to a media message to retrieve it.');
    }
    let content;
    try {
        content = await retrieveQuotedMedia(client, { ...context, from }, download);
    } catch (error) {
        const code = mediaFailureCode(error);
        reportMediaOutcome(client, code);
        console.error(`[${privately ? 'vv2' : 'vv'}] Retrieve failed: ${code}`);
        if (code === 'NO_QUOTED_MEDIA') return context.reply('❌ No image, video or audio was found in that reply.');
        if (code === 'PHONE_RECOVERY_RATE_LIMITED') {
            return context.reply('❌ Original-message recovery was requested recently. Wait 30 seconds before trying again.');
        }
        if (code === 'PHONE_RECOVERY_TIMEOUT') {
            return context.reply('❌ The linked phone did not return usable original media within 20 seconds. Keep that phone online and try again; if it still fails, ask the sender for a fresh copy.');
        }
        if (code.startsWith('PHONE_RECOVERY_')) {
            return context.reply('❌ I could not recover the original media from the linked phone. Check the bot’s WhatsApp connection and try again.');
        }
        if (code === 'MEDIA_LOCATION_MISSING' || code === 'MEDIA_KEY_MISSING') {
            return context.reply('❌ WhatsApp supplied an incomplete media quote, and I could not recover the original media details. Ask the sender to send a fresh copy.');
        }
        if (code === 'MEDIA_UNAVAILABLE') {
            return context.reply('❌ WhatsApp could not provide this media. It may have expired or no longer be available. Ask the sender to resend it.');
        }
        return context.reply('❌ Could not download this media. Try again; if it still fails, ask the sender to resend it.');
    }
    try {
        // A group command cannot be quoted in a different private chat.
        const destination = privately ? context.sender : from;
        const options = destination === from ? { quoted: context.mek } : {};
        await client.sendMessage(destination, content, options);
    } catch {
        console.error(`[${privately ? 'vv2' : 'vv'}] Delivery failed`);
        return context.reply(privately
            ? '❌ Media was retrieved, but I could not send it privately. Message the bot directly and try again.'
            : '❌ Media was retrieved, but sending it failed. Try again.');
    }
}

module.exports = { retrieveQuotedMedia, runQuotedMediaCommand, mediaFailureCode, downloadQuotedMediaMessage };
