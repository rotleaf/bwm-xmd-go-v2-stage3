const { createHmac, randomBytes } = require('node:crypto');
const { normalizeJid } = require('./accountIdentity');

const sessions = new WeakMap();
const wrappers = ['ephemeralMessage', 'viewOnceMessage', 'viewOnceMessageV2',
    'viewOnceMessageV2Extension', 'documentWithCaptionMessage', 'groupStatusMessageV2'];

function summarize(message) {
    for (let depth = 0; message && depth < 12; depth++) {
        for (const type of ['image', 'video', 'audio']) {
            const media = message[`${type}Message`];
            if (!media) continue;
            const key = media.mediaKey;
            const validKey = typeof key === 'string'
                ? Buffer.from(key, 'base64').length === 32
                : key instanceof Uint8Array && key.length === 32;
            return {
                type, hasMediaKey: Boolean(key), validMediaKey: validKey,
                hasUrl: typeof media.url === 'string' && Boolean(media.url),
                hasDirectPath: typeof media.directPath === 'string' && Boolean(media.directPath)
            };
        }
        const wrapper = wrappers.find(name => message[name]?.message);
        message = wrapper ? message[wrapper].message : message.message;
    }
    return null;
}

function installQuotedMediaDiagnostics(client, label, {
    now = Date.now, log = line => console.info(line),
    lifetimeMs = 30 * 60 * 1000, maxEntries = 300, maxReports = 40
} = {}) {
    // Commands may receive a Proxy around the socket. The event emitter is
    // shared by that proxy and the original socket, unlike object identity.
    if (sessions.has(client.ev)) return sessions.get(client.ev).stop;
    const salt = randomBytes(32);
    const entries = new Map();
    const deadline = now() + lifetimeMs;
    let timer;
    const state = {
        label: label === 'sub' ? 'sub' : 'main', entries, now, deadline,
        reports: 0, maxReports, log, active: true,
        fingerprint(chat, id) {
            if (typeof chat !== 'string' || typeof id !== 'string' || !id) return null;
            return createHmac('sha256', salt).update(JSON.stringify([normalizeJid(chat), id])).digest('hex');
        },
        stop() {
            if (!state.active) return;
            state.active = false;
            clearTimeout(timer);
            client.ev.off('messages.upsert', observe);
            client.ev.off('connection.update', connection);
            entries.clear();
            sessions.delete(client.ev);
        }
    };
    function observe(event) {
        if (now() >= deadline) return state.stop();
        for (const message of event?.messages || []) {
            const snapshot = summarize(message.message);
            if (!snapshot) continue;
            // Keep only presence flags, indexed by a per-socket salted digest.
            // No message content, media key, URL, account or message ID is retained.
            for (const chat of [message.key?.remoteJid, message.key?.remoteJidAlt]) {
                const digest = state.fingerprint(chat, message.key?.id);
                if (!digest || entries.has(digest)) continue;
                entries.set(digest, snapshot);
                while (entries.size > maxEntries) entries.delete(entries.keys().next().value);
            }
        }
    }
    function connection(update) {
        if (update.connection === 'close') state.stop();
    }
    sessions.set(client.ev, state);
    client.ev.on('messages.upsert', observe);
    client.ev.on('connection.update', connection);
    timer = setTimeout(state.stop, lifetimeMs);
    timer.unref?.();
    write(state, { stage: 'enabled' });
    return state.stop;
}

function write(state, fields) {
    if (!state?.active) return;
    if (state.now() >= state.deadline) return state.stop();
    if (state.reports >= state.maxReports) return;
    try {
        state.log(`[VV-DIAG] ${JSON.stringify({ bot: state.label, sample: ++state.reports, ...fields })}`);
    } catch { /* Diagnostics must not stop commands when console output fails. */ }
}

function reportQuotedMedia(client, key, quote, recovered, hasStore, canRefresh) {
    const state = sessions.get(client.ev);
    if (!state) return;
    const digest = state.fingerprint(key.remoteJid, key.id);
    const original = state.entries.get(digest) || null;
    write(state, {
        stage: 'quote', originalSeen: Boolean(original), original,
        quote: summarize(quote), recovered: summarize(recovered),
        hasOriginalMessageId: Boolean(key.id), hasOriginalChat: Boolean(key.remoteJid),
        hasOriginalAuthor: Boolean(key.participant),
        storeAvailable: Boolean(hasStore), canRefresh: Boolean(canRefresh)
    });
}

function reportMediaRefresh(client, message) {
    write(sessions.get(client.ev), { stage: 'refresh-result', media: summarize(message?.message) });
}

function reportMediaOutcome(client, outcome) {
    const allowed = ['DOWNLOAD_OK', 'NO_QUOTED_MEDIA', 'EMPTY_MEDIA', 'MEDIA_LOCATION_MISSING',
        'MEDIA_KEY_MISSING', 'MEDIA_UNAVAILABLE', 'NETWORK_TIMEOUT', 'MEDIA_REQUEST_FAILED',
        'PHONE_RECOVERY_TIMEOUT', 'PHONE_RECOVERY_RATE_LIMITED', 'PHONE_RECOVERY_DISCONNECTED',
        'PHONE_RECOVERY_REQUEST_FAILED', 'PHONE_RECOVERY_IDENTITY_MISSING', 'PHONE_RECOVERY_UNSUPPORTED'];
    write(sessions.get(client.ev), {
        stage: 'download-result', outcome: allowed.includes(outcome) ? outcome : 'MEDIA_REQUEST_FAILED'
    });
}

function reportPhoneRecovery(client, outcome, message) {
    const allowed = ['REQUESTED', 'RECOVERED', 'PHONE_RECOVERY_TIMEOUT', 'PHONE_RECOVERY_RATE_LIMITED',
        'PHONE_RECOVERY_DISCONNECTED', 'PHONE_RECOVERY_REQUEST_FAILED',
        'PHONE_RECOVERY_IDENTITY_MISSING', 'PHONE_RECOVERY_UNSUPPORTED'];
    write(sessions.get(client.ev), {
        stage: 'linked-phone', outcome: allowed.includes(outcome) ? outcome : 'PHONE_RECOVERY_REQUEST_FAILED',
        media: summarize(message)
    });
}

module.exports = {
    installQuotedMediaDiagnostics, reportQuotedMedia, reportMediaRefresh, reportMediaOutcome, reportPhoneRecovery
};
