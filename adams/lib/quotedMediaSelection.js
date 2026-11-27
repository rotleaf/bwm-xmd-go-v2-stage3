const { normalizeJid, accountAliases } = require('./accountIdentity');
const { mediaUrl } = require('./quotedMediaDownload');

function bytes(value) {
    return typeof value === 'string' ? Buffer.from(value, 'base64')
        : value instanceof Uint8Array ? Buffer.from(value) : null;
}

function validMediaKey(media) {
    return bytes(media?.mediaKey)?.length === 32;
}

function mediaScore(media) {
    let location = 0;
    try { mediaUrl(media); location = 1; } catch { /* An incomplete quote is still a candidate. */ }
    return (validMediaKey(media) ? 2 : 0) + location;
}

function nativeAliases(primary, alternate) {
    const jid = normalizeJid(primary);
    const aliases = new Set([jid].filter(Boolean));
    const alt = normalizeJid(alternate);
    // Only use explicit WhatsApp PN/LID pairs, never equal numeric portions or
    // arbitrary alternatives in the same namespace.
    if ((jid.endsWith('@lid') && alt.endsWith('@s.whatsapp.net')) ||
        (jid.endsWith('@s.whatsapp.net') && alt.endsWith('@lid'))) aliases.add(alt);
    return aliases;
}

async function identityAliases(client, primary, alternate) {
    const aliases = nativeAliases(primary, alternate);
    for (const alias of await accountAliases(client, primary)) aliases.add(alias);
    return aliases;
}

function nativeAlternate(primary, ...candidates) {
    return candidates.map(normalizeJid).find(candidate => nativeAliases(primary, candidate).size > 1);
}

async function quoteKeyMatches(client, expected, candidate = {}) {
    if (candidate.id && expected.id && candidate.id !== expected.id) return false;
    if (candidate.remoteJid && expected.remoteJid) {
        const chats = await identityAliases(client, expected.remoteJid, expected.remoteJidAlt);
        if (![...nativeAliases(candidate.remoteJid, candidate.remoteJidAlt)]
            .some(chat => chats.has(chat))) return false;
    }
    if (candidate.participant && expected.participant) {
        // An envelope's native key can supply a pair, but quoted context is not
        // an authority for claiming that two other accounts are the same.
        const authors = await identityAliases(client, expected.participant);
        if (![...nativeAliases(candidate.participant, candidate.participantAlt)]
            .some(author => authors.has(author))) return false;
    }
    if (typeof expected.fromMe === 'boolean' && typeof candidate.fromMe === 'boolean' &&
        expected.fromMe !== candidate.fromMe) return false;
    return true;
}

async function selectQuotedMedia(client, context, info, key, unwrap) {
    const sources = [info.quotedMessage, context.quotedMsg, context.quoted].filter(Boolean);
    const original = sources.map(unwrap).find(Boolean);
    if (!original) return null;
    const type = ['image', 'video', 'audio'].find(type => original[`${type}Message`]);
    const anchor = original[`${type}Message`];
    let best;
    for (const source of sources) {
        if (source.key && !await quoteKeyMatches(client, key, source.key)) continue;
        const media = unwrap(source)?.[`${type}Message`];
        if (!media) continue;
        // Select one intact candidate; never assemble a location and a key from
        // different encrypted files. Reject known key/hash conflicts.
        const conflict = ['mediaKey', 'fileSha256', 'fileEncSha256'].some(field => {
            const a = bytes(anchor[field]), b = bytes(media[field]);
            return a?.length === 32 && b?.length === 32 && !a.equals(b);
        });
        if (!conflict && (!best || mediaScore(media) > mediaScore(best))) best = media;
    }
    return best ? { type, original, media: { ...best } } : null;
}

module.exports = { validMediaKey, mediaScore, nativeAliases, nativeAlternate, identityAliases, quoteKeyMatches, selectQuotedMedia };
