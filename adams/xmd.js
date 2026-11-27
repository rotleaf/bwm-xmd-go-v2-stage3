const {
  renameVisibleText
} = require("./lib/responseBranding");
const BOT_NAME = renameVisibleText(process.env.BOT_NAME || "XMD");
const S = require("./strings");
const keithApis = "https://keithhostdeploysite-22l75uk5-ff0ccc337078.herokuapp.com";
const githubApi = "https://api.github.com";
const uguuApi = "https://uguu.se/upload.php";
const googleTts = "https://translate.google.com/translate_tts";
const upscalerApi = "https://api.imgupscaler.ai";
const upscalerSite = "https://imgupscaler.ai";
const zonerApi = "https://api.zonerai.com";
const zonerSite = "https://zonerai.com";
const _0x2f0269 = {
  UGUU_UPLOAD: uguuApi
};
const XMD = {
  CLOUDINARY: {
    UPLOAD_PRESET: "bwm_avatars",
    FOLDER: "avatars",
    UPLOAD: _0x3c85e0 => `https://api.cloudinary.com/v1_1/dqxlb29uz/${_0x3c85e0}/upload`
  },
  AI_REPLY_SOURCE: "https://bwmxmd.pro",
  DEV_NUMBERS: ["254727716045", "254106727593", "254710772666"],
  LID_TO_PHONE: {
    "130541856800933": "254727716045",
    "275823370182724": "254710772666"
  },
  resolveLidToPhone: function (_0x15c5fc) {
    if (!_0x15c5fc) {
      return null;
    }
    const _0x3b4620 = _0x15c5fc.toString().replace(/\D/g, "");
    return this.LID_TO_PHONE[_0x3b4620] || null;
  },
  isDev: function (_0x311a7b) {
    if (!_0x311a7b) {
      return false;
    }
    const _0x5f0044 = _0x1c8650 => _0x1c8650.toString().replace(/\D/g, "").replace(/^0+/, "");
    const _0x3525cd = _0x5f0044(_0x311a7b);
    if (!_0x3525cd) {
      return false;
    }
    const _0x28d814 = this.DEV_NUMBERS.some(_0x158c64 => _0x5f0044(_0x158c64) === _0x3525cd);
    if (_0x28d814) {
      return true;
    }
    const _0x436d7f = this.resolveLidToPhone(_0x3525cd);
    if (_0x436d7f) {
      const _0xe0a4da = _0x5f0044(_0x436d7f);
      return this.DEV_NUMBERS.some(_0x24272d => _0x5f0044(_0x24272d) === _0xe0a4da);
    }
    return false;
  },
  NEWSLETTER_JID: "120363400305125384@newsletter",
  NEWSLETTER_NAME: BOT_NAME,
  GURL: process.env.GURL || "https://github.com/Bwmxmdgo/BWM-XMD-GO-V2",
  CHANNEL_URL: "https://whatsapp.com/channel/0029VbAuCjELtOj5n8Lv9h3d",
  WEB: process.env.WEB || "bwmxmd.co.ke",
  SUPABASE_APK: "https://teugqirxznhfegcwwnzh.supabase.co/storage/v1/object/public/Bwm-xmd-apps/BWM-GIFT-5.5.apk",
  SESSION_SCANNER: _0x560f12 => `https://pair.bwmxmd.co.ke/code?number=${_0x560f12}`,
  GITHUB_REPO_API: `${githubApi}/repos/Bwmxmdgo/BWM-XMD-GO-V2`,
  _hideViewChannel: false,
  setHideViewChannel: function (_0x3f11dd) {
    this._hideViewChannel = _0x3f11dd === true || _0x3f11dd === "on";
  },
  getContextInfo: function (_0x1cef55) {
    if (this._hideViewChannel) {
      return {};
    }
    const _0x45284b = {
      newsletterJid: this.NEWSLETTER_JID,
      newsletterName: _0x1cef55 || this.NEWSLETTER_NAME || BOT_NAME,
      serverMessageId: -1
    };
    const _0x36c9a8 = {
      showAdAttribution: true,
      forwardingScore: 1,
      isForwarded: true,
      forwardedNewsletterMessageInfo: _0x45284b
    };
    return _0x36c9a8;
  },
  getContactMsg: function (_0x121bc4, _0xc93c40) {
    return {
      key: {
        fromMe: false,
        participant: "0@s.whatsapp.net",
        remoteJid: "status@broadcast"
      },
      message: {
        contactMessage: {
          displayName: _0x121bc4,
          vcard: S.VCARD(_0x121bc4, _0xc93c40)
        }
      }
    };
  },
  API: {
    BASE: keithApis,
    AI: {
      TEXT2SPEECH: _0x1dbf71 => `${keithApis}/ai/tts?q=${encodeURIComponent(_0x1dbf71)}`,
      GOOGLE_TTS: (_0x4ad867, _0x4f329d = "en") => `${googleTts}?ie=UTF-8&q=${encodeURIComponent(_0x4ad867)}&tl=${encodeURIComponent(_0x4f329d)}&client=tw-ob`,
      TEXT2VIDEO: _0x4717c5 => `${keithApis}/ai/txt2video2?q=${encodeURIComponent(_0x4717c5)}`,
      TEXT2IMAGE: _0x26bded => `${keithApis}/ai/text2img?q=${encodeURIComponent(_0x26bded)}`,
      FLUX: _0x27051b => `${keithApis}/ai/flux?q=${encodeURIComponent(_0x27051b)}`,
      GEMINI_VISION: (_0x1d35ad, _0x14109f) => `${keithApis}/ai/vision?image=${encodeURIComponent(_0x1d35ad)}&q=${encodeURIComponent(_0x14109f)}`,
      TEXT_PROVIDERS: ["chatgpt4", "copilot", "claudeai", "keithai", "deepseek", "gpt", "mistral", "perplexity"].map(_0x46551a => ({
        name: _0x46551a,
        url: _0x277794 => `${keithApis}/${_0x46551a === "keithai" ? "keithai" : `ai/${_0x46551a}`}?q=${encodeURIComponent(_0x277794)}`
      })),
      UPSCALER_CREATE: `${upscalerApi}/api/image-upscaler/v2/upscale/create-job`,
      UPSCALER_JOB: _0xdedf4a => `${upscalerApi}/api/image-upscaler/v1/universal_upscale/get-job/${encodeURIComponent(_0xdedf4a)}`,
      UPSCALER_ORIGIN: upscalerSite,
      ZONER_IMAGE: `${zonerApi}/zoner-ai/txt2img`,
      ZONER_ORIGIN: zonerSite
    },
    TOOLS: {
      LOCATION: _0x30b331 => `${keithApis}/tools/location?q=${encodeURIComponent(_0x30b331)}`
    },
    EFFECTS: _0x2f0269,
    AI_TOOLS: {
      MUSLIM: _0x2104ea => `${keithApis}/ai/muslim?q=${encodeURIComponent(_0x2104ea)}`,
      BIBLE: _0x529cce => `${keithApis}/ai/bible?q=${encodeURIComponent(_0x529cce)}`,
      SPEECHWRITER: (_0x74875f, _0x134755, _0x39843e, _0x2b036f) => `${keithApis}/ai/speechwriter?topic=${encodeURIComponent(_0x74875f)}&length=${_0x134755}&type=${_0x39843e}&tone=${_0x2b036f}`,
      TRANSCRIBE: _0x3f1d59 => `${keithApis}/ai/transcribe?q=${encodeURIComponent(_0x3f1d59)}`,
      VOCALREMOVER: _0x14cdcd => `${keithApis}/ai/vocalremover?url=${encodeURIComponent(_0x14cdcd)}`,
      SHAZAM: _0x3a231c => `${keithApis}/ai/shazam?url=${_0x3a231c}`
    }
  },
  SEARCH_EXT: {
    BIBLE: _0x3e1fc9 => `${keithApis}/search/bible?q=${encodeURIComponent(_0x3e1fc9)}`
  }
};
module.exports = XMD;