const sessions = new WeakMap();
const failure = code => Object.assign(new Error(code), { code });

// One exact-message request, not a history sync. State follows the emitter so
// the main command proxy and the underlying connection share the same limits.
function requestOriginalMedia(client, key, accept, {
    timeoutMs = 20000, cooldownMs = 30000, now = Date.now
} = {}) {
    if (typeof client.requestPlaceholderResend !== 'function' || !client.ev?.on || !client.ev?.off) {
        return Promise.reject(failure('PHONE_RECOVERY_UNSUPPORTED'));
    }
    if (typeof key.id !== 'string' || !key.id || !key.remoteJid ||
        (key.remoteJid.endsWith('@g.us') && !key.participant)) {
        return Promise.reject(failure('PHONE_RECOVERY_IDENTITY_MISSING'));
    }
    let state = sessions.get(client.ev);
    if (!state) {
        state = { active: false, nextAllowedAt: 0 };
        sessions.set(client.ev, state);
    }
    if (state.active || now() < state.nextAllowedAt) {
        return Promise.reject(failure('PHONE_RECOVERY_RATE_LIMITED'));
    }
    state.active = true;
    state.nextAllowedAt = now() + cooldownMs;
    return new Promise((resolve, reject) => {
        let settled = false;
        let timer;
        function finish(error, media) {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            client.ev.off('messages.upsert', upsert);
            client.ev.off('messages.update', update);
            client.ev.off('connection.update', connection);
            state.active = false;
            if (error) reject(error);
            else resolve(media);
        }
        function inspect(message) {
            if (settled) return;
            try {
                const media = accept(message);
                if (media) finish(null, media);
            } catch { /* Malformed/unrelated events cannot satisfy the request. */ }
        }
        function upsert(event) {
            for (const message of event?.messages || []) inspect(message);
        }
        function update(events) {
            for (const event of events || []) {
                if (event?.update?.message) inspect({ key: event.key, message: event.update.message });
            }
        }
        function connection(event) {
            if (event.connection === 'close') finish(failure('PHONE_RECOVERY_DISCONNECTED'));
        }
        // Subscribe before sending: a fast response may precede the send ACK.
        client.ev.on('messages.upsert', upsert);
        client.ev.on('messages.update', update);
        client.ev.on('connection.update', connection);
        timer = setTimeout(() => finish(failure('PHONE_RECOVERY_TIMEOUT')), timeoutMs);
        Promise.resolve().then(() => {
            if (!settled) return client.requestPlaceholderResend({ ...key });
        }).catch(() => {
            finish(failure('PHONE_RECOVERY_REQUEST_FAILED'));
        });
    });
}

module.exports = { requestOriginalMedia };
