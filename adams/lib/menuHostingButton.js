const { randomUUID } = require('node:crypto');
const { generateWAMessageFromContent, prepareWAMessageMedia } = require('@whiskeysockets/baileys');
const { isIPhone } = require('./deviceMode');
const XMD = require('../xmd');

const LABEL = 'Premium Bot Hosting';
const HOSTING_HINT = 'Tap Here to Open Our Bot Hosting Platform & Explore More Tech Services.';

// Retain the existing exports; both menus and repo share this preview.
function createMenuHostingButton({ text = LABEL, contextInfo, header, botName = 'XMD' } = {}) {
    // Keep the menu's read-more spacer between its short heading and choices.
    const body = text.replace(/\n{3,}/g, '\n\n').trim();
    const caption = body.includes(XMD.AI_REPLY_SOURCE) ? body : `${XMD.AI_REPLY_SOURCE}\n\n${body}`;
    const context = {
        ...contextInfo,
        forwardingScore: 1,
        isForwarded: true,
        forwardedNewsletterMessageInfo: {
            newsletterJid: XMD.NEWSLETTER_JID,
            newsletterName: botName,
            serverMessageId: -1
        }
    };
    for (const field of ['showAdAttribution', 'alwaysShowAdAttribution',
        'externalAdReply', 'quotedAd', 'actionLink']) {
        delete context[field];
    }
    const image = header?.imageMessage;
    // Use the same preview fields as Baileys' normal text/linkPreview path.
    // This opens a website, not a synthetic product/catalog item.
    return {
        extendedTextMessage: {
            text: caption,
            matchedText: XMD.AI_REPLY_SOURCE,
            title: botName,
            description: HOSTING_HINT,
            previewType: 0,
            ...(image ? {
                jpegThumbnail: image.jpegThumbnail,
                thumbnailDirectPath: image.directPath,
                thumbnailSha256: image.fileSha256,
                thumbnailEncSha256: image.fileEncSha256,
                mediaKey: image.mediaKey,
                mediaKeyTimestamp: image.mediaKeyTimestamp,
                thumbnailWidth: image.width,
                thumbnailHeight: image.height
            } : {}),
            contextInfo: context
        }
    };
}

async function sendMenuHostingButton(client, jid, {
    text = LABEL, media, contextInfo, quoted, deviceMode, botName = 'XMD', onError = () => {}
} = {}) {
    const base = createMenuHostingButton({ text, contextInfo, botName }).extendedTextMessage;
    const plainLink = () => client.sendMessage(jid, {
        text: isIPhone(deviceMode) ? text.replace(/\n{3,}/g, '\n\n').trim() : base.text,
        contextInfo: base.contextInfo,
        linkPreview: null
    });
    // iPhone mode stays plain and must not prepend the promotional website URL.
    if (isIPhone(deviceMode)) return plainLink();
    try {
        if (typeof client.relayMessage !== 'function') {
            throw Object.assign(new Error('Menu preview transport unavailable'), {
                code: 'MENU_PREVIEW_TRANSPORT_UNAVAILABLE'
            });
        }
        let header;
        if (media) {
            try {
                const type = /\.(mp4|gif)(?:[?#]|$)/i.test(media) ? 'video' : 'image';
                let prepared = await prepareWAMessageMedia({
                    [type]: { url: media },
                    ...(type === 'video' ? { gifPlayback: true } : {})
                }, {
                    upload: client.waUploadToServer,
                    // Website previews use Link Thumbnail HKDF keys. Image
                    // keys leave only the tiny blurred inline placeholder.
                    mediaTypeOverride: type === 'image' ? 'thumbnail-link' : undefined
                });
                if (type === 'video') {
                    const poster = prepared.videoMessage?.jpegThumbnail;
                    if (!poster?.length) {
                        throw Object.assign(new Error('Video has no preview image'), {
                            code: 'MENU_PREVIEW_POSTER_UNAVAILABLE'
                        });
                    }
                    // Upload the poster as an image. Video encryption keys
                    // must never be labelled as image-thumbnail keys.
                    prepared = await prepareWAMessageMedia({ image: poster }, {
                        upload: client.waUploadToServer,
                        mediaTypeOverride: 'thumbnail-link'
                    });
                }
                header = { imageMessage: prepared.imageMessage };
            } catch (error) {
                // A missing image must not prevent the menu or hosting URL.
                onError(error, 'media');
            }
        }
        const content = createMenuHostingButton({
            text, contextInfo, header, botName
        });
        const message = generateWAMessageFromContent(jid, content, {
            messageId: randomUUID(),
            userJid: client.user?.id, ...(quoted ? { quoted } : {})
        });
        await client.relayMessage(jid, message.message, {
            messageId: message.key.id
        });
        return message;
    } catch (error) {
        onError(error, 'preview');
        return plainLink();
    }
}

module.exports = { createMenuHostingButton, sendMenuHostingButton };
