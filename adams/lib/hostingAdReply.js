const XMD = require('../xmd');

// Shared promotion for every external-ad card. Download URLs remain in the
// audio/video/document content, never in the hosting advertisement.
function createHostingAdReply(thumbnailUrl = 'https://files.catbox.moe/bkuj17.jpg') {
    return {
        title: 'BWM XMD',
        body: 'Free Bot Hosting Platform',
        thumbnailUrl,
        sourceUrl: XMD.AI_REPLY_SOURCE,
        mediaUrl: XMD.AI_REPLY_SOURCE,
        mediaType: 1,
        renderLargerThumbnail: false
    };
}

module.exports = { createHostingAdReply };
