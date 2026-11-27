// Keep the fork's cryptography, but accept current WhatsApp media locations.
// Its older downloadMediaMessage rejects directPath-only quotes and its
// downloadContentFromMessage discards non-default media hosts.
function mediaUrl(media) {
    let original;
    try {
        original = new URL(media.url);
        if (original.protocol !== 'https:' || original.username || original.password ||
            original.port || !original.hostname.endsWith('.whatsapp.net')) original = null;
    } catch { /* A directPath is sufficient without a URL. */ }
    if (typeof media.directPath === 'string' && /^\/(?!\/)/.test(media.directPath)) {
        const origin = original?.origin || 'https://mmg.whatsapp.net';
        const location = new URL(media.directPath, origin);
        if (location.origin === origin && !/[\\\r\n\t]/.test(media.directPath)) return location.href;
    }
    if (original) return original.href;
    const error = new Error('No WhatsApp media location');
    error.code = 'MEDIA_LOCATION_MISSING';
    throw error;
}

function createMediaDownloader({ getMediaKeys, downloadEncryptedContent }) {
    return async function download(message, type, options = {}, retry) {
        async function attempt() {
            const entry = Object.entries(message.message || {})
                .find(([name]) => ['imageMessage', 'videoMessage', 'audioMessage'].includes(name));
            if (!entry) throw Object.assign(new Error('No media'), { code: 'NO_QUOTED_MEDIA' });
            const [name, media] = entry;
            // Quotes can contain just a thumbnail. A re-upload cannot decrypt
            // the original without its actual media key.
            const key = typeof media.mediaKey === 'string'
                ? Buffer.from(media.mediaKey, 'base64') : media.mediaKey;
            if (!(key instanceof Uint8Array) || key.length !== 32) {
                throw Object.assign(new Error('Missing media key'), { code: 'MEDIA_KEY_MISSING' });
            }
            const stream = await downloadEncryptedContent(mediaUrl(media),
                await getMediaKeys(key, name.replace('Message', '')), options);
            if (type === 'stream') return stream;
            const chunks = [];
            for await (const chunk of stream) chunks.push(Buffer.from(chunk));
            return Buffer.concat(chunks);
        }
        try {
            return await attempt();
        } catch (error) {
            const status = error?.response?.status || error?.output?.statusCode || error?.status;
            // Missing URL/directPath is also recoverable when the quote still
            // includes its media key and original message identity.
            if (!retry?.reuploadRequest ||
                (error?.code !== 'MEDIA_LOCATION_MISSING' && ![403, 404, 410].includes(status))) throw error;
            message = await retry.reuploadRequest(message);
            return attempt(); // One refresh only; never loop or reset sessions.
        }
    };
}

function downloadQuotedMediaMessage(...args) {
    return createMediaDownloader(require('@whiskeysockets/baileys'))(...args);
}

module.exports = { createMediaDownloader, downloadQuotedMediaMessage, mediaUrl };
