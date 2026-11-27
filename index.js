const {
  sendMenuReply,
  sendCommandReaction
} = require("./adams/lib/menuReply");
const {
  createMessageDelivery
} = require("./adams/lib/messageDelivery");
const {
  createStatusReactor,
  createStatusViewer,
  createStatusResponder,
  describeStatusError
} = require("./adams/lib/statusReactions");
const {
  createHostingAdReply
} = require("./adams/lib/hostingAdReply");
const {
  installQuotedMediaDiagnostics
} = require("./adams/lib/quotedMediaDiagnostics");
const {
  installDeviceMode
} = require("./adams/lib/deviceMode");
const {
  parseCommand
} = require("./adams/lib/parseCommand");
const {
  authorizeCommand,
  groupRoles,
  sudoIdentity,
  participantJids
} = require("./adams/lib/authorization");
const {
  installTargetProtection
} = require("./adams/lib/targetProtection");
const {
  normalizeJid,
  findParticipant,
  resolvePhoneJid,
  installAccountIdentity
} = require("./adams/lib/accountIdentity");
const _origLog = console.log;
const _origWarn = console.warn;
const _origErr = console.error;
const _blockStr = _0x43b858 => {
  if (_0x43b858.includes("Closing") || _0x43b858.includes("SessionEntry") || _0x43b858.includes("prekey") || _0x43b858.includes("Bad MAC") || _0x43b858.includes("Session error") || _0x43b858.includes("Failed to decrypt") || _0x43b858.includes("SESSION_CIPHER_FAIL") || _0x43b858.includes("No valid sessions") || _0x43b858.includes("Session auto-repair") || _0x43b858.includes("key(s) refreshed") || _0x43b858.includes("session_cipher") || _0x43b858.includes("doDecrypt") || _0x43b858.includes("decryptWithSessions") || _0x43b858.includes("verifyMAC") || _0x43b858.includes("libsignal") || _0x43b858.includes("_asyncQueueExecutor") || _0x43b858.includes("chainType") || _0x43b858.includes("messageKeys") || _0x43b858.includes("closed: -1") || _0x43b858.includes("registrationId") || _0x43b858.includes("Decrypted message with closed session")) {
    return true;
  }
  if (_0x43b858.includes("<Buffer") || _0x43b858.includes("privKey") || _0x43b858.includes("pubKey") || _0x43b858.includes("rootKey") || _0x43b858.includes("chainKey") || _0x43b858.includes("ephemeralKeyPair") || _0x43b858.includes("remoteIdentityKey") || _0x43b858.includes("baseKey") || _0x43b858.includes("_chains")) {
    return true;
  }
  if (_0x43b858.includes("PEER_DATA_OPERATION") || _0x43b858.includes("peerDataOperationRequest") || _0x43b858.includes("webMessageInfoBytes") || _0x43b858.includes("placeholderMessageResendResponse") || _0x43b858.includes("stanzaId") || _0x43b858.includes("mediaUploadResult")) {
    return true;
  }
  if (_0x43b858.includes("table ready") || _0x43b858.includes("tables ready") || _0x43b858.includes("[CLEANUP]") || _0x43b858.includes("[DATABASE] Using:") || _0x43b858.includes("databases initialized") || _0x43b858.includes("[DEV BYPASS]") || _0x43b858.includes("[DEBUG]") || _0x43b858.includes("[GroupEvents]") || _0x43b858.includes("Message skipped") || _0x43b858.includes("[SubBotManager]") || _0x43b858.includes("GPT Conversations table") || _0x43b858.includes("Message sent →") || _0x43b858.includes("Message sent ") || _0x43b858.includes("Session files already exist") || _0x43b858.includes("Session Error") || _0x43b858.includes("BWM-XMD CONNECTED") || _0x43b858.includes("Bot identity set") || _0x43b858.includes("Sudo number already")) {
    return true;
  }
  if (_0x43b858.includes("MaxListenersExceededWarning") || _0x43b858.includes("MaxListeners is") || _0x43b858.includes("Use emitter.setMaxListeners")) {
    return true;
  }
  if (_0x43b858.includes("at Object.") || _0x43b858.includes("at async") || _0x43b858.includes("at Session") || _0x43b858.includes("node_modules/") || _0x43b858.includes("    at ")) {
    return true;
  }
  return false;
};
const _blockAny = _0x273c3d => {
  if (_0x273c3d === undefined || _0x273c3d === null) {
    return false;
  }
  if (typeof _0x273c3d === "object") {
    if (Buffer.isBuffer(_0x273c3d)) {
      return true;
    }
    if (_0x273c3d._chains || _0x273c3d.registrationId || _0x273c3d.currentRatchet || _0x273c3d.indexInfo || _0x273c3d.pubKey || _0x273c3d.privKey || _0x273c3d.chainKey || _0x273c3d.rootKey) {
      return true;
    }
    try {
      const _0x1e6fd5 = JSON.stringify(_0x273c3d);
      if (_0x1e6fd5 && _blockStr(_0x1e6fd5)) {
        return true;
      }
    } catch (_0x109061) {}
    return false;
  }
  if (typeof _0x273c3d === "string") {
    return _blockStr(_0x273c3d);
  }
  return false;
};
const _filterLog = _0x2ceb40 => (..._0x38e183) => {
  for (const _0x3f96bd of _0x38e183) {
    if (_blockAny(_0x3f96bd)) {
      return;
    }
  }
  const _0x3d12ec = _0x38e183.map(_0x5e7c9a => typeof _0x5e7c9a === "string" ? _0x5e7c9a : "").join(" ");
  if (_0x3d12ec && _blockStr(_0x3d12ec)) {
    return;
  }
  _0x2ceb40.apply(console, _0x38e183);
};
console.log = _filterLog(_origLog);
console.warn = _filterLog(_origWarn);
console.error = _filterLog(_origErr);
const _origStdout = process.stdout.write.bind(process.stdout);
const _origStderr = process.stderr.write.bind(process.stderr);
process.stdout.write = (_0x3d5e18, ..._0x3fc354) => {
  const _0xc6581a = {
    IqqmS: function (_0x206897, _0x57be45) {
      return _0x206897 === _0x57be45;
    },
    BlcLf: function (_0x102dde, _0x4cffd5, ..._0x57b361) {
      return _0x102dde(_0x4cffd5, ..._0x57b361);
    }
  };
  if (_0xc6581a.IqqmS(typeof _0x3d5e18, "string") && _blockStr(_0x3d5e18)) {
    return true;
  }
  return _0xc6581a.BlcLf(_origStdout, _0x3d5e18, ..._0x3fc354);
};
process.stderr.write = (_0x3731d0, ..._0x552f82) => {
  const _0x55be97 = {
    BAHbF: function (_0x98d5ba, _0x7e1ce0) {
      return _0x98d5ba === _0x7e1ce0;
    },
    uBazj: "string",
    aUwUZ: function (_0xa5d39c, _0xe1ee57) {
      return _0xa5d39c(_0xe1ee57);
    },
    CPPTa: function (_0x1ea15f, _0x1ebb2a, ..._0x13eed6) {
      return _0x1ea15f(_0x1ebb2a, ..._0x13eed6);
    }
  };
  if (_0x55be97.BAHbF(typeof _0x3731d0, _0x55be97.uBazj) && _0x55be97.aUwUZ(_blockStr, _0x3731d0)) {
    return true;
  }
  return _0x55be97.CPPTa(_origStderr, _0x3731d0, ..._0x552f82);
};
const {
  execSync
} = require("child_process");
function autoFixModules(_0x4598b7) {
  const _0x14be8a = {
    "@whiskeysockets/baileys": "npm:bwmxmdbaileys@1.0.1",
    "wa-sticker-formatter": "wa-sticker-formatter",
    sharp: "sharp",
    "fluent-ffmpeg": "fluent-ffmpeg",
    jimp: "jimp@0.16.13",
    axios: "axios",
    express: "express",
    sequelize: "sequelize",
    pino: "pino",
    "qrcode-terminal": "qrcode-terminal",
    "@hapi/boom": "@hapi/boom",
    "fs-extra": "fs-extra",
    "form-data": "form-data",
    "file-type": "file-type"
  };
  for (const [_0x12828b, _0x6cbbd0] of Object.entries(_0x14be8a)) {
    if (_0x4598b7.includes(_0x12828b)) {
      console.log(`[BWM-XMD] Auto-fixing: Installing ${_0x12828b}...`);
      try {
        execSync(`npm install ${_0x6cbbd0}`, {
          stdio: "inherit",
          timeout: 120000
        });
        console.log(`[BWM-XMD] Successfully installed ${_0x12828b}`);
        console.log("[BWM-XMD] Restarting bot in 3s...");
        setTimeout(() => {
          const {
            spawn: _0x161160
          } = require("child_process");
          const _0x24cec1 = _0x161160(process.argv[0], process.argv.slice(1), {
            stdio: "inherit",
            cwd: process.cwd(),
            env: process.env
          });
          _0x24cec1.on("exit", () => process.exit(0));
        }, 3000);
        return;
      } catch (_0x2f8e55) {
        console.log(`[BWM-XMD] Failed to auto-install ${_0x12828b}: ${_0x2f8e55.message}`);
      }
    }
  }
}
process.on("uncaughtException", _0x55ba26 => {
  if (_0x55ba26.message?.includes("Cannot find module")) {
    autoFixModules(_0x55ba26.message);
  }
});
const {
  default: bwmConnect,
  isJidGroup,
  jidNormalizedUser,
  isJidBroadcast,
  downloadMediaMessage,
  downloadContentFromMessage,
  downloadAndSaveMediaMessage,
  DisconnectReason,
  getContentType,
  fetchLatestBaileysVersion,
  useMultiFileAuthState,
  makeCacheableSignalKeyStore,
  jidDecode
} = require("@whiskeysockets/baileys");
const {
  bwmStore,
  loadSession,
  bwmBuffer,
  bwmJson,
  formatAudio,
  bwmRandom,
  formatVideo,
  verifyJidState
} = require("./adams/lib/botFunctions");
const {
  wrapClientWithAntiBan,
  sleep: antiBanSleep,
  getRandomDelay,
  ANTI_BAN_CONFIG
} = require("./adams/lib/antiBan");
const {
  getSudoNumbers,
  setSudo,
  delSudo,
  isSudo
} = require("./adams/database/sudo");
const {
  session,
  dev,
  BOT
} = require("./config");
const XMD = require("./adams/xmd");
const BOT_NAME = BOT || "BWM XMD";
const NEWSLETTER_JID = XMD.NEWSLETTER_JID;
const getGlobalContextInfo = () => {
  if (botSettings?.hideViewChannel === "on") {
    return {};
  }
  return XMD.getContextInfo(botSettings?.botname);
};
const {
  bwmxmd,
  commands,
  evt
} = require("./adams/commandHandler");
const {
  Sticker,
  createSticker,
  StickerTypes
} = require("wa-sticker-formatter");
const BwmLogger = require("./adams/logger");
const pino = require("pino");
const axios = require("axios");
const {
  requestChatAnswer,
  requestVisionAnswer,
  hasProviderBranding,
  AI_UNAVAILABLE
} = require("./adams/lib/chatbotApi");
const {
  requestSpeech,
  requestGeneratedMedia,
  uploadAIImage
} = require("./adams/lib/aiMedia");
const fs = require("fs-extra");
const path = require("path");
const {
  Boom
} = require("@hapi/boom");
const express = require("express");
const {
  promisify
} = require("util");
const stream = require("stream");
const FormData = require("form-data");
const pipeline = promisify(stream.pipeline);
const S = require("./adams/strings");
let botSettings = {};
const RECONNECT_DELAY = 5000;
const _settingsCache = new Map();
let _settingsCacheVersion = 0;
const _SESSION_TTL = 86400000;
const _SHORT_TTL = 30000;
const _STABLE_KEYS = new Set([]);
function _ttlFor(_0x51a39c) {
  if (_STABLE_KEYS.has(_0x51a39c)) {
    return _SESSION_TTL;
  }
  return _SHORT_TTL;
}
async function cachedCall(_0x21fff1, _0x5405a6) {
  const _0xe5ae39 = _settingsCache.get(_0x21fff1);
  if (_0xe5ae39 && Date.now() - _0xe5ae39.ts < _ttlFor(_0x21fff1)) {
    return _0xe5ae39.val;
  }
  const _0x155b48 = _settingsCacheVersion;
  const _0x240660 = await _0x5405a6();
  if (_0x155b48 === _settingsCacheVersion) {
    _settingsCache.set(_0x21fff1, {
      val: _0x240660,
      ts: Date.now()
    });
  }
  return _0x240660;
}
function invalidateSettingsCache(_0x360464) {
  _settingsCacheVersion++;
  if (_0x360464) {
    _settingsCache.delete(_0x360464);
  } else {
    _settingsCache.clear();
  }
}
evt.on("settings.updated", () => invalidateSettingsCache());
let mainBotId = process.env.BOT_ID || "main";
let isConnectionReady = false;
let connectionOpenTimestamp = 0;
let _preKeyRefreshInterval = null;
const processedMessageIds = new Set();
const MESSAGE_CACHE_EXPIRY = 60000;
function isMessageProcessed(_0x1fac63) {
  if (processedMessageIds.has(_0x1fac63)) {
    return true;
  }
  processedMessageIds.add(_0x1fac63);
  setTimeout(() => {
    processedMessageIds.delete(_0x1fac63);
  }, MESSAGE_CACHE_EXPIRY);
  return false;
}
let _settingsLogShown = false;
async function loadBotSettings() {
  try {
    botSettings = await getSettings(mainBotId);
    if (botSettings.hideViewChannel !== "on" && mainBotId !== "main") {
      try {
        const _0x258296 = await getSettings("main");
        if (_0x258296.hideViewChannel === "on") {
          botSettings.hideViewChannel = "on";
          updateSettings({
            hideViewChannel: "on"
          }, mainBotId).catch(() => {});
        }
      } catch (_0x552b87) {}
    }
    XMD.setHideViewChannel(botSettings.hideViewChannel);
    if (!_settingsLogShown) {
      BwmLogger._lastSpinnerMsg = "Loading command plugins...";
      BwmLogger.stopSpinner("Bot settings loaded");
      _settingsLogShown = true;
    }
  } catch (_0x4ab75c) {
    BwmLogger.error("Error loading bot settings:", _0x4ab75c);
    const _0x336224 = {
      prefix: ".",
      author: "Ibrahim Adams",
      url: "./adams/public/bot-image.jpg",
      gurl: XMD.GURL,
      timezone: "Africa/Nairobi",
      botname: "BWM-XMD",
      packname: "BWM-XMD",
      mode: "public"
    };
    botSettings = _0x336224;
  }
}
let isRestarting = false;
async function gracefulRestart(_0x610c7a) {
  if (isRestarting) {
    return;
  }
  isRestarting = true;
  const _0x13ba39 = require("./adams/logger");
  _0x13ba39.warning(`Auto-recovery: ${_0x610c7a} — restarting in ${RECONNECT_DELAY / 1000}s`);
  setTimeout(() => {
    isRestarting = false;
    startBwmxmd().catch(_0x3d2187 => {
      console.error("[AUTO-RECOVERY] Restart failed:", _0x3d2187.message);
      gracefulRestart("Restart failed, trying again...");
    });
  }, RECONNECT_DELAY);
}
process.on("uncaughtException", _0x51c29b => {
  const _0x371f2d = require("./adams/logger");
  if (_0x51c29b.message?.includes("rate-overlimit") || _0x51c29b.data === 429) {
    _0x371f2d.warning("Rate limit detected — continuing...");
  } else if (_0x51c29b.message?.includes("EADDRINUSE")) {
    _0x371f2d.warning("Port in use — skipping restart");
  } else if (_0x51c29b.message?.includes("Connection") || _0x51c29b.message?.includes("socket")) {
    _0x371f2d.error("Connection error: " + _0x51c29b.message);
    gracefulRestart("Connection error");
  } else {
    _0x371f2d.error("Uncaught: " + _0x51c29b.message);
    gracefulRestart("Unexpected error");
  }
});
process.on("unhandledRejection", (_0x1af9a1, _0x2b8251) => {
  const _0x572427 = require("./adams/logger");
  if (_0x1af9a1?.message?.includes("rate-overlimit") || _0x1af9a1?.data === 429) {
    _0x572427.warning("Rate limit detected — continuing...");
  } else if (_0x1af9a1?.message?.includes("SESSION_NOT_FOUND")) {
    _0x572427.error("Session not found — please configure in config.env");
  } else {
    _0x572427.error("Rejection: " + (_0x1af9a1?.message || _0x1af9a1));
    if (!isRestarting) {
      gracefulRestart("Unhandled promise rejection");
    }
  }
});
process.on("SIGTERM", () => {
  const _0x1b73f7 = require("./adams/logger");
  _0x1b73f7.connection("close", "Shutting down (SIGTERM)");
  process.exit(0);
});
process.on("SIGINT", () => {
  const _0x5a276c = require("./adams/logger");
  _0x5a276c.connection("close", "Shutting down (SIGINT)");
  process.exit(0);
});
const {
  initAntiDeleteDB,
  getAntiDeleteSettings
} = require("./adams/database/antidelete");
const {
  initAntiEditDB,
  getAntiEditSettings
} = require("./adams/database/antiedit");
const {
  getGreetSettings,
  initGreetDB,
  repliedContacts,
  updateGreetSettings
} = require("./adams/database/greet");
const {
  initAutoStatusDB,
  getAutoStatusSettings,
  updateAutoStatusSettings
} = require("./adams/database/autostatus");
const {
  getAutoReadSettings,
  initAutoReadDB
} = require("./adams/database/autoread");
const {
  getAutoReactSettings,
  initAutoReactDB,
  updateAutoReactSettings
} = require("./adams/database/autoreact");
const {
  initSettingsDB,
  getSettings,
  updateSettings,
  getSetting
} = require("./adams/database/settings");
const {
  initAutoBioDB,
  getAutoBioSettings,
  updateAutoBioSettings
} = require("./adams/database/autobio");
const {
  initAntiLinkDB,
  getAntiLinkSettings,
  updateAntiLinkSettings,
  getWarnCount,
  incrementWarnCount,
  resetWarnCount,
  clearAllWarns
} = require("./adams/database/antilink");
const {
  initAntiStatusMentionDB,
  getAntiStatusMentionSettings,
  updateAntiStatusMentionSettings,
  getStatusWarnCount,
  incrementStatusWarnCount,
  resetStatusWarnCount,
  clearAllStatusWarns
} = require("./adams/database/antistatusmention");
const {
  initPresenceDB
} = require("./adams/database/presence");
const {
  initChatbotDB,
  saveConversation,
  getConversationHistory,
  clearConversationHistory,
  getLastConversation,
  getChatbotSettings,
  updateChatbotSettings,
  availableVoices
} = require("./adams/database/chatbot");
const {
  initGroupEventsDB,
  getGroupEventsSettings
} = require("./adams/database/groupevents");
const {
  initAntiCallDB,
  getAntiCallSettings
} = require("./adams/database/anticall");
const {
  GLOBAL_KEY,
  initGroupSettingsDB,
  getGroupSettings,
  getGlobalGroupSettings,
  updateGroupSettings,
  updateGlobalGroupSettings,
  getGroupWarnCount,
  incrementGroupWarnCount,
  resetGroupWarnCount,
  clearGroupWarns,
  getGroupTagWarnCount,
  incrementGroupTagWarnCount,
  resetGroupTagWarnCount,
  clearGroupTagWarns
} = require("./adams/database/groupsettings");
const {
  initSubBotSettingsDB
} = require("./adams/database/subbotSettings");
async function initializeDatabases() {
  try {
    BwmLogger._lastSpinnerMsg = "Loading bot settings...";
    BwmLogger.startSpinner("Syncing databases to PostgreSQL...");
    await initSettingsDB();
    await initAntiDeleteDB();
    await initAntiEditDB();
    await initGreetDB();
    await initAutoStatusDB();
    await initAutoReadDB();
    await initAutoBioDB();
    await initAntiLinkDB();
    await initAntiStatusMentionDB();
    await initAutoReactDB();
    await initPresenceDB();
    await initChatbotDB();
    await initGroupEventsDB();
    await initAntiCallDB();
    await initGroupSettingsDB();
    const {
      initSubBotsDB: _0x4f476d
    } = require("./adams/database/subbots");
    await _0x4f476d();
    await initSubBotSettingsDB();
    BwmLogger._lastSpinnerMsg = "Loading bot settings...";
    BwmLogger.stopSpinner("All databases synced");
    const {
      startCleanupScheduler: _0x1f5547
    } = require("./adams/database/cleanup");
    _0x1f5547({
      SubBots: require("./adams/database/subbots").SubBots,
      SubBotSettings: require("./adams/database/subbotSettings").SubBotSettings
    }, 6);
  } catch (_0x36440e) {
    console.error("Error initializing databases:", _0x36440e);
  }
}
initializeDatabases().catch(console.error);
const plugins = commands.filter(_0x237779 => !_0x237779.dontAddCommandList).length;
async function getAIResponse(_0x4823fe, _0x3bfba7) {
  try {
    const _0x1ef75f = await getConversationHistory(_0x3bfba7, 5);
    let _0x1bf928 = "";
    if (_0x1ef75f.length > 0) {
      _0x1bf928 = _0x1ef75f.filter(_0x1ba99a => !hasProviderBranding(_0x1ba99a.ai)).map(_0x292cf4 => S.AI_CONV_ITEM(_0x292cf4.user, _0x292cf4.ai)).join(S.NL) + S.NL;
    }
    const _0xd60b4c = S.AI_SYSTEM_PROMPT;
    const _0x3a1913 = `${_0xd60b4c + _0x1bf928}Current: ${_0x4823fe}`;
    return await requestChatAnswer(_0x3a1913);
  } catch (_0x25a102) {
    console.error("Chatbot API error:", _0x25a102.message);
    return AI_UNAVAILABLE;
  }
}
async function getAIAudioResponse(_0x4f8494, _0x22bc81 = "en") {
  try {
    return await requestSpeech(_0x4f8494, _0x22bc81);
  } catch (_0x32f397) {
    console.warn("Speech providers unavailable; using text");
    return null;
  }
}
async function getAIVideoResponse(_0x3d223f) {
  return requestGeneratedMedia("video", _0x3d223f);
}
async function getAIImageResponse(_0x42ba66) {
  return requestGeneratedMedia("image", _0x42ba66);
}
async function getAIVisionResponse(_0x4f598b, _0x1e7cba) {
  try {
    return await requestVisionAnswer(_0x4f598b, _0x1e7cba);
  } catch (_0x3e85bd) {
    console.warn("Vision provider unavailable");
    return null;
  }
}
async function downloadMedia(_0x14517d) {
  try {
    const _0x3098a7 = await axios.get(_0x14517d, {
      responseType: "arraybuffer"
    });
    return Buffer.from(_0x3098a7.data);
  } catch (_0x5e0779) {
    console.error("Error downloading media:", _0x5e0779);
    return null;
  }
}
async function getImageUrl(_0x59eb4e) {
  if (_0x59eb4e?.imageMessage) {
    const _0x32aadd = await downloadContentFromMessage(_0x59eb4e.imageMessage, "image");
    const _0x47a7bc = [];
    let _0x77d81b = 0;
    for await (const _0x1ad9f6 of _0x32aadd) {
      _0x77d81b += _0x1ad9f6.length;
      if (_0x77d81b > 10485760) {
        throw new Error("Image too large");
      }
      _0x47a7bc.push(_0x1ad9f6);
    }
    return uploadAIImage(Buffer.concat(_0x47a7bc));
  }
  return null;
}
async function handleChatbot(_0x141cbd, _0x1ddeec, _0x115859, _0x4696bc, _0x1a86e7, _0x4fbddb, _0x5d276c) {
  try {
    const _0x2bc2ac = await getChatbotSettings();
    if (_0x2bc2ac.status === "off") {
      return;
    }
    if (_0x2bc2ac.mode === "private" && _0x1a86e7) {
      return;
    }
    if (_0x2bc2ac.mode === "group" && !_0x1a86e7) {
      return;
    }
    const _0x541050 = _0x1ddeec?.conversation || _0x1ddeec?.extendedTextMessage?.text || _0x1ddeec?.imageMessage?.caption || "";
    if (_0x1ddeec?.imageMessage && _0x541050 && (_0x541050.toLowerCase().includes("analyze") || _0x541050.toLowerCase().includes("what") || _0x541050.toLowerCase().includes("describe") || _0x541050.toLowerCase().includes("vision"))) {
      return await handleVisionAnalysis(_0x141cbd, _0x1ddeec, _0x115859, _0x4696bc, _0x5d276c);
    }
    if (!_0x541050) {
      return;
    }
    let _0x5787c9 = false;
    let _0x51a945 = _0x2bc2ac.default_response;
    let _0x37b880 = _0x541050;
    if (_0x2bc2ac.trigger === "dm") {
      if (_0x1a86e7) {
        const _0x4fbca9 = `@${_0x141cbd.user.id.split(":")[0]}`;
        if (_0x541050.includes(_0x4fbca9)) {
          _0x5787c9 = true;
          _0x37b880 = _0x541050.replace(_0x4fbca9, "").trim();
          const _0x59a978 = determineResponseType(_0x37b880);
          _0x51a945 = _0x59a978 !== "text" ? _0x59a978 : _0x2bc2ac.default_response || "text";
          _0x37b880 = _0x37b880.replace(/audio|voice|video|image|generate/gi, "").trim();
        }
      } else {
        _0x5787c9 = true;
        const _0x14d7e5 = determineResponseType(_0x37b880);
        _0x51a945 = _0x14d7e5 !== "text" ? _0x14d7e5 : _0x2bc2ac.default_response || "text";
        _0x37b880 = _0x37b880.replace(/audio|voice|video|image|generate/gi, "").trim();
      }
    } else {
      _0x5787c9 = true;
      const _0x54f928 = determineResponseType(_0x37b880);
      _0x51a945 = _0x54f928 !== "text" ? _0x54f928 : _0x2bc2ac.default_response || "text";
      _0x37b880 = _0x37b880.replace(/audio|voice|video|image|generate/gi, "").trim();
    }
    if (!_0x5787c9 || !_0x37b880) {
      return;
    }
    switch (_0x51a945) {
      case "audio":
        await handleAudioResponse(_0x141cbd, _0x115859, _0x4696bc, _0x37b880, _0x2bc2ac.voice, _0x5d276c || _0x1ddeec);
        break;
      case "video":
        await handleVideoResponse(_0x141cbd, _0x115859, _0x4696bc, _0x37b880, _0x5d276c || _0x1ddeec);
        break;
      case "image":
        await handleImageResponse(_0x141cbd, _0x115859, _0x4696bc, _0x37b880, _0x5d276c || _0x1ddeec);
        break;
      default:
        await handleTextResponse(_0x141cbd, _0x115859, _0x4696bc, _0x37b880, _0x5d276c || _0x1ddeec);
        break;
    }
  } catch (_0x5ad45e) {
    console.error("Chatbot handler error:", _0x5ad45e);
  }
}
function determineResponseType(_0x376a9d) {
  const _0x15e096 = _0x376a9d.toLowerCase();
  if (_0x15e096.includes("video") || _0x15e096.includes("generate video")) {
    return "video";
  } else if (_0x15e096.includes("image") || _0x15e096.includes("generate image") || _0x15e096.includes("picture")) {
    return "image";
  } else if (_0x15e096.includes("audio") || _0x15e096.includes("voice")) {
    return "audio";
  }
  return "text";
}
async function handleTextResponse(_0x13e37b, _0x2a3d2b, _0x7a9593, _0x37867f, _0x1f8843) {
  const _0x4d0c37 = await getAIResponse(_0x37867f, _0x7a9593);
  const _0x2496ec = {
    quoted: _0x1f8843
  };
  await _0x13e37b.sendMessage(_0x2a3d2b, {
    text: _0x4d0c37,
    contextInfo: getGlobalContextInfo()
  }, _0x2496ec);
  if (_0x4d0c37 !== AI_UNAVAILABLE) {
    await saveConversation(_0x7a9593, _0x37867f, _0x4d0c37, "text");
  }
}
async function handleAudioResponse(_0xba879e, _0x1f6546, _0xdc72b5, _0xddc8ee, _0x80b763, _0x35da6f) {
  try {
    const _0x3b0e1d = await getAIResponse(_0xddc8ee, _0xdc72b5);
    if (_0x3b0e1d === AI_UNAVAILABLE) {
      const _0x5515bc = {
        quoted: _0x35da6f
      };
      return _0xba879e.sendMessage(_0x1f6546, {
        text: _0x3b0e1d,
        contextInfo: getGlobalContextInfo()
      }, _0x5515bc);
    }
    const _0x18f3da = await getAIAudioResponse(_0x3b0e1d, _0x80b763);
    if (_0x18f3da) {
      let _0x322cdd = _0x18f3da.buffer || null;
      if (!_0x322cdd && _0x18f3da.url) {
        _0x322cdd = await downloadMedia(_0x18f3da.url);
      }
      if (_0x322cdd) {
        const _0xc88b3a = {
          quoted: _0x35da6f
        };
        await _0xba879e.sendMessage(_0x1f6546, {
          audio: _0x322cdd,
          ptt: true,
          mimetype: "audio/mpeg",
          contextInfo: getGlobalContextInfo()
        }, _0xc88b3a);
        await saveConversation(_0xdc72b5, _0xddc8ee, _0x3b0e1d, "audio");
        return;
      }
    }
    console.error("Audio generation failed, falling back to text response");
    const _0x1ed831 = {
      quoted: _0x35da6f
    };
    await _0xba879e.sendMessage(_0x1f6546, {
      text: _0x3b0e1d,
      contextInfo: getGlobalContextInfo()
    }, _0x1ed831);
    await saveConversation(_0xdc72b5, _0xddc8ee, _0x3b0e1d, "text");
  } catch (_0x271963) {
    console.error("Audio response error:", _0x271963);
    await handleTextResponse(_0xba879e, _0x1f6546, _0xdc72b5, _0xddc8ee, _0x35da6f);
  }
}
async function handleVideoResponse(_0x3d233f, _0x396c99, _0x38a340, _0x32c15f, _0x4f5036) {
  const _0x1d1a1f = await getAIVideoResponse(_0x32c15f);
  if (_0x1d1a1f && (_0x1d1a1f.buffer || _0x1d1a1f.url)) {
    const _0xe4b9ed = _0x1d1a1f.buffer || (await downloadMedia(_0x1d1a1f.url));
    if (_0xe4b9ed) {
      const _0x1a4a27 = {
        quoted: _0x4f5036
      };
      await _0x3d233f.sendMessage(_0x396c99, {
        video: _0xe4b9ed,
        caption: `🎥 ${_0x1d1a1f.text}`,
        contextInfo: {
          ...getGlobalContextInfo(),
          externalAdReply: createHostingAdReply()
        }
      }, _0x1a4a27);
      await saveConversation(_0x38a340, _0x32c15f, _0x1d1a1f.text, "video", _0x1d1a1f.url);
      return;
    }
  }
  const _0x5482e1 = await getAIResponse(`The user requested a generated video about: ${_0x32c15f}. Video generation is unavailable; provide a helpful script or description, without claiming to send a video.`, _0x38a340);
  const _0x165076 = {
    quoted: _0x4f5036
  };
  await _0x3d233f.sendMessage(_0x396c99, {
    text: `Video generation is unavailable right now. Here is a text response instead:

${_0x5482e1}`,
    contextInfo: getGlobalContextInfo()
  }, _0x165076);
}
async function handleImageResponse(_0xb57bac, _0x11db2d, _0x5ef9c9, _0x2b6d7e, _0x1801e5) {
  const _0x3d0803 = await getAIImageResponse(_0x2b6d7e);
  if (_0x3d0803 && (_0x3d0803.buffer || _0x3d0803.url)) {
    const _0x3fc746 = _0x3d0803.buffer || (await downloadMedia(_0x3d0803.url));
    if (_0x3fc746) {
      const _0x1e8df7 = {
        quoted: _0x1801e5
      };
      await _0xb57bac.sendMessage(_0x11db2d, {
        image: _0x3fc746,
        caption: `🖼️ ${_0x3d0803.text}`,
        contextInfo: {
          ...getGlobalContextInfo(),
          externalAdReply: createHostingAdReply()
        }
      }, _0x1e8df7);
      await saveConversation(_0x5ef9c9, _0x2b6d7e, _0x3d0803.text, "image", _0x3d0803.url);
      return;
    }
  }
  const _0x39e59e = await getAIResponse(`The user requested an image about: ${_0x2b6d7e}. Image generation is unavailable; describe the image concept without claiming to send an image.`, _0x5ef9c9);
  const _0x3af849 = {
    quoted: _0x1801e5
  };
  await _0xb57bac.sendMessage(_0x11db2d, {
    text: `Image generation is unavailable right now. Here is a text response instead:

${_0x39e59e}`,
    contextInfo: getGlobalContextInfo()
  }, _0x3af849);
}
async function handleVisionAnalysis(_0x7b773a, _0x99616f, _0x44f404, _0x3d1272, _0x46312d) {
  try {
    const _0x3c46e2 = await getImageUrl(_0x99616f);
    if (!_0x3c46e2) {
      console.error("No image found for vision analysis");
      return;
    }
    const _0x4f9cb7 = _0x99616f.imageMessage.caption || "What's in this image?";
    const _0x8f795e = await getAIVisionResponse(_0x3c46e2, _0x4f9cb7);
    if (_0x8f795e) {
      const _0x509056 = {
        quoted: _0x46312d
      };
      await _0x7b773a.sendMessage(_0x44f404, {
        text: S.VISION_ANALYSIS(_0x8f795e),
        contextInfo: {
          ...getGlobalContextInfo(),
          externalAdReply: createHostingAdReply()
        }
      }, _0x509056);
      await saveConversation(_0x3d1272, _0x4f9cb7, _0x8f795e, "vision", _0x3c46e2);
    } else {
      const _0x30aec1 = {
        quoted: _0x46312d
      };
      await _0x7b773a.sendMessage(_0x44f404, {
        text: "I can't inspect this image right now. Please send a text description so I can help."
      }, _0x30aec1);
    }
  } catch (_0x10183f) {
    console.warn("Vision analysis unavailable");
    const _0xdc15e8 = {
      quoted: _0x46312d
    };
    await _0x7b773a.sendMessage(_0x44f404, {
      text: "I can't inspect this image right now. Please send a text description so I can help."
    }, _0xdc15e8);
  }
}
function isStatusMention(_0xbec04) {
  return !!_0xbec04?.groupStatusMentionMessage;
}
async function getParticipantName(_0x22908f, _0x31a9a7, _0x276c39, _0x19bd64) {
  try {
    if (_0x19bd64 && _0x19bd64 !== "User") {
      return _0x19bd64;
    }
    const _0x277e1c = await _0x22908f.groupMetadata(_0x31a9a7);
    if (_0x277e1c?.participants) {
      const _0x188fd2 = await findParticipant(_0x22908f, _0x277e1c, _0x276c39);
      if (_0x188fd2?.notify) {
        return _0x188fd2.notify;
      }
      if (_0x188fd2?.name) {
        return _0x188fd2.name;
      }
    }
  } catch (_0xedf7a) {}
  return _0x19bd64 || "User";
}
async function detectAndHandleStatusMention(_0x42eb6d, _0x2100cc, _0x59eec4, _0x2f36c1, _0x10a218, _0x12deb6, _0x5ca0ab) {
  try {
    if (!_0x2100cc?.message || _0x2100cc.key.fromMe) {
      return;
    }
    const _0x107102 = _0x2100cc.key.remoteJid;
    const _0x286efd = _0x2100cc.key.participant || _0x2100cc.key.remoteJid;
    const _0x5defc2 = _0x107102.endsWith("@g.us");
    if (!_0x5defc2) {
      return;
    }
    const _0x3e2528 = {
      groupJid: _0x107102,
      key: _0x2100cc.key,
      metadata: _0x5ca0ab
    };
    if (await _0x42eb6d.isProtectedAccount(_0x286efd, _0x3e2528)) {
      return;
    }
    const _0x1071c0 = await getGroupSettings(_0x107102);
    if (_0x1071c0.antitagStatus === "off") {
      return;
    }
    if (XMD.isDev(_0x286efd)) {
      return;
    }
    if (_0x2f36c1 || _0x10a218 || _0x12deb6) {
      return;
    }
    if (!isStatusMention(_0x2100cc.message)) {
      return;
    }
    if (!_0x59eec4) {
      await _0x42eb6d.sendMessage(_0x107102, {
        text: "⚠️ Status mention detected! Promote me to admin to take action.",
        contextInfo: getGlobalContextInfo()
      });
      return;
    }
    const _0x2d3bc3 = {
      delete: _0x2100cc.key
    };
    await _0x42eb6d.sendMessage(_0x107102, _0x2d3bc3);
    if (_0x1071c0.antitagAction === "remove") {
      await _0x42eb6d.groupParticipantsUpdate(_0x107102, [_0x286efd], "remove");
      await _0x42eb6d.sendMessage(_0x107102, {
        text: "🚫 A member was removed for sending status mention!",
        contextInfo: getGlobalContextInfo()
      });
      resetGroupTagWarnCount(_0x107102, _0x286efd);
    } else if (_0x1071c0.antitagAction === "delete") {
      await _0x42eb6d.sendMessage(_0x107102, {
        text: "🗑️ Status mention deleted!",
        contextInfo: getGlobalContextInfo()
      });
    } else if (_0x1071c0.antitagAction === "warn") {
      const _0x5432e9 = incrementGroupTagWarnCount(_0x107102, _0x286efd);
      if (_0x5432e9 >= _0x1071c0.antitagWarnLimit) {
        await _0x42eb6d.groupParticipantsUpdate(_0x107102, [_0x286efd], "remove");
        await _0x42eb6d.sendMessage(_0x107102, {
          text: `🚫 A member was removed after ${_0x5432e9} warnings for status mentions!`,
          contextInfo: getGlobalContextInfo()
        });
        resetGroupTagWarnCount(_0x107102, _0x286efd);
      } else {
        await _0x42eb6d.sendMessage(_0x107102, {
          text: `⚠️ Warning ${_0x5432e9}/${_0x1071c0.antitagWarnLimit}! No status mentions allowed!`,
          contextInfo: getGlobalContextInfo()
        });
      }
    }
  } catch (_0x5cb94d) {
    console.error("Anti-status-mention error:", _0x5cb94d);
  }
}
function isAnyLink(_0x551183) {
  if (!_0x551183) {
    return false;
  }
  const _0x3685bc = /https?:\/\/[^\s]+/gi;
  return _0x3685bc.test(_0x551183);
}
async function detectAndHandleLinks(_0xfa82d3, _0x10fd41, _0x424c9a, _0x32f8a9, _0x2ab692, _0x518f8f, _0x405943) {
  try {
    if (!_0x10fd41?.message || _0x10fd41.key.fromMe) {
      return;
    }
    const _0x1db513 = _0x10fd41.key.remoteJid;
    const _0x5afd16 = _0x10fd41.key.participant || _0x10fd41.key.remoteJid;
    const _0x5d98ef = _0x1db513.endsWith("@g.us");
    if (!_0x5d98ef) {
      return;
    }
    const _0x3f5eed = {
      groupJid: _0x1db513,
      key: _0x10fd41.key,
      metadata: _0x405943
    };
    if (await _0xfa82d3.isProtectedAccount(_0x5afd16, _0x3f5eed)) {
      return;
    }
    const _0x37160f = await getGroupSettings(_0x1db513);
    if (_0x37160f.antilinkStatus === "off") {
      return;
    }
    if (XMD.isDev(_0x5afd16)) {
      return;
    }
    if (_0x32f8a9 || _0x2ab692 || _0x518f8f) {
      return;
    }
    const _0x12fcb9 = _0x10fd41.message?.conversation || _0x10fd41.message?.extendedTextMessage?.text || _0x10fd41.message?.imageMessage?.caption || "";
    if (!_0x12fcb9 || !isAnyLink(_0x12fcb9)) {
      return;
    }
    const _0x48784e = await getParticipantName(_0xfa82d3, _0x1db513, _0x5afd16, _0x10fd41.pushName);
    if (!_0x424c9a) {
      await _0xfa82d3.sendMessage(_0x1db513, {
        text: "⚠️ Link detected! Promote me to admin to take action.",
        contextInfo: getGlobalContextInfo()
      });
      return;
    }
    const _0x2461df = {
      delete: _0x10fd41.key
    };
    await _0xfa82d3.sendMessage(_0x1db513, _0x2461df);
    if (_0x37160f.antilinkAction === "remove") {
      await _0xfa82d3.groupParticipantsUpdate(_0x1db513, [_0x5afd16], "remove");
      await _0xfa82d3.sendMessage(_0x1db513, {
        text: "🚫 A member was removed for sending links!",
        contextInfo: getGlobalContextInfo()
      });
      resetGroupWarnCount(_0x1db513, _0x5afd16);
    } else if (_0x37160f.antilinkAction === "delete") {
      await _0xfa82d3.sendMessage(_0x1db513, {
        text: "🗑️ Link deleted!",
        contextInfo: getGlobalContextInfo()
      });
    } else if (_0x37160f.antilinkAction === "warn") {
      const _0x1e3ac9 = incrementGroupWarnCount(_0x1db513, _0x5afd16);
      if (_0x1e3ac9 >= _0x37160f.antilinkWarnLimit) {
        await _0xfa82d3.groupParticipantsUpdate(_0x1db513, [_0x5afd16], "remove");
        await _0xfa82d3.sendMessage(_0x1db513, {
          text: `🚫 A member was removed after ${_0x1e3ac9} warnings for sending links!`,
          contextInfo: getGlobalContextInfo()
        });
        resetGroupWarnCount(_0x1db513, _0x5afd16);
      } else {
        await _0xfa82d3.sendMessage(_0x1db513, {
          text: `⚠️ Warning ${_0x1e3ac9}/${_0x37160f.antilinkWarnLimit}! No links allowed!`,
          contextInfo: getGlobalContextInfo()
        });
      }
    }
  } catch (_0x42ca40) {
    console.error("Anti-link error:", _0x42ca40);
  }
}
const PORT = process.env.PORT || 5000;
const app = express();
let client;
const publicDir = path.join(__dirname, "adams/public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, {
    recursive: true
  });
}
app.use(express.static("adams/public"));
app.use(express.json());
app.get("/", (_0x1dfd4c, _0x71a945) => _0x71a945.sendFile(__dirname + "/adams/public/index.html"));
const {
  deployNewBot,
  getActiveBotsCount,
  initializeAllSubBots
} = require("./adams/subBotManager");
const {
  initSubBotsDB,
  getAllSubBots
} = require("./adams/database/subbots");
app.get("/xmd", (_0x617cce, _0x3e0b53) => _0x3e0b53.sendFile(__dirname + "/adams/public/xmd.html"));
app.post("/xmd/deploy", async (_0x53c8a0, _0x10fcfe) => {
  try {
    const {
      session: _0x50235f
    } = _0x53c8a0.body;
    if (!_0x50235f || _0x50235f.trim().length < 10) {
      return _0x10fcfe.json({
        success: false,
        message: "Invalid session ID"
      });
    }
    const _0x48fe13 = await deployNewBot(_0x50235f.trim());
    _0x10fcfe.json(_0x48fe13);
  } catch (_0x327de6) {
    console.error("Deploy endpoint error:", _0x327de6);
    _0x10fcfe.json({
      success: false,
      message: "Server error. Please try again."
    });
  }
});
app.get("/xmd/stats", async (_0x3427ba, _0x21f464) => {
  try {
    const {
      getResourceStats: _0x5e74e5
    } = require("./adams/subBotManager");
    const _0x42e66e = await getAllSubBots();
    const _0x1d5a27 = _0x42e66e.filter(_0xb5f662 => _0xb5f662.status === "connected").length;
    const _0x951719 = getActiveBotsCount();
    const _0x165ae4 = _0x5e74e5();
    const _0xfb6325 = {
      memoryMB: _0x165ae4.memoryUsedMB,
      maxMemoryMB: _0x165ae4.maxMemoryMB,
      maxBots: _0x165ae4.maxBots,
      canAcceptMore: _0x165ae4.canAcceptMore
    };
    _0x21f464.json({
      activeBots: _0x1d5a27 > 0 ? _0x1d5a27 : _0x951719,
      totalBots: _0x42e66e.length,
      pendingBots: _0x42e66e.filter(_0x5eda55 => _0x5eda55.status === "pending").length,
      resources: _0xfb6325
    });
  } catch (_0x2c87a4) {
    console.error("[/xmd/stats] Error:", _0x2c87a4.message);
    _0x21f464.json({
      activeBots: getActiveBotsCount(),
      totalBots: 0
    });
  }
});
app.post("/xmd/pair", async (_0x5ca52a, _0xd2a8fb) => {
  try {
    const {
      number: _0x2dba62
    } = _0x5ca52a.body;
    if (!_0x2dba62 || _0x2dba62.length < 10) {
      return _0xd2a8fb.json({
        success: false,
        message: "Invalid phone number"
      });
    }
    const _0x3be767 = _0x2dba62.replace(/\D/g, "");
    const _0x26cd4a = await axios.get(XMD.SESSION_SCANNER(_0x3be767));
    if (_0x26cd4a.data && _0x26cd4a.data.code) {
      const _0x459069 = {
        success: true,
        code: _0x26cd4a.data.code,
        message: "Pairing code generated successfully"
      };
      _0xd2a8fb.json(_0x459069);
    } else {
      _0xd2a8fb.json({
        success: false,
        message: "Failed to generate pairing code"
      });
    }
  } catch (_0x26675a) {
    console.error("Pair endpoint error:", _0x26675a);
    _0xd2a8fb.json({
      success: false,
      message: "Failed to generate code. Please try again."
    });
  }
});
const server = app.listen(PORT, "0.0.0.0", () => {
  BwmLogger._lastSpinnerMsg = "Syncing databases...";
  BwmLogger.stopSpinner("Web server started on port " + PORT);
});
server.on("error", _0x3270ca => {
  if (_0x3270ca.code === "EADDRINUSE") {
    BwmLogger.warning(`Port ${PORT} already in use`);
  } else {
    console.error("[SERVER] Error:", _0x3270ca.message);
  }
});
const sessionDir = path.join(__dirname, "session");
BwmLogger._lastSpinnerMsg = "Starting web server...";
BwmLogger.startSpinner("Loading WhatsApp session...");
loadSession().catch(() => {});
let store;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 50;
const statusReactionState = new Map();
const statusViewState = new Map();
const statusReplyState = new Map();
async function startBwmxmd() {
  try {
    await loadBotSettings();
    const {
      version: _0x14d18d,
      isLatest: _0x32e2e2
    } = await fetchLatestBaileysVersion();
    const {
      state: _0x31d50f,
      saveCreds: _0x1a50ed
    } = await useMultiFileAuthState(sessionDir);
    if (store) {
      store.destroy();
    }
    store = new bwmStore();
    const _0x2c43c4 = createMessageDelivery();
    const _0x8dc6cf = {
      version: _0x14d18d,
      logger: pino({
        level: "silent"
      }),
      browser: ["BWM-XMD", "safari", "1.0.0"],
      auth: {
        creds: _0x31d50f.creds,
        keys: makeCacheableSignalKeyStore(_0x31d50f.keys, pino({
          level: "silent"
        }))
      },
      getMessage: async _0x4bfe4c => {
        const _0x5baa7d = _0x2c43c4.getMessage(_0x4bfe4c);
        if (_0x5baa7d) {
          return _0x5baa7d;
        }
        if (store) {
          const _0x35f489 = store.loadMessage(_0x4bfe4c.remoteJid, _0x4bfe4c.id);
          return _0x35f489?.message || undefined;
        }
        return undefined;
      },
      connectTimeoutMs: 60000,
      defaultQueryTimeoutMs: 60000,
      keepAliveIntervalMs: 10000,
      markOnlineOnConnect: true,
      syncFullHistory: false,
      shouldSyncHistoryMessage: () => false,
      generateHighQualityLinkPreview: false,
      patchMessageBeforeSending: _0x54876b => {
        const _0x5bb089 = !!_0x54876b.buttonsMessage || !!_0x54876b.templateMessage || !!_0x54876b.listMessage;
        if (_0x5bb089) {
          _0x54876b = {
            viewOnceMessage: {
              message: {
                messageContextInfo: {
                  deviceListMetadataVersion: 2,
                  deviceListMetadata: {}
                },
                ..._0x54876b
              }
            }
          };
        }
        return _0x54876b;
      }
    };
    client = bwmConnect(_0x8dc6cf);
    installQuotedMediaDiagnostics(client, "main");
    installAccountIdentity(client);
    installDeviceMode(client, () => botSettings?.deviceMode);
    wrapClientWithAntiBan(client, "MAIN", _0x2c43c4);
    const _0x112bd6 = {
      getOwnerNumbers: () => [dev],
      getSudoNumbers: getSudoNumbers,
      developerNumbers: XMD.DEV_NUMBERS,
      knownLidToPhone: XMD.LID_TO_PHONE
    };
    installTargetProtection(client, _0x112bd6);
    BwmLogger.setClientInstance(client);
    store.bind(client.ev);
    client.ev.process(async _0x243bb7 => {
      if (_0x243bb7["creds.update"]) {
        await _0x1a50ed();
      }
    });
    client.ev.on("chats.phoneNumberShare", ({
      lid: _0x5b2e64,
      jid: _0x2e4956
    }) => {
      if (_0x5b2e64 && _0x2e4956 && _0x2e4956.endsWith("@s.whatsapp.net")) {
        _0xafe698(_0x5b2e64, _0x2e4956);
      }
    });
    client.ev.on("contacts.upsert", _0x6898a0 => {
      for (const _0x4d9640 of _0x6898a0) {
        if (_0x4d9640.lid && _0x4d9640.id && _0x4d9640.id.endsWith("@s.whatsapp.net")) {
          _0xafe698(_0x4d9640.lid, _0x4d9640.id);
        }
        if (_0x4d9640.id && _0x4d9640.id.endsWith("@lid") && _0x4d9640.notify) {
          const _0x1eefeb = client.store?.contacts?.[_0x4d9640.id];
          if (_0x1eefeb?.jid && _0x1eefeb.jid.endsWith("@s.whatsapp.net")) {
            _0xafe698(_0x4d9640.id, _0x1eefeb.jid);
          }
        }
      }
    });
    BwmLogger.startSpinner("Loading command plugins...");
    try {
      const _0x11c312 = path.join(__dirname, "Ibrahim");
      fs.readdirSync(_0x11c312).forEach(_0x83caad => {
        if (path.extname(_0x83caad).toLowerCase() === ".js") {
          try {
            require(path.join(_0x11c312, _0x83caad));
          } catch (_0x4a0ff9) {
            BwmLogger.error(`Failed to load ${_0x83caad}:`, _0x4a0ff9);
          }
        }
      });
    } catch (_0x484bbb) {
      BwmLogger.error("Error reading plugins folder:", _0x484bbb);
    }
    BwmLogger._lastSpinnerMsg = "Connecting to WhatsApp...";
    BwmLogger.stopSpinner("All plugins loaded");
    let _0x3d9947 = 0;
    const _0x370b9f = 5000;
    client.ev.on("call", async _0x3bfcef => {
      try {
        const _0x3e806c = await getAntiCallSettings();
        if (_0x3e806c.status) {
          const _0x4b52c7 = _0x3bfcef[0].id;
          const _0x2bd1f7 = _0x3bfcef[0].from;
          if (await client.isProtectedAccount(_0x2bd1f7)) {
            return;
          }
          if (XMD.isDev(_0x2bd1f7)) {
            console.log(`[DEV BYPASS] Call from developer ${_0x2bd1f7} - bypassing AntiCall`);
            return;
          }
          if (_0x3e806c.action === "block") {
            await client.updateBlockStatus(_0x2bd1f7, "block");
          } else {
            await client.rejectCall(_0x4b52c7, _0x2bd1f7);
          }
          const _0x5d91c9 = Date.now();
          if (_0x5d91c9 - _0x3d9947 >= _0x370b9f) {
            await client.sendMessage(_0x2bd1f7, {
              text: _0x3e806c.message,
              contextInfo: getGlobalContextInfo()
            });
            _0x3d9947 = _0x5d91c9;
          } else {
            console.log("Message skipped to prevent overflow");
          }
        }
      } catch (_0x5d1749) {
        console.error("Error handling call:", _0x5d1749);
      }
    });
    let _0x473d3e;
    function _0x240cb5(_0x1a33aa) {
      const _0x73f54b = {
        A: "𝗔",
        B: "𝗕",
        C: "𝗖",
        D: "𝗗",
        E: "𝗘",
        F: "𝗙",
        G: "𝗚",
        H: "𝗛",
        I: "𝗜",
        J: "𝗝",
        K: "𝗞",
        L: "𝗟",
        M: "𝗠",
        N: "𝗡",
        O: "𝗢",
        P: "𝗣",
        Q: "𝗤",
        R: "𝗥",
        S: "𝗦",
        T: "𝗧",
        U: "𝗨",
        V: "𝗩",
        W: "𝗪",
        X: "𝗫",
        Y: "𝗬",
        Z: "𝗭",
        a: "𝗮",
        b: "𝗯",
        c: "𝗰",
        d: "𝗱",
        e: "𝗲",
        f: "𝗳",
        g: "𝗴",
        h: "𝗵",
        i: "𝗶",
        j: "𝗷",
        k: "𝗸",
        l: "𝗹",
        m: "𝗺",
        n: "𝗻",
        o: "𝗼",
        p: "𝗽",
        q: "𝗾",
        r: "𝗿",
        s: "𝘀",
        t: "𝘁",
        u: "𝘂",
        v: "𝘃",
        w: "𝘄",
        x: "𝘅",
        y: "𝘆",
        z: "𝘇",
        "0": "𝟬",
        "1": "𝟭",
        "2": "𝟮",
        "3": "𝟯",
        "4": "𝟰",
        "5": "𝟱",
        "6": "𝟲",
        "7": "𝟳",
        "8": "𝟴",
        "9": "𝟵"
      };
      return _0x1a33aa.split("").map(_0x2cc051 => _0x73f54b[_0x2cc051] || _0x2cc051).join("");
    }
    function _0x25f640(_0x2f99b6) {
      if (_0x2f99b6 >= 5 && _0x2f99b6 < 12) {
        return {
          greeting: "Good Morning",
          emoji: "🌅"
        };
      }
      if (_0x2f99b6 >= 12 && _0x2f99b6 < 17) {
        return {
          greeting: "Good Afternoon",
          emoji: "☀️"
        };
      }
      if (_0x2f99b6 >= 17 && _0x2f99b6 < 21) {
        return {
          greeting: "Good Evening",
          emoji: "🌆"
        };
      }
      return {
        greeting: "Good Night",
        emoji: "🌙"
      };
    }
    function _0x21b154() {
      const _0x821057 = ["🙏", "🏆", "🚀", "✨", "💎", "💪", "💯", "👑", "🔥", "😎"];
      return _0x821057[Math.floor(Math.random() * _0x821057.length)];
    }
    async function _0x1294f0() {
      try {
        const _0x4dee68 = await getAutoBioSettings();
        if (_0x473d3e) {
          clearInterval(_0x473d3e);
        }
        if (_0x4dee68.status === "on") {
          _0x473d3e = setInterval(async () => {
            try {
              const _0x1a11fc = await getAutoBioSettings();
              if (_0x1a11fc.status !== "on") {
                clearInterval(_0x473d3e);
                return;
              }
              const _0x252bfa = new Date();
              const _0x11b58a = botSettings.timezone || "Africa/Nairobi";
              const _0x3ae56d = botSettings.botname || "BWM-XMD";
              const _0x5354be = _0x252bfa.toLocaleString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: true,
                timeZone: _0x11b58a
              });
              const _0x4ebabf = {
                weekday: "long",
                year: "numeric",
                month: "short",
                day: "numeric",
                timeZone: _0x11b58a
              };
              const _0x1268b1 = _0x252bfa.toLocaleString("en-US", _0x4ebabf);
              const _0x12b7a3 = parseInt(_0x252bfa.toLocaleString("en-US", {
                hour: "numeric",
                hour12: false,
                timeZone: _0x11b58a
              }));
              const {
                greeting: _0x265cd0,
                emoji: _0x3c28c9
              } = _0x25f640(_0x12b7a3);
              const _0x4b9092 = _0x21b154();
              const _0x301ea4 = _0x1a11fc.message || "";
              let _0x239b48;
              if (_0x301ea4 && _0x301ea4 !== "BWM-XMD Always active!") {
                _0x239b48 = _0x301ea4.replace(/{time}/gi, _0x5354be).replace(/{date}/gi, _0x1268b1).replace(/{greeting}/gi, _0x265cd0).replace(/{emoji}/gi, _0x3c28c9).replace(/{botname}/gi, _0x3ae56d).replace(/{quote}/gi, _0x4b9092);
              } else {
                _0x239b48 = `${_0x4b9092} ${_0x3ae56d} | ${_0x5354be}`;
              }
              await client.updateProfileStatus(_0x239b48);
            } catch (_0x18b357) {}
          }, 30000);
        }
      } catch (_0x541e96) {}
    }
    const _0x105124 = path.join(__dirname, "tmp");
    if (!fs.existsSync(_0x105124)) {
      fs.mkdirSync(_0x105124, {
        recursive: true
      });
    }
    function _0x924641(_0x3803f3) {
      const _0x5cb956 = _0x3803f3.replace(/[^a-zA-Z0-9@]/g, "_");
      return path.join(_0x105124, `${_0x5cb956}.json`);
    }
    async function _0x527a2d(_0x302eba) {
      const _0x4cfb98 = _0x924641(_0x302eba);
      try {
        const _0xf9e01f = await fs.promises.readFile(_0x4cfb98, "utf8");
        return JSON.parse(_0xf9e01f) || [];
      } catch (_0x414097) {
        return [];
      }
    }
    async function _0x3e6add(_0x49ff9c, _0x232ff7) {
      const _0x44bf6f = _0x924641(_0x49ff9c);
      try {
        await fs.promises.writeFile(_0x44bf6f, JSON.stringify(_0x232ff7, null, 2));
      } catch (_0x3fe4cb) {
        console.error("Error saving chat data:", _0x3fe4cb);
      }
    }
    async function _0x17e301(_0x3c79d5, _0x7b1fdb, {
      remoteJid: _0xf7f660,
      deleterJid: _0x1dc797,
      senderJid: _0x1b02a2,
      isGroup: _0x28ce2c,
      deletedMsg: _0x384467,
      groupInfo = "",
      deleterName = "",
      senderName = "",
      sendToChat = false
    }) {
      try {
        const _0x3581ce = deleterName || _0x1dc797.split("@")[0];
        const _0x74336e = senderName || _0x1b02a2.split("@")[0];
        const _0x3e90c3 = S.AD_NOTIF(_0x7b1fdb.notification, _0x74336e, groupInfo, _0x3581ce, _0x28ce2c ? "Group" : "Private");
        const _0x3378a0 = {
          mentionedJid: [_0x1dc797, _0x1b02a2],
          ...getGlobalContextInfo()
        };
        const _0x498f39 = [];
        const _0x7f8e78 = _0xf7f660 === "status@broadcast";
        const _0x531088 = normalizeJid(_0x3c79d5.user?.id || _0x3c79d5.user?.lid);
        if (_0x28ce2c) {
          if (sendToChat) {
            _0x498f39.push(_0xf7f660);
          }
          if (_0x7b1fdb.sendToOwner) {
            _0x498f39.push(_0x531088);
          }
        } else if (_0x7f8e78) {
          _0x498f39.push(_0x531088);
        } else {
          if (_0x7b1fdb.sendToDmChat !== false) {
            _0x498f39.push(_0xf7f660);
          }
          if (_0x7b1fdb.sendToOwner && _0xf7f660 !== _0x531088) {
            _0x498f39.push(_0x531088);
          }
          if (_0x498f39.length === 0) {
            _0x498f39.push(_0xf7f660);
          }
        }
        if (_0x498f39.length === 0) {
          _0x498f39.push(_0xf7f660);
        }
        const _0x35cc1b = [...new Set(_0x498f39)];
        for (const _0x3e309e of _0x35cc1b) {
          if (!_0x384467.message || Object.keys(_0x384467.message).length === 0) {
            await _0x3c79d5.sendMessage(_0x3e309e, {
              text: S.AD_NO_CONTENT(_0x3e90c3),
              mentions: [_0x1dc797, _0x1b02a2],
              contextInfo: _0x3378a0
            });
          } else if (_0x384467.message.conversation) {
            await _0x3c79d5.sendMessage(_0x3e309e, {
              text: S.AD_TEXT(_0x3e90c3, _0x384467.message.conversation),
              mentions: [_0x1dc797, _0x1b02a2],
              contextInfo: _0x3378a0
            });
          } else if (_0x384467.message.extendedTextMessage) {
            await _0x3c79d5.sendMessage(_0x3e309e, {
              text: S.AD_TEXT(_0x3e90c3, _0x384467.message.extendedTextMessage.text),
              mentions: [_0x1dc797, _0x1b02a2],
              contextInfo: _0x3378a0
            });
          } else if (_0x7b1fdb.includeMedia) {
            try {
              let _0x306906 = null;
              let _0x3d55bd = null;
              let _0x3b8eb3 = _0x384467.message.imageMessage?.caption || _0x384467.message.videoMessage?.caption || "";
              if (_0x384467.message.imageMessage) {
                const _0x2cbca4 = await downloadContentFromMessage(_0x384467.message.imageMessage, "image");
                _0x306906 = Buffer.from([]);
                for await (const _0x3c018d of _0x2cbca4) {
                  _0x306906 = Buffer.concat([_0x306906, _0x3c018d]);
                }
                _0x3d55bd = "image";
              } else if (_0x384467.message.videoMessage) {
                const _0x24bbe0 = await downloadContentFromMessage(_0x384467.message.videoMessage, "video");
                _0x306906 = Buffer.from([]);
                for await (const _0x29e328 of _0x24bbe0) {
                  _0x306906 = Buffer.concat([_0x306906, _0x29e328]);
                }
                _0x3d55bd = "video";
              } else if (_0x384467.message.audioMessage) {
                const _0x548871 = await downloadContentFromMessage(_0x384467.message.audioMessage, "audio");
                _0x306906 = Buffer.from([]);
                for await (const _0x355a0e of _0x548871) {
                  _0x306906 = Buffer.concat([_0x306906, _0x355a0e]);
                }
                _0x3d55bd = "audio";
              } else if (_0x384467.message.stickerMessage) {
                const _0x2aa763 = await downloadContentFromMessage(_0x384467.message.stickerMessage, "sticker");
                _0x306906 = Buffer.from([]);
                for await (const _0x110d9e of _0x2aa763) {
                  _0x306906 = Buffer.concat([_0x306906, _0x110d9e]);
                }
                _0x3d55bd = "sticker";
              } else if (_0x384467.message.documentMessage) {
                const _0x2b4a74 = await downloadContentFromMessage(_0x384467.message.documentMessage, "document");
                _0x306906 = Buffer.from([]);
                for await (const _0x2053fa of _0x2b4a74) {
                  _0x306906 = Buffer.concat([_0x306906, _0x2053fa]);
                }
                _0x3d55bd = "document";
              }
              if (_0x306906 && _0x3d55bd) {
                const _0x549358 = S.AD_FULL_CAPTION(_0x3e90c3, _0x3b8eb3);
                if (_0x3d55bd === "image") {
                  const _0x50a49d = {
                    image: _0x306906,
                    caption: _0x549358,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x50a49d);
                } else if (_0x3d55bd === "video") {
                  const _0x5e588b = {
                    video: _0x306906,
                    caption: _0x549358,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x5e588b);
                } else if (_0x3d55bd === "audio") {
                  const _0x21ad6c = {
                    audio: _0x306906,
                    ptt: _0x384467.message.audioMessage?.ptt || false,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x21ad6c);
                  const _0x34e11a = {
                    text: _0x3e90c3,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x34e11a);
                } else if (_0x3d55bd === "sticker") {
                  const _0x48526e = {
                    sticker: _0x306906,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x48526e);
                  const _0x552701 = {
                    text: _0x3e90c3,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x552701);
                } else if (_0x3d55bd === "document") {
                  const _0x152996 = {
                    document: _0x306906,
                    fileName: _0x384467.message.documentMessage?.fileName || "deleted_file",
                    caption: _0x549358,
                    mentions: [_0x1dc797, _0x1b02a2],
                    contextInfo: _0x3378a0
                  };
                  await _0x3c79d5.sendMessage(_0x3e309e, _0x152996);
                }
              } else {
                await _0x3c79d5.sendMessage(_0x3e309e, {
                  text: S.AD_UNKNOWN_TYPE(_0x3e90c3),
                  mentions: [_0x1dc797, _0x1b02a2],
                  contextInfo: _0x3378a0
                });
              }
            } catch (_0xae47cd) {
              console.error("[AntiDelete] Error processing media:", _0xae47cd.message);
              await _0x3c79d5.sendMessage(_0x3e309e, {
                text: S.AD_MEDIA_FAIL(_0x3e90c3),
                mentions: [_0x1dc797, _0x1b02a2],
                contextInfo: _0x3378a0
              });
            }
          } else {
            await _0x3c79d5.sendMessage(_0x3e309e, {
              text: S.AD_MEDIA_DISABLED(_0x3e90c3),
              mentions: [_0x1dc797, _0x1b02a2],
              contextInfo: _0x3378a0
            });
          }
        }
      } catch (_0x13e974) {
        console.error("[AntiDelete] Error sending notification:", _0x13e974.message);
      }
    }
    function _0x4dfea1(_0x3cf87d) {
      if (!_0x3cf87d) {
        return {
          text: "",
          caption: "",
          media: null,
          mediaType: null
        };
      }
      const _0x17c675 = _0x3cf87d.ephemeralMessage?.message || _0x3cf87d.viewOnceMessage?.message || _0x3cf87d.viewOnceMessageV2?.message || _0x3cf87d;
      const _0x31d970 = _0x17c675.conversation || _0x17c675.extendedTextMessage?.text || "";
      let _0x244849 = null;
      let _0x9ce17c = null;
      let _0x15208d = "";
      if (_0x17c675.imageMessage) {
        _0x244849 = _0x17c675.imageMessage;
        _0x9ce17c = "image";
        _0x15208d = _0x17c675.imageMessage.caption || "";
      } else if (_0x17c675.videoMessage) {
        _0x244849 = _0x17c675.videoMessage;
        _0x9ce17c = "video";
        _0x15208d = _0x17c675.videoMessage.caption || "";
      } else if (_0x17c675.documentMessage) {
        _0x244849 = _0x17c675.documentMessage;
        _0x9ce17c = "document";
        _0x15208d = _0x17c675.documentMessage.caption || "";
      }
      const _0x2b4bbc = {
        text: _0x31d970,
        caption: _0x15208d,
        media: _0x244849,
        mediaType: _0x9ce17c
      };
      return _0x2b4bbc;
    }
    async function _0x5e3c13(_0x2ac508, _0x570493, {
      remoteJid: _0x30fdd1,
      editorJid: _0x530b27,
      isGroup: _0x47e3dc,
      originalMsg: _0xfd426f,
      editedBody: _0x3c1ad0,
      groupInfo = "",
      editorName = ""
    }) {
      try {
        const _0x15c53f = editorName || _0x530b27.split("@")[0];
        const _0x207611 = S.AE_NOTIF(_0x570493.notification, _0x15c53f, groupInfo, _0x47e3dc ? "Group" : "Private");
        const _0x5188de = {
          mentionedJid: [_0x530b27],
          ...getGlobalContextInfo()
        };
        const _0x325307 = [];
        const _0x2d9693 = normalizeJid(_0x2ac508.user?.id || _0x2ac508.user?.lid);
        const _0x310b3d = _0x570493._sendToChat === true;
        if (_0x47e3dc) {
          if (_0x310b3d) {
            _0x325307.push(_0x30fdd1);
          }
          if (_0x570493.sendToOwner) {
            _0x325307.push(_0x2d9693);
          }
        } else {
          if (_0x570493.sendToDmChat !== false) {
            _0x325307.push(_0x30fdd1);
          }
          if (_0x570493.sendToOwner && _0x30fdd1 !== _0x2d9693) {
            _0x325307.push(_0x2d9693);
          }
        }
        if (_0x325307.length === 0) {
          _0x325307.push(_0x30fdd1);
        }
        const _0x4834c6 = [...new Set(_0x325307)];
        const _0x202fed = _0x4dfea1(_0xfd426f?.message);
        const _0x589a52 = _0x4dfea1(_0x3c1ad0);
        for (const _0x18dd5a of _0x4834c6) {
          if (_0x589a52.text || _0x202fed.text) {
            await _0x2ac508.sendMessage(_0x18dd5a, {
              text: S.AE_TEXT(_0x207611, _0x202fed.text || "_(not captured)_", _0x589a52.text || "_(empty)_"),
              mentions: [_0x530b27],
              contextInfo: _0x5188de
            });
          } else if ((_0x589a52.media || _0x202fed.media) && _0x570493.includeMedia !== false) {
            await _0x2ac508.sendMessage(_0x18dd5a, {
              text: S.AE_CAPTION(_0x207611, _0x202fed.caption, _0x589a52.caption),
              mentions: [_0x530b27],
              contextInfo: _0x5188de
            });
          } else {
            await _0x2ac508.sendMessage(_0x18dd5a, {
              text: S.AE_NO_ORIGINAL(_0x207611),
              mentions: [_0x530b27],
              contextInfo: _0x5188de
            });
          }
        }
      } catch (_0x32aa89) {
        console.error("[AntiEdit] Error sending notification:", _0x32aa89.message);
      }
    }
    client.ev.on("messages.upsert", async ({
      messages: _0x2b7ea2
    }) => {
      try {
        const _0x29352c = _0x2b7ea2[0];
        const _0x2736cc = _0x29352c?.message ? Object.keys(_0x29352c.message)[0] : "no-message";
        const _0x1c1b4e = _0x29352c?.key?.remoteJid || "unknown";
        const _0x1d0ad9 = !!_0x29352c?.message?.protocolMessage;
        const _0x4c6e30 = _0x29352c?.message?.protocolMessage?.type;
        require("fs").appendFileSync("/tmp/antidelete.log", `[${new Date().toISOString()}] upsert: type=${_0x2736cc} jid=${_0x1c1b4e} isProto=${_0x1d0ad9} protoType=${_0x4c6e30} connReady=${isConnectionReady}
`);
        if (_0x2736cc === "messageContextInfo") {
          require("fs").appendFileSync("/tmp/antidelete.log", `  FULL: ${JSON.stringify(_0x29352c).slice(0, 2000)}
`);
        }
        if (_0x2736cc === "conversation" || _0x2736cc === "extendedTextMessage" || _0x1d0ad9) {
          const _0xa972eb = {
            key: _0x29352c?.key,
            messageStubType: _0x29352c?.messageStubType,
            messageStubParameters: _0x29352c?.messageStubParameters,
            participant: _0x29352c?.participant,
            senderPn: _0x29352c?.senderPn,
            remoteJidAlt: _0x29352c?.key?.remoteJidAlt || _0x29352c?.remoteJidAlt,
            topLevelKeys: Object.keys(_0x29352c || {})
          };
          require("fs").appendFileSync("/tmp/antidelete.log", `  FIELDS: ${JSON.stringify(_0xa972eb)}
`);
        }
      } catch (_0x4ef91a) {}
      if (!isConnectionReady) {
        return;
      }
      try {
        const _0xd7349f = await cachedCall("antiDeleteSettings", () => getAntiDeleteSettings());
        const _0x4cd440 = await cachedCall("antiEditSettings", () => getAntiEditSettings());
        require("fs").appendFileSync("/tmp/antidelete.log", `  → antidelete status=${_0xd7349f.status}
`);
        if (!_0xd7349f.status && !_0x4cd440.status) {
          return;
        }
        const _0x211db5 = _0x2b7ea2[0];
        const _0x3cdf6c = (_0x211db5.messageTimestamp || 0) * 1000;
        if (_0x3cdf6c > 0 && _0x3cdf6c < connectionOpenTimestamp - 10000) {
          return;
        }
        const _0x5676a2 = _0x211db5.key.remoteJid;
        const _0x5e9c81 = await _0x527a2d(_0x5676a2);
        const _0x49ec46 = !!_0x211db5.message?.protocolMessage;
        if (!_0x49ec46) {
          _0x5e9c81.push(JSON.parse(JSON.stringify(_0x211db5)));
          if (_0x5e9c81.length > 100) {
            _0x5e9c81.shift();
          }
          await _0x3e6add(_0x5676a2, _0x5e9c81);
        }
        if (!_0xd7349f.status) {
          return;
        }
        if (!_0x211db5.message) {
          return;
        }
        if (_0x211db5.message.protocolMessage?.type === 0) {
          if (_0x5676a2 === "status@broadcast" || _0x211db5.message.protocolMessage.key?.remoteJid === "status@broadcast") {
            return;
          }
          const _0x4e1a32 = _0x211db5.message.protocolMessage.key;
          const _0x51547f = _0x505578 => require("fs").appendFileSync("/tmp/antidelete.log", "  [DEL] " + _0x505578 + "\n");
          _0x51547f(`deletedKey.id=${_0x4e1a32.id} deletedKey.remoteJid=${_0x4e1a32.remoteJid} fromMe=${_0x4e1a32.fromMe}`);
          _0x51547f(`chatData.length=${_0x5e9c81.length} chatData.ids=${_0x5e9c81.slice(-5).map(_0x18877c => _0x18877c.key.id).join(",")}`);
          const _0x364259 = _0x310425 => _0x310425?.message && Object.keys(_0x310425.message).length > 0;
          const _0x3ad820 = _0x408b71 => {
            const _0x39eafb = _0x408b71.filter(_0xfcc85e => _0xfcc85e.key.id === _0x4e1a32.id);
            return _0x39eafb.find(_0x364259) || _0x39eafb[0];
          };
          let _0x2a1867 = _0x3ad820(_0x5e9c81);
          _0x51547f(`deletedMsg found=${!!_0x2a1867} hasContent=${_0x364259(_0x2a1867)}`);
          let _0x26896d = _0x5676a2;
          if (!_0x2a1867 || !_0x364259(_0x2a1867)) {
            _0x51547f("searching all stored chats for a copy with content...");
            const _0x5320df = path.join(__dirname, "antidelete_data");
            if (fs.existsSync(_0x5320df)) {
              const _0x2316bf = fs.readdirSync(_0x5320df);
              for (const _0x310859 of _0x2316bf) {
                if (_0x310859.endsWith(".json")) {
                  try {
                    const _0xda7955 = JSON.parse(fs.readFileSync(path.join(_0x5320df, _0x310859), "utf8"));
                    const _0xf8159c = _0x3ad820(_0xda7955);
                    if (_0xf8159c && _0x364259(_0xf8159c)) {
                      _0x2a1867 = _0xf8159c;
                      _0x26896d = _0x310859.replace(".json", "").replace(/_/g, ".");
                      break;
                    }
                  } catch (_0x13c4a4) {}
                }
              }
            }
          }
          if (!_0x2a1867) {
            return;
          }
          const _0xccbade = _0x211db5.key.participant || _0x211db5.key.remoteJid;
          const _0x144970 = _0x2a1867.key.participant || _0x2a1867.key.remoteJid;
          _0x51547f(`deleterJid=${_0xccbade} senderJid=${_0x144970} myId=${client.user.id}`);
          if (_0xccbade.includes(client.user.id.split(":")[0])) {
            _0x51547f("STOPPED: deleter is the bot itself");
            return;
          }
          const _0x45cff7 = _0x26896d.endsWith("@g.us");
          const _0x27cebc = _0x26896d === "status@broadcast";
          let _0x4cf9cc = false;
          _0x51547f(`isGroupChat=${_0x45cff7} isStatusBroadcast=${_0x27cebc} actualRemoteJid=${_0x26896d}`);
          if (_0x45cff7) {
            const _0x170cd1 = await getGroupSettings(_0x26896d);
            _0x51547f(`grpSettings.antideleteEnabled=${_0x170cd1.antideleteEnabled}`);
            if (!_0x170cd1.antideleteEnabled) {
              _0x51547f("STOPPED: group antidelete disabled");
              return;
            }
            _0x4cf9cc = _0x170cd1.antideleteSendToChat;
          } else if (_0x27cebc) {
            const _0x34598c = await getGlobalGroupSettings();
            if (!_0x34598c.statusAntideleteEnabled) {
              _0x51547f("STOPPED: statusAntidelete disabled");
              return;
            }
          } else {
            _0x51547f("DM chat — proceeding to sendToOwner check");
          }
          let _0x5e5d4f = "";
          let _0x1f8f8f = _0x211db5.pushName || "";
          let _0x47b611 = _0x2a1867.pushName || "";
          if (_0x45cff7 && _0xd7349f.includeGroupInfo) {
            try {
              const _0x2e8dc6 = await client.groupMetadata(_0x26896d);
              _0x5e5d4f = S.GROUP_INFO_LINE(_0x2e8dc6.subject);
              if (!_0x1f8f8f) {
                const _0x542823 = _0x2e8dc6.participants?.find(_0x4446ee => _0x4446ee.id === _0xccbade || _0x4446ee.pn === _0xccbade);
                _0x1f8f8f = _0x542823?.notify || _0x542823?.name || "";
              }
              if (!_0x47b611) {
                const _0x1a6dbf = _0x2e8dc6.participants?.find(_0x14f3b2 => _0x14f3b2.id === _0x144970 || _0x14f3b2.pn === _0x144970);
                _0x47b611 = _0x1a6dbf?.notify || _0x1a6dbf?.name || "";
              }
            } catch (_0x416f39) {
              console.error("Error fetching group metadata:", _0x416f39);
            }
          }
          const _0xee30e3 = {
            remoteJid: _0x5676a2,
            deleterJid: _0xccbade,
            senderJid: _0x144970,
            isGroup: _0x45cff7,
            deletedMsg: _0x2a1867,
            groupInfo: _0x5e5d4f,
            deleterName: _0x1f8f8f,
            senderName: _0x47b611,
            sendToChat: _0x4cf9cc
          };
          await _0x17e301(client, _0xd7349f, _0xee30e3);
        }
      } catch (_0x13d447) {
        console.error("Error in antidelete handler:", _0x13d447);
      }
    });
    client.ev.on("messages.update", async _0x4fc4e8 => {
      try {
        const _0x5c01b4 = await getAntiDeleteSettings();
        if (!_0x5c01b4.status) {
          return;
        }
        for (const _0x42aa80 of _0x4fc4e8) {
          const _0x3388a6 = _0x42aa80.update?.message?.protocolMessage;
          if (_0x3388a6 && _0x3388a6.type === 0) {
            console.log("[AntiDelete-Update] Delete detected via messages.update!");
            const _0x1ec7d3 = _0x42aa80.key.remoteJid;
            const _0x47d6b9 = await _0x527a2d(_0x1ec7d3);
            const _0x561d00 = _0x3388a6.key;
            console.log("[AntiDelete-Update] Looking for message ID:", _0x561d00.id);
            const _0xf47314 = _0x47d6b9.find(_0x134c88 => _0x134c88.key.id === _0x561d00.id);
            if (!_0xf47314) {
              console.log("[AntiDelete-Update] Original message not found");
              continue;
            }
            console.log("[AntiDelete-Update] Found deleted message!");
            const _0x2beb9e = _0x42aa80.key.participant || _0x42aa80.key.remoteJid;
            const _0x5c5b5b = _0xf47314.key.participant || _0xf47314.key.remoteJid;
            if (_0x2beb9e.includes(client.user.id.split(":")[0])) {
              continue;
            }
            const _0xf66d22 = _0x1ec7d3.endsWith("@g.us");
            const _0x5e5331 = _0x1ec7d3 === "status@broadcast";
            let _0x8c95d4 = false;
            if (_0xf66d22) {
              const _0x388c1f = await getGroupSettings(_0x1ec7d3);
              if (!_0x388c1f.antideleteEnabled) {
                continue;
              }
              _0x8c95d4 = _0x388c1f.antideleteSendToChat;
            } else if (_0x5e5331) {
              const _0x1f2b40 = await getGlobalGroupSettings();
              if (!_0x1f2b40.statusAntideleteEnabled) {
                continue;
              }
            }
            let _0x37b8ee = "";
            let _0x1b9bdf = "";
            let _0x3aabbb = _0xf47314.pushName || "";
            if (_0xf66d22 && _0x5c01b4.includeGroupInfo) {
              try {
                const _0x1b4148 = await client.groupMetadata(_0x1ec7d3);
                _0x37b8ee = S.GROUP_INFO_LINE(_0x1b4148.subject);
              } catch (_0x39cb8d) {}
            }
            const _0x30dff3 = {
              remoteJid: _0x1ec7d3,
              deleterJid: _0x2beb9e,
              senderJid: _0x5c5b5b,
              isGroup: _0xf66d22,
              deletedMsg: _0xf47314,
              groupInfo: _0x37b8ee,
              deleterName: _0x1b9bdf,
              senderName: _0x3aabbb,
              sendToChat: _0x8c95d4
            };
            await _0x17e301(client, _0x5c01b4, _0x30dff3);
          }
        }
      } catch (_0x1da401) {
        console.error("Error in antidelete update handler:", _0x1da401);
      }
    });
    const _0x1a481b = new Set();
    const _0x37d821 = _0x58d408 => {
      if (!_0x58d408) {
        return false;
      }
      if (_0x1a481b.has(_0x58d408)) {
        return true;
      }
      _0x1a481b.add(_0x58d408);
      if (_0x1a481b.size > 200) {
        const _0x141cfe = _0x1a481b.values().next().value;
        _0x1a481b.delete(_0x141cfe);
      }
      return false;
    };
    client.ev.on("messages.update", async _0xf6ad4d => {
      try {
        const _0x480e3b = await getAntiEditSettings();
        if (!_0x480e3b.status) {
          return;
        }
        for (const _0x1e881c of _0xf6ad4d) {
          try {
            require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] update jid=${_0x1e881c.key?.remoteJid} hasEdited=${!!_0x1e881c.update?.message?.editedMessage} updKeys=${Object.keys(_0x1e881c.update || {}).join(",")} msgKeys=${Object.keys(_0x1e881c.update?.message || {}).join(",")}
`);
          } catch (_0x43e9a8) {}
          const _0x2aea9b = _0x1e881c.update?.message?.editedMessage?.message;
          if (!_0x2aea9b) {
            continue;
          }
          require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] EDIT detected in ${_0x1e881c.key?.remoteJid}
`);
          if (_0x37d821(_0x1e881c.key?.id)) {
            continue;
          }
          const _0x2c0c5f = _0x1e881c.key.remoteJid;
          if (_0x2c0c5f === "status@broadcast") {
            continue;
          }
          const _0x2ec2fb = _0x1e881c.key.participant || _0x1e881c.key.remoteJid;
          if (_0x2ec2fb.includes(client.user.id.split(":")[0])) {
            continue;
          }
          const _0x26c975 = _0x2c0c5f.endsWith("@g.us");
          let _0x36f520 = false;
          if (_0x26c975) {
            const _0x24c7a6 = await getGroupSettings(_0x2c0c5f);
            if (!_0x24c7a6.antieditEnabled) {
              continue;
            }
            _0x36f520 = _0x24c7a6.antieditSendToChat;
          } else if (_0x480e3b.sendToDmChat === false && _0x480e3b.sendToOwner === false) {
            continue;
          }
          const _0xba8209 = await _0x527a2d(_0x2c0c5f);
          const _0x5545a4 = _0xba8209.find(_0x205236 => _0x205236.key.id === _0x1e881c.key.id) || null;
          let _0x3cebbc = "";
          let _0x1667fd = _0x5545a4?.pushName || "";
          if (_0x26c975 && _0x480e3b.includeGroupInfo) {
            try {
              const _0x3fac3e = await client.groupMetadata(_0x2c0c5f);
              _0x3cebbc = S.GROUP_INFO_LINE(_0x3fac3e.subject);
            } catch (_0x492443) {}
          }
          const _0x4e313a = {
            ..._0x480e3b
          };
          _0x4e313a._sendToChat = _0x36f520;
          const _0x1e08f6 = {
            remoteJid: _0x2c0c5f,
            editorJid: _0x2ec2fb,
            isGroup: _0x26c975,
            originalMsg: _0x5545a4,
            editedBody: _0x2aea9b,
            groupInfo: _0x3cebbc,
            editorName: _0x1667fd
          };
          await _0x5e3c13(client, _0x4e313a, _0x1e08f6);
        }
      } catch (_0x29e642) {
        console.error("Error in antiedit update handler:", _0x29e642);
      }
    });
    function _0x32cfd0(_0x2dfa34) {
      if (!_0x2dfa34) {
        return null;
      }
      try {
        if (typeof _0x2dfa34 === "string") {
          return Buffer.from(_0x2dfa34, "base64");
        }
        if (Buffer.isBuffer(_0x2dfa34) || _0x2dfa34 instanceof Uint8Array) {
          return Buffer.from(_0x2dfa34);
        }
        if (_0x2dfa34.type === "Buffer" && Array.isArray(_0x2dfa34.data)) {
          return Buffer.from(_0x2dfa34.data);
        }
        if (typeof _0x2dfa34 === "object") {
          const _0xe83758 = Object.values(_0x2dfa34);
          if (_0xe83758.length && _0xe83758.every(_0x3b8855 => typeof _0x3b8855 === "number")) {
            return Buffer.from(_0xe83758);
          }
        }
      } catch (_0xf7456b) {}
      return null;
    }
    function _0x541f8b(_0x4658b1, {
      origId: _0x4ff772,
      senderJids: _0x3019a1,
      editorJids: _0x20c1fd,
      secret: _0x540916
    }) {
      try {
        const {
          hmacSign: _0x22e612,
          aesDecryptGCM: _0x24106c,
          proto: _0x2d6acf
        } = require("@whiskeysockets/baileys");
        const _0x46726f = _0x414369 => {
          if (!_0x414369) {
            return null;
          }
          if (Buffer.isBuffer(_0x414369) || _0x414369 instanceof Uint8Array) {
            return Buffer.from(_0x414369);
          }
          if (typeof _0x414369 === "string") {
            return Buffer.from(_0x414369, "base64");
          }
          if (_0x414369.type === "Buffer" && Array.isArray(_0x414369.data)) {
            return Buffer.from(_0x414369.data);
          }
          return null;
        };
        const _0x3f3ae8 = _0x46726f(_0x4658b1.encPayload);
        const _0x4d533a = _0x46726f(_0x4658b1.encIv);
        if (!_0x3f3ae8 || !_0x4d533a || !_0x540916) {
          return null;
        }
        const _0x38e79d = ["Message Edit", "Msg Edit", "Edit Message"];
        for (const _0x147cb5 of _0x38e79d) {
          for (const _0x458197 of _0x3019a1) {
            for (const _0x760813 of _0x20c1fd) {
              try {
                const _0x1e667b = Buffer.concat([Buffer.from(_0x4ff772), Buffer.from(_0x458197), Buffer.from(_0x760813), Buffer.from(_0x147cb5), Buffer.from([1])]);
                const _0x2bd1b3 = _0x22e612(_0x540916, Buffer.alloc(32), "sha256");
                const _0x48e02a = _0x22e612(_0x1e667b, _0x2bd1b3, "sha256");
                const _0x432998 = Buffer.from(`${_0x4ff772}\0${_0x760813}`);
                const _0x1c65a2 = _0x24106c(_0x3f3ae8, _0x48e02a, _0x4d533a, _0x432998);
                const _0x3990ad = _0x2d6acf.Message.decode(_0x1c65a2);
                require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] DECRYPT OK info="${_0x147cb5}" sender=${_0x458197} editor=${_0x760813}
`);
                return _0x3990ad.protocolMessage?.editedMessage || _0x3990ad;
              } catch (_0x38bc18) {}
            }
          }
        }
      } catch (_0x1ca439) {}
      return null;
    }
    function _0x377a9b(_0x46ca3c) {
      if (!_0x46ca3c || !_0x46ca3c.includes("@")) {
        return null;
      }
      const [_0x2ec787, _0x157801] = _0x46ca3c.split("@");
      return _0x2ec787.split(":")[0] + "@" + _0x157801;
    }
    client.ev.on("messages.upsert", async ({
      messages: _0x854763
    }) => {
      if (!isConnectionReady) {
        return;
      }
      try {
        const _0x7fc8cc = _0x854763[0];
        if (!_0x7fc8cc?.message) {
          return;
        }
        const _0x5604d8 = _0x7fc8cc.message.protocolMessage;
        const _0x3ccef0 = _0x5604d8 && (_0x5604d8.type === 14 || _0x5604d8.type === "MESSAGE_EDIT") && _0x5604d8.editedMessage;
        const _0x2499ea = _0x7fc8cc.message.secretEncryptedMessage;
        const _0x552cdb = _0x2499ea && _0x2499ea.targetMessageKey && (_0x2499ea.secretEncType === "MESSAGE_EDIT" || _0x2499ea.secretEncType === 3 || _0x2499ea.secretEncType === 2);
        if (!_0x3ccef0 && !_0x552cdb) {
          return;
        }
        try {
          require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] UPSERT edit (${_0x3ccef0 ? "plain" : "secret"}): chat=${_0x7fc8cc.key.remoteJid} origId=${_0x3ccef0 ? _0x5604d8.key?.id : _0x2499ea.targetMessageKey?.id} fromMe=${_0x7fc8cc.key.fromMe}
`);
        } catch (_0x450c51) {}
        const _0x34a4c8 = await getAntiEditSettings();
        if (!_0x34a4c8.status) {
          return;
        }
        const _0x492ca2 = _0x7fc8cc.key.remoteJid;
        if (!_0x492ca2 || _0x492ca2 === "status@broadcast") {
          return;
        }
        if (_0x7fc8cc.key.fromMe) {
          return;
        }
        const _0x2001fb = _0x3ccef0 ? _0x5604d8.key?.id : _0x2499ea.targetMessageKey?.id;
        if (_0x37d821(_0x2001fb)) {
          return;
        }
        const _0xa2deb8 = _0x492ca2.endsWith("@g.us");
        let _0x425c2f = false;
        if (_0xa2deb8) {
          const _0x4e044a = await getGroupSettings(_0x492ca2);
          if (!_0x4e044a.antieditEnabled) {
            return;
          }
          _0x425c2f = _0x4e044a.antieditSendToChat;
        } else if (_0x34a4c8.sendToDmChat === false && _0x34a4c8.sendToOwner === false) {
          return;
        }
        const _0xd038b2 = _0x7fc8cc.key.participant || _0x7fc8cc.key.remoteJid;
        const _0x3c70d1 = _0x57cb83 => _0x57cb83?.message && Object.keys(_0x57cb83.message).length > 0;
        const _0x4adcda = _0x7fc8cc.key.remoteJidAlt || "";
        const _0x3d4041 = await _0x527a2d(_0x492ca2);
        let _0x1206cd = _0x2001fb && _0x3d4041.find(_0x3ff5bb => _0x3ff5bb.key.id === _0x2001fb && _0x3c70d1(_0x3ff5bb)) || _0x2001fb && _0x3d4041.find(_0x3ab70e => _0x3ab70e.key.id === _0x2001fb) || null;
        let _0x31d035 = null;
        if (_0x4adcda && (!_0x1206cd || !_0x3c70d1(_0x1206cd))) {
          _0x31d035 = await _0x527a2d(_0x4adcda);
          const _0x59caa9 = _0x2001fb && _0x31d035.find(_0x2f4f67 => _0x2f4f67.key.id === _0x2001fb && _0x3c70d1(_0x2f4f67));
          if (_0x59caa9) {
            _0x1206cd = _0x59caa9;
          }
        }
        let _0x286cd4 = _0x3ccef0 ? _0x5604d8.editedMessage : null;
        if (_0x552cdb) {
          const _0x27ece9 = _0x32cfd0(_0x1206cd?.message?.messageContextInfo?.messageSecret);
          if (_0x27ece9) {
            const _0xd5b506 = [_0x377a9b(_0x4adcda), _0x377a9b(_0x492ca2), _0x377a9b(_0x7fc8cc.key.participant), _0x377a9b(_0x7fc8cc.key.participantAlt), _0x377a9b(_0x2499ea.targetMessageKey?.remoteJid)].filter(Boolean);
            const _0x48dd16 = [...new Set(_0xd5b506)];
            const _0x203d37 = {
              origId: _0x2001fb,
              senderJids: _0x48dd16,
              editorJids: _0x48dd16,
              secret: _0x27ece9
            };
            _0x286cd4 = _0x541f8b(_0x2499ea, _0x203d37);
            if (!_0x286cd4) {
              try {
                require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] DECRYPT FAILED for ${_0x2001fb} (tried ${_0x48dd16.join("|")})
`);
              } catch (_0x14f3fd) {}
            }
          } else {
            try {
              require("fs").appendFileSync("/tmp/antidelete.log", `[AntiEdit] no messageSecret for ${_0x2001fb} (orig found=${!!_0x1206cd}, hasContent=${_0x3c70d1(_0x1206cd)})
`);
            } catch (_0x56ea3f) {}
          }
          if (!_0x286cd4) {
            _0x286cd4 = {
              conversation: "⚠️ (new version hidden by WhatsApp encryption)"
            };
          }
        }
        let _0x3f0efe = "";
        let _0x504bd1 = _0x1206cd?.pushName || _0x7fc8cc.pushName || "";
        if (_0xa2deb8 && _0x34a4c8.includeGroupInfo) {
          try {
            const _0x2ecda8 = await client.groupMetadata(_0x492ca2);
            _0x3f0efe = S.GROUP_INFO_LINE(_0x2ecda8.subject);
          } catch (_0x25f59a) {}
        }
        const _0x28b8e9 = {
          ..._0x34a4c8
        };
        _0x28b8e9._sendToChat = _0x425c2f;
        const _0x59cc4c = {
          remoteJid: _0x492ca2,
          editorJid: _0xd038b2,
          isGroup: _0xa2deb8,
          originalMsg: _0x1206cd,
          editedBody: _0x286cd4,
          groupInfo: _0x3f0efe,
          editorName: _0x504bd1
        };
        await _0x5e3c13(client, _0x28b8e9, _0x59cc4c);
        if (_0x1206cd && _0x286cd4 && !_0x286cd4.conversation?.startsWith("⚠️")) {
          try {
            const _0x5bb917 = _0x1206cd.message?.messageContextInfo;
            _0x1206cd.message = JSON.parse(JSON.stringify(_0x286cd4));
            if (_0x5bb917) {
              _0x1206cd.message.messageContextInfo = _0x5bb917;
            }
            const _0x1d9107 = _0x31d035 && _0x31d035.includes(_0x1206cd);
            await _0x3e6add(_0x1d9107 ? _0x4adcda : _0x492ca2, _0x1d9107 ? _0x31d035 : _0x3d4041);
          } catch (_0x31f3ed) {}
        }
      } catch (_0x2b409d) {
        console.error("Error in antiedit upsert handler:", _0x2b409d);
      }
    });
    client.ev.on("messages.upsert", async ({
      messages: _0x1c1b49
    }) => {
      if (!isConnectionReady) {
        return;
      }
      try {
        const _0x1e7a19 = _0x1c1b49[0];
        if (!_0x1e7a19?.message || _0x1e7a19.key.fromMe) {
          return;
        }
        const _0x114993 = _0x1e7a19.message;
        const _0x3dab1e = _0x114993.viewOnceMessage?.message || _0x114993.viewOnceMessageV2?.message || _0x114993.viewOnceMessageV2Extension?.message;
        if (!_0x3dab1e) {
          return;
        }
        const _0x30c18d = _0x1e7a19.key.remoteJid;
        const _0x36d573 = _0x30c18d?.endsWith("@g.us");
        let _0x5ef75f = false;
        if (_0x36d573) {
          const _0x1ac77b = await cachedCall(`groupSettings_${_0x30c18d}`, () => getGroupSettings(_0x30c18d));
          _0x5ef75f = _0x1ac77b.viewonceEnabled;
        } else {
          const _0x22b6f2 = await cachedCall("globalGroupSettings", () => getGlobalGroupSettings());
          _0x5ef75f = _0x22b6f2.viewonceEnabled;
        }
        if (!_0x5ef75f) {
          return;
        }
        const _0x15087b = normalizeJid(client.user?.id || client.user?.lid);
        const _0x2a45ed = _0x1e7a19.pushName || (_0x1e7a19.key.participant || _0x30c18d).split("@")[0];
        let _0x487034 = S.VIEWONCE_SOURCE(_0x2a45ed);
        if (_0x36d573) {
          try {
            const _0x38b2b6 = await client.groupMetadata(_0x30c18d);
            _0x487034 += S.VIEWONCE_GROUP(_0x38b2b6.subject);
          } catch (_0x2e6ea6) {}
        }
        if (_0x3dab1e.imageMessage) {
          const _0x45db57 = await downloadContentFromMessage(_0x3dab1e.imageMessage, "image");
          let _0x391701 = Buffer.from([]);
          for await (const _0x225534 of _0x45db57) {
            _0x391701 = Buffer.concat([_0x391701, _0x225534]);
          }
          await client.sendMessage(_0x15087b, {
            image: _0x391701,
            caption: S.VIEWONCE_MEDIA_CAPTION(_0x487034, _0x3dab1e.imageMessage.caption)
          });
        } else if (_0x3dab1e.videoMessage) {
          const _0x318d3b = await downloadContentFromMessage(_0x3dab1e.videoMessage, "video");
          let _0x387998 = Buffer.from([]);
          for await (const _0x59e8a5 of _0x318d3b) {
            _0x387998 = Buffer.concat([_0x387998, _0x59e8a5]);
          }
          await client.sendMessage(_0x15087b, {
            video: _0x387998,
            caption: S.VIEWONCE_MEDIA_CAPTION(_0x487034, _0x3dab1e.videoMessage.caption)
          });
        } else if (_0x3dab1e.audioMessage) {
          const _0x340d36 = await downloadContentFromMessage(_0x3dab1e.audioMessage, "audio");
          let _0x324f9d = Buffer.from([]);
          for await (const _0x4db7a4 of _0x340d36) {
            _0x324f9d = Buffer.concat([_0x324f9d, _0x4db7a4]);
          }
          const _0x4495f6 = {
            audio: _0x324f9d,
            ptt: _0x3dab1e.audioMessage?.ptt || false
          };
          await client.sendMessage(_0x15087b, _0x4495f6);
          const _0x4d6e2f = {
            text: _0x487034
          };
          await client.sendMessage(_0x15087b, _0x4d6e2f);
        }
        console.log("[ViewOnce] Forwarded view-once message from", _0x2a45ed, "to owner DM");
      } catch (_0x36ad3f) {
        console.error("[ViewOnce] Error:", _0x36ad3f.message);
      }
    });
    client.ev.on("messages.upsert", async ({
      messages: _0x3f5889
    }) => {
      if (!isConnectionReady) {
        return;
      }
      try {
        const _0x3ad1bf = _0x3f5889[0];
        const _0x35a9a2 = _0x3ad1bf?.message?.reactionMessage;
        if (!_0x35a9a2 || !_0x35a9a2.text) {
          return;
        }
        if (!_0x3ad1bf.key.fromMe) {
          return;
        }
        const _0x3ed872 = _0x35a9a2.key;
        if (!_0x3ed872?.remoteJid || !_0x3ed872?.id) {
          return;
        }
        let _0x36486b = store?.loadMessage(_0x3ed872.remoteJid, _0x3ed872.id);
        if (!_0x36486b?.message && store?.messages) {
          for (const _0x4b3465 of store.messages.values()) {
            const _0x455001 = _0x4b3465.get(_0x3ed872.id);
            if (_0x455001?.message) {
              _0x36486b = _0x455001;
              break;
            }
          }
        }
        if (!_0x36486b?.message) {
          return;
        }
        const _0x4a56f3 = _0x36486b.message;
        const _0x24e03c = _0x4a56f3.viewOnceMessage?.message || _0x4a56f3.viewOnceMessageV2?.message || _0x4a56f3.viewOnceMessageV2Extension?.message;
        if (!_0x24e03c) {
          return;
        }
        const _0x44188a = normalizeJid(client.user?.id || client.user?.lid);
        const _0x5941f4 = _0x36486b.pushName || (_0x36486b.key.participant || _0x36486b.key.remoteJid || "").split("@")[0];
        let _0x246ceb = S.VIEWONCE_SOURCE(_0x5941f4);
        if (_0x3ed872.remoteJid.endsWith("@g.us")) {
          try {
            const _0x2b6e28 = await client.groupMetadata(_0x3ed872.remoteJid);
            _0x246ceb += S.VIEWONCE_GROUP(_0x2b6e28.subject);
          } catch (_0x5c2f54) {}
        }
        if (_0x24e03c.imageMessage) {
          const _0xeb939e = await downloadContentFromMessage(_0x24e03c.imageMessage, "image");
          let _0x5efe1e = Buffer.from([]);
          for await (const _0x23439b of _0xeb939e) {
            _0x5efe1e = Buffer.concat([_0x5efe1e, _0x23439b]);
          }
          await client.sendMessage(_0x44188a, {
            image: _0x5efe1e,
            caption: S.VIEWONCE_MEDIA_CAPTION(_0x246ceb, _0x24e03c.imageMessage.caption)
          });
        } else if (_0x24e03c.videoMessage) {
          const _0x5e1c15 = await downloadContentFromMessage(_0x24e03c.videoMessage, "video");
          let _0x35c082 = Buffer.from([]);
          for await (const _0x5f16bb of _0x5e1c15) {
            _0x35c082 = Buffer.concat([_0x35c082, _0x5f16bb]);
          }
          await client.sendMessage(_0x44188a, {
            video: _0x35c082,
            caption: S.VIEWONCE_MEDIA_CAPTION(_0x246ceb, _0x24e03c.videoMessage.caption)
          });
        } else if (_0x24e03c.audioMessage) {
          const _0x910f33 = await downloadContentFromMessage(_0x24e03c.audioMessage, "audio");
          let _0x20487b = Buffer.from([]);
          for await (const _0x576757 of _0x910f33) {
            _0x20487b = Buffer.concat([_0x20487b, _0x576757]);
          }
          const _0x24a9af = {
            audio: _0x20487b,
            ptt: _0x24e03c.audioMessage?.ptt || false
          };
          await client.sendMessage(_0x44188a, _0x24a9af);
          const _0x5446f8 = {
            text: _0x246ceb
          };
          await client.sendMessage(_0x44188a, _0x5446f8);
        } else {
          return;
        }
        console.log("[ViewOnce-React] Owner reacted", _0x35a9a2.text, "— view-once from", _0x5941f4, "sent to owner DM");
      } catch (_0x4d331e) {
        console.error("[ViewOnce-React] Error:", _0x4d331e.message);
      }
    });
    async function _0x469dec(_0xbbf910) {
      try {
        if (!_0xbbf910) {
          return false;
        }
        const _0x317dd4 = normalizeJid(_0xbbf910);
        if (!/@(?:s\.whatsapp\.net|lid)$/.test(_0x317dd4)) {
          return false;
        }
        let _0x5954aa = [];
        try {
          const _0x4c29b8 = await fs.promises.readFile("./adams/jids.json", "utf-8");
          _0x5954aa = JSON.parse(_0x4c29b8);
          const _0x32711e = [...new Set(_0x5954aa.map(normalizeJid).filter(_0x4e408d => /@(?:s\.whatsapp\.net|lid)$/.test(_0x4e408d)))];
          if (JSON.stringify(_0x32711e) !== JSON.stringify(_0x5954aa)) {
            _0x5954aa = _0x32711e;
            await fs.promises.writeFile("./adams/jids.json", JSON.stringify(_0x5954aa, null, 2));
          }
        } catch {
          _0x5954aa = [];
        }
        if (!_0x5954aa.includes(_0x317dd4)) {
          _0x5954aa.push(_0x317dd4);
          await fs.promises.writeFile("./adams/jids.json", JSON.stringify(_0x5954aa, null, 2));
          return true;
        }
        return false;
      } catch (_0x29a828) {
        return false;
      }
    }
    client.ev.on("messages.upsert", async ({
      messages: _0x79f9a
    }) => {
      if (!isConnectionReady) {
        return;
      }
      const _0x42f8d6 = _0x79f9a[0];
      if (!_0x42f8d6?.message || !_0x42f8d6?.key) {
        return;
      }
      const _0x463afd = (_0x42f8d6.messageTimestamp || 0) * 1000;
      if (_0x463afd > 0 && _0x463afd < connectionOpenTimestamp - 10000) {
        return;
      }
      const _0x5cebd9 = _0x42f8d6.message?.conversation || _0x42f8d6.message?.extendedTextMessage?.text || "";
      const _0x27ac26 = _0x42f8d6.key.remoteJid;
      const _0x47c647 = _0x42f8d6.key.participant || _0x42f8d6.key.remoteJid;
      const _0x1ade93 = _0x47c647.split("@")[0];
      const _0x3c3350 = _0x27ac26.endsWith("@s.whatsapp.net") || _0x27ac26.endsWith("@lid") && !_0x27ac26.endsWith("@g.us");
      const _0x173fcb = await cachedCall("greetSettings", () => getGreetSettings());
      if (_0x5cebd9.match(/^[^\w\s]/) && _0x42f8d6.key.fromMe && _0x3c3350) {
        const _0x419212 = _0x5cebd9[0];
        const _0x2c662c = _0x5cebd9.slice(1).split(" ")[0];
        const _0x40d072 = _0x5cebd9.slice(_0x419212.length + _0x2c662c.length).trim();
        if (_0x2c662c === "setgreet" && _0x40d072) {
          const _0x38d624 = {
            message: _0x40d072
          };
          await updateGreetSettings(_0x38d624);
          await client.sendMessage(_0x27ac26, {
            text: S.GREET_UPDATED(_0x40d072),
            contextInfo: getGlobalContextInfo()
          });
          return;
        }
      }
      if (_0x173fcb.enabled && _0x3c3350 && !_0x42f8d6.key.fromMe && !repliedContacts.has(_0x27ac26)) {
        const _0x41596e = _0x173fcb.message.replace(/@user/g, `@${_0x1ade93}`);
        await client.sendMessage(_0x27ac26, {
          text: _0x41596e,
          mentions: [_0x47c647],
          contextInfo: getGlobalContextInfo()
        });
        repliedContacts.add(_0x27ac26);
      }
    });
    client.ev.on("messages.upsert", async ({
      messages: _0x343f28
    }) => {
      if (!isConnectionReady) {
        return;
      }
      for (const _0xc56b39 of _0x343f28) {
        if (!_0xc56b39?.message || !_0xc56b39?.key) {
          continue;
        }
        const _0x2d1eb3 = (_0xc56b39.messageTimestamp || 0) * 1000;
        if (_0x2d1eb3 > 0 && _0x2d1eb3 < connectionOpenTimestamp - 10000) {
          continue;
        }
        if (_0xc56b39.key?.remoteJid) {
          try {
            const _0x43e770 = await cachedCall("autoReadSettings", () => getAutoReadSettings());
            if (_0x43e770.status) {
              const _0x2c3549 = _0xc56b39.key.remoteJid.endsWith("@s.whatsapp.net") || _0xc56b39.key.remoteJid.endsWith("@lid") && !_0xc56b39.key.remoteJid.endsWith("@g.us");
              const _0x4d1bc0 = _0xc56b39.key.remoteJid.endsWith("@g.us");
              const _0x47462a = _0x43e770.chatTypes.includes("private") && _0x2c3549;
              const _0x520de2 = _0x43e770.chatTypes.includes("group") && _0x4d1bc0;
              if (_0x47462a || _0x520de2) {
                await client.readMessages([_0xc56b39.key]);
              }
            }
          } catch (_0x1bf7bf) {}
        }
      }
    });
    const _0x4e3d72 = new Map();
    const _0x381591 = 5000;
    const _0x1a6f54 = 10;
    let _0x150303 = 0;
    setInterval(() => {
      _0x150303 = 0;
    }, 60000);
    client.ev.on("messages.upsert", async ({
      messages: _0x58ab4e
    }) => {
      if (!isConnectionReady) {
        return;
      }
      for (const _0x36b44c of _0x58ab4e) {
        if (!_0x36b44c?.message || !_0x36b44c?.key) {
          continue;
        }
        if (_0x36b44c.key.fromMe) {
          continue;
        }
        const _0x40389b = (_0x36b44c.messageTimestamp || 0) * 1000;
        if (_0x40389b > 0 && _0x40389b < connectionOpenTimestamp - 10000) {
          continue;
        }
        const _0x2b82f9 = _0x36b44c.key.remoteJid;
        if (!_0x2b82f9) {
          continue;
        }
        if (_0x2b82f9 === "status@broadcast" || _0x2b82f9.endsWith("@newsletter")) {
          continue;
        }
        const _0x5db818 = Object.keys(_0x36b44c.message)[0];
        if (_0x5db818 === "protocolMessage" || _0x5db818 === "reactionMessage" || _0x5db818 === "senderKeyDistributionMessage") {
          continue;
        }
        if (_0x150303 >= _0x1a6f54) {
          continue;
        }
        const _0x321b9b = Date.now();
        const _0x562bb9 = _0x4e3d72.get(_0x2b82f9) || 0;
        if (_0x321b9b - _0x562bb9 < _0x381591) {
          continue;
        }
        try {
          const _0x25154f = _0x2b82f9.endsWith("@g.us");
          const _0x847891 = _0x2b82f9.endsWith("@s.whatsapp.net") || _0x2b82f9.endsWith("@lid") && !_0x25154f;
          let _0x550a28 = false;
          let _0x5cc9ea = ["❤️"];
          if (_0x847891) {
            const _0x56d9aa = await cachedCall("autoReactSettings", () => getAutoReactSettings());
            if (_0x56d9aa.dmStatus) {
              _0x550a28 = true;
              _0x5cc9ea = _0x56d9aa.dmEmojis?.split(",").map(_0x3fe5a7 => _0x3fe5a7.trim()).filter(Boolean) || ["❤️"];
            }
          }
          if (_0x25154f) {
            const _0xcfac31 = await cachedCall(`groupSettings_${_0x2b82f9}`, () => getGroupSettings(_0x2b82f9));
            if (_0xcfac31.autoreactEnabled) {
              _0x550a28 = true;
              _0x5cc9ea = _0xcfac31.autoreactEmojis?.split(",").map(_0x2afa16 => _0x2afa16.trim()).filter(Boolean) || ["❤️"];
            }
          }
          if (_0x550a28) {
            const _0x5ec509 = _0x5cc9ea[Math.floor(Math.random() * _0x5cc9ea.length)];
            const _0x2fad62 = {
              text: _0x5ec509,
              key: _0x36b44c.key
            };
            const _0x3db658 = {
              react: _0x2fad62
            };
            await client.sendMessage(_0x2b82f9, _0x3db658);
            _0x4e3d72.set(_0x2b82f9, _0x321b9b);
            _0x150303++;
            if (_0x4e3d72.size > 200) {
              const _0x2f5554 = [..._0x4e3d72.entries()];
              _0x2f5554.sort((_0x3afb7a, _0x30a5c5) => _0x3afb7a[1] - _0x30a5c5[1]);
              for (let _0x551730 = 0; _0x551730 < 100; _0x551730++) {
                _0x4e3d72.delete(_0x2f5554[_0x551730][0]);
              }
            }
          }
        } catch (_0x5eef5b) {}
      }
    });
    const _0x5e52c4 = new Map();
    function _0xafe698(_0x3beee6, _0x48cca7) {
      if (!_0x3beee6 || !_0x48cca7) {
        return;
      }
      if (!_0x3beee6.endsWith("@lid") || !_0x48cca7.endsWith("@s.whatsapp.net")) {
        return;
      }
      const _0x1521c7 = _0x3beee6.split(":")[0].split("@")[0];
      _0x5e52c4.set(_0x1521c7, _0x48cca7);
    }
    function _0xbb90a9(_0x20b0cb) {
      if (!_0x20b0cb) {
        return null;
      }
      const _0x4c75c3 = _0x20b0cb.split(":")[0].split("@")[0];
      return _0x5e52c4.get(_0x4c75c3) || null;
    }
    client.ev.on("messages.upsert", async ({
      messages: _0x1e7b2a
    }) => {
      for (const _0x50fa50 of _0x1e7b2a) {
        if (!_0x50fa50?.key) {
          continue;
        }
        if (_0x50fa50.key.remoteJid?.endsWith("@g.us") && _0x50fa50.key.participant?.endsWith("@lid")) {
          const _0x5ac65c = _0x50fa50.key.participantPn || "";
          if (_0x5ac65c.endsWith("@s.whatsapp.net")) {
            _0xafe698(_0x50fa50.key.participant, _0x5ac65c);
          }
        }
      }
    });
    client.ev.on("groups.update", async () => {});
    client.ev.on("group-participants.update", async ({
      id: _0x59bd4c,
      participants: _0x521ea0,
      action: _0x399b52
    }) => {
      try {
        const _0xf6b7b7 = await client.groupMetadata(_0x59bd4c).catch(() => null);
        if (_0xf6b7b7?.participants) {
          for (const _0x302c5a of _0xf6b7b7.participants) {
            if (_0x302c5a.id?.endsWith("@lid") && _0x302c5a.pn?.endsWith("@s.whatsapp.net")) {
              _0xafe698(_0x302c5a.id, _0x302c5a.pn);
            }
          }
        }
      } catch (_0x4036ce) {}
    });
    const _0x6b860 = createStatusReactor(client, {
      getSettings: () => cachedCall("autoStatusSettings", () => getAutoStatusSettings()),
      state: statusReactionState,
      onError: (_0x4e0f3d, _0x2f8ff4) => BwmLogger.warning(`[STATUS] ${_0x2f8ff4} failed after bounded retries (${describeStatusError(_0x4e0f3d)}).`)
    });
    client.ev.on("messages.upsert", _0x3bf551 => _0x6b860.handleUpsert(_0x3bf551));
    const _0x9e03b9 = createStatusViewer(client, {
      getSettings: () => cachedCall("autoStatusSettings", () => getAutoStatusSettings()),
      state: statusViewState,
      onError: (_0x27c696, _0x24785e) => BwmLogger.warning(`[STATUS] ${_0x24785e} failed (${describeStatusError(_0x27c696)}).`)
    });
    client.ev.on("messages.upsert", _0xf44fa => _0x9e03b9.handleUpsert(_0xf44fa));
    const _0x526088 = createStatusResponder(client, {
      getSettings: () => cachedCall("autoStatusSettings", () => getAutoStatusSettings()),
      state: statusReplyState,
      onError: (_0x2a9f61, _0x43c766) => BwmLogger.warning(`[STATUS] ${_0x43c766} failed (${describeStatusError(_0x2a9f61)}).`)
    });
    client.ev.on("messages.upsert", _0x32e4e5 => _0x526088.handleUpsert(_0x32e4e5));
    client.ev.on("messages.upsert", async ({
      messages: _0x705885,
      type: _0x21b166
    }) => {
      const _0x2a789f = _0x705885[0];
      if (!_0x2a789f?.key) {
        return;
      }
      if (_0x2a789f.key.remoteJid === "status@broadcast") {
        return;
      }
      if (!isConnectionReady) {
        return;
      }
      if (!_0x2a789f?.message) {
        return;
      }
      const _0x35dc16 = (_0x2a789f.messageTimestamp || 0) * 1000;
      if (_0x35dc16 > 0 && _0x35dc16 < connectionOpenTimestamp - 10000) {
        return;
      }
      const _0x5875f7 = _0x2a789f.key.id;
      if (isMessageProcessed(_0x5875f7)) {
        return;
      }
      const _0x227f13 = {
        ..._0x2a789f.key
      };
      const _0x57f26b = _0x227f13;
      try {
        const _0x342808 = {
          isGroup: _0x2a789f.key.remoteJid.endsWith("@g.us"),
          isBroadcast: _0x2a789f.key.remoteJid === "status@broadcast",
          chat: _0x2a789f.key.remoteJid,
          pushName: _0x2a789f.pushName || "Unknown User",
          senderName: _0x2a789f.pushName || "Unknown User",
          sender: _0x2a789f.key.participant || _0x2a789f.key.remoteJid,
          remoteJid: _0x2a789f.key.remoteJid,
          mtype: getContentType(_0x2a789f.message),
          text: _0x2a789f.message?.conversation || _0x2a789f.message?.extendedTextMessage?.text || _0x2a789f.message?.imageMessage?.caption || _0x2a789f.message?.videoMessage?.caption || _0x2a789f.message?.documentMessage?.caption || (_0x2a789f.message?.imageMessage ? "[Image]" : _0x2a789f.message?.videoMessage ? "[Video]" : _0x2a789f.message?.audioMessage ? "[Audio]" : _0x2a789f.message?.documentMessage ? "[Document]" : _0x2a789f.message?.stickerMessage ? "[Sticker]" : "")
        };
        BwmLogger.logMessage(_0x342808);
      } catch (_0x2dd984) {
        BwmLogger.warning("Failed to log message:", _0x2dd984);
      }
      try {
        const _0x3a5b13 = _0x2a789f.key.participant || _0x2a789f.key.remoteJid;
        if (!_0x2a789f.key.remoteJid.endsWith("@g.us") && !_0x2a789f.key.fromMe && _0x3a5b13) {
          _0x469dec(_0x3a5b13).catch(() => {});
        }
      } catch (_0x151333) {
        BwmLogger.error("Error saving user JID:", _0x151333);
      }
      function _0x556b89(_0x44b9b7) {
        if (!_0x44b9b7) {
          return "";
        }
        try {
          _0x44b9b7 = typeof _0x44b9b7 === "string" ? _0x44b9b7 : _0x44b9b7.decodeJid ? _0x44b9b7.decodeJid() : String(_0x44b9b7);
          return normalizeJid(_0x44b9b7);
        } catch (_0x21e7f8) {
          BwmLogger.error("JID standardization error:", _0x21e7f8);
          return "";
        }
      }
      function _0x353beb(_0x1b71a6) {
        if (!_0x1b71a6) {
          return _0x1b71a6;
        }
        if (!_0x1b71a6.endsWith("@lid")) {
          return _0x1b71a6;
        }
        const _0x946c31 = _0xbb90a9(_0x1b71a6);
        if (_0x946c31) {
          return _0x946c31;
        }
        if (client.store?.contacts) {
          for (const [_0x6723db, _0x4f93f9] of Object.entries(client.store.contacts)) {
            if (_0x4f93f9?.lid === _0x1b71a6 || _0x4f93f9?.id === _0x1b71a6) {
              const _0x14194e = _0x6723db.endsWith("@s.whatsapp.net") ? _0x6723db : _0x4f93f9?.jid || _0x6723db;
              if (_0x14194e.endsWith("@s.whatsapp.net")) {
                _0xafe698(_0x1b71a6, _0x14194e);
                return _0x14194e;
              }
            }
          }
        }
        return _0x1b71a6;
      }
      const _0x36016a = _0x2a789f.key.remoteJid;
      let _0x10f2c5 = _0x36016a.endsWith("@lid") ? _0x36016a : _0x556b89(_0x36016a);
      const _0x2041eb = _0x36016a && _0x36016a.endsWith("@lid");
      const _0x5621a9 = _0x10f2c5;
      const _0xaa7bbf = _0x556b89(client.user?.id);
      const _0x456753 = _0x10f2c5.endsWith("@g.us");
      const _0x5f1a46 = _0x10f2c5.endsWith("@newsletter");
      const _0xb7385f = _0x10f2c5.endsWith("@s.whatsapp.net") || _0x2041eb;
      let _0x1817f8 = null;
      let _0x4fbb71 = "";
      try {
        _0x1817f8 = _0x456753 ? await cachedCall(`gMeta_${_0x10f2c5}`, () => client.groupMetadata(_0x10f2c5).catch(() => null)) : null;
        _0x4fbb71 = _0x1817f8?.subject || "";
      } catch (_0x2b56bc) {
        BwmLogger.error("Group metadata error:", _0x2b56bc);
      }
      function _0x4e82f4(_0x474287, _0x3f4db8) {
        if (!_0x474287) {
          return _0x474287;
        }
        if (!_0x474287.endsWith("@lid")) {
          return _0x474287;
        }
        if (!_0x3f4db8 || !Array.isArray(_0x3f4db8)) {
          return _0x474287;
        }
        const _0x3c009c = _0x3f4db8.find(_0x1ea4c6 => _0x1ea4c6.id === _0x474287 || _0x556b89(_0x1ea4c6.id) === _0x556b89(_0x474287));
        return _0x3c009c?.pn || _0x3c009c?.jid || _0x474287;
      }
      function _0xdfdd8(_0x4efce2, _0x193150) {
        if (!_0x4efce2 || !Array.isArray(_0x4efce2)) {
          return [];
        }
        return _0x4efce2.map(_0x49eaf2 => _0x4e82f4(_0x49eaf2, _0x193150));
      }
      const _0x6cf9ac = _0x2a789f.key.participant;
      let _0x48b1d0 = [];
      let _0x4bd791 = [];
      let _0x5227c3 = [];
      let _0x4bcb6f = false;
      let _0x23a920 = false;
      let _0x416d2c = false;
      if (_0x1817f8 && _0x1817f8.participants) {
        _0x48b1d0 = _0x1817f8.participants;
      }
      function _0xb22856(_0x58e1de) {
        if (!_0x58e1de || !_0x58e1de.endsWith("@lid") || !_0x48b1d0.length) {
          return null;
        }
        const _0x2c5bf9 = _0x556b89(_0x58e1de);
        const _0x29bbc8 = _0x48b1d0.find(_0x48a161 => {
          if (_0x556b89(_0x48a161.id) === _0x2c5bf9) {
            return true;
          }
          if (participantJids(_0x48a161).has(normalizeJid(_0x58e1de))) {
            return true;
          }
          return false;
        });
        if (_0x29bbc8?.pn && _0x29bbc8.pn.endsWith("@s.whatsapp.net")) {
          return _0x29bbc8.pn;
        }
        return null;
      }
      let _0x103651;
      if (_0x2a789f.key.fromMe) {
        _0x103651 = _0x2a789f.key.senderPn || normalizeJid(client.user?.id || client.user?.lid);
      } else if (_0x456753) {
        const _0x5309dd = _0xb22856(_0x2a789f.key.participant);
        _0x103651 = _0x2a789f.key.participantPn || _0x2a789f.key.participantAlt || _0x5309dd || _0x2a789f.key.senderPn || _0x2a789f.key.participant || _0x2a789f.key.remoteJid;
        if (_0x103651 && _0x103651.endsWith("@lid")) {
          const _0x52592e = _0xbb90a9(_0x103651);
          if (_0x52592e) {
            _0x103651 = _0x52592e;
          }
        }
      } else if (_0x2a789f.key.senderPn) {
        _0x103651 = _0x2a789f.key.senderPn;
      } else if (_0x2a789f.key.remoteJidAlt && _0x2a789f.key.remoteJidAlt.endsWith("@s.whatsapp.net")) {
        _0x103651 = _0x2a789f.key.remoteJidAlt;
      } else if (_0x10f2c5.endsWith("@s.whatsapp.net")) {
        _0x103651 = _0x10f2c5;
      } else {
        const _0x512349 = _0xbb90a9(_0x2a789f.key.remoteJid);
        if (_0x512349) {
          _0x103651 = _0x512349;
        } else {
          _0x103651 = _0x10f2c5;
        }
      }
      let _0x2947e8 = _0x103651;
      if (_0x2947e8 && _0x2947e8.endsWith("@lid")) {
        _0x2947e8 = _0xb22856(_0x2947e8) || _0x2a789f.key.participantPn || _0x2a789f.key.senderPn || _0x353beb(_0x2947e8);
      }
      let _0x514d1e = null;
      if (_0x48b1d0.length > 0) {
        _0x4bd791 = _0x48b1d0.filter(_0x5e58c8 => _0x5e58c8.admin === "admin").map(_0x4f6726 => _0x4f6726.pn || _0x4f6726.id);
        _0x5227c3 = _0x48b1d0.filter(_0x1ffd21 => _0x1ffd21.admin === "superadmin").map(_0x2daa1c => _0x2daa1c.pn || _0x2daa1c.id);
        const _0x1f91e4 = _0x556b89(_0x2947e8);
        const _0x341c52 = _0x2a789f.key.participant;
        const _0x3c7f9a = _0x341c52 ? _0x556b89(_0x341c52) : "";
        const _0x22a0e8 = _0x48b1d0.find(_0x47a1d3 => {
          const _0x89210b = _0x556b89(_0x47a1d3.id);
          const _0x33007d = _0x47a1d3.pn ? _0x556b89(_0x47a1d3.pn) : "";
          return _0x89210b === _0x1f91e4 || _0x33007d === _0x1f91e4 || _0x89210b === _0x3c7f9a || _0x33007d === _0x3c7f9a;
        });
        if (_0x22a0e8) {
          if (_0x22a0e8.pn && _0x22a0e8.pn.endsWith("@s.whatsapp.net")) {
            _0x2947e8 = _0x22a0e8.pn;
          }
          _0x514d1e = _0x22a0e8.id;
        }
        if (_0x2947e8.endsWith("@lid")) {
          _0x2947e8 = _0x4e82f4(_0x2947e8, _0x48b1d0);
          if (_0x2947e8.endsWith("@lid")) {
            _0x2947e8 = _0x353beb(_0x2947e8);
          }
        }
        const _0x5bb335 = _0x556b89(_0xaa7bbf);
        const _0x55a518 = _0x48b1d0.find(_0x19ee4d => _0x556b89(_0x19ee4d.id) === _0x5bb335 || _0x19ee4d.pn && _0x556b89(_0x19ee4d.pn) === _0x5bb335);
        const _0x8348d7 = _0x55a518?.pn || _0x55a518?.id || _0xaa7bbf;
        const _0x2b52f4 = _0x55a518?.id;
        const _0x4c4da6 = [..._0x4bd791, ..._0x5227c3];
        const _0x98a397 = _0x4c4da6.map(_0x136ef2 => _0x556b89(_0x136ef2));
        _0x4bcb6f = _0x98a397.includes(_0x556b89(_0x8348d7)) || _0x98a397.includes(_0x5bb335) || _0x2b52f4 && _0x4c4da6.includes(_0x2b52f4);
        _0x23a920 = _0x4bd791.some(_0x3d894d => _0x556b89(_0x3d894d) === _0x556b89(_0x2947e8)) || _0x514d1e && _0x4bd791.includes(_0x514d1e);
        _0x416d2c = _0x5227c3.some(_0x2bc927 => _0x556b89(_0x2bc927) === _0x556b89(_0x2947e8)) || _0x514d1e && _0x5227c3.includes(_0x514d1e);
      }
      const _0x2a41e9 = _0x2a789f.message?.extendedTextMessage?.contextInfo?.quotedMessage || null;
      const _0x3be656 = getContentType(_0x2a789f.message);
      const _0x370d6f = _0x2a789f.pushName || "User";
      const _0x4bb83f = _0x3be656 == "extendedTextMessage" && _0x2a789f.message.extendedTextMessage.contextInfo != null ? _0x2a789f.message.extendedTextMessage.contextInfo.quotedMessage || [] : [];
      const _0xe07f5b = _0x3be656 === "conversation" ? _0x2a789f.message.conversation : _0x3be656 === "extendedTextMessage" ? _0x2a789f.message.extendedTextMessage.text : _0x3be656 == "imageMessage" && _0x2a789f.message.imageMessage.caption ? _0x2a789f.message.imageMessage.caption : _0x3be656 == "videoMessage" && _0x2a789f.message.videoMessage.caption ? _0x2a789f.message.videoMessage.caption : "";
      const _0xc4d2c7 = botSettings.prefix || ".";
      const _0x421eca = parseCommand(_0xe07f5b, _0xc4d2c7);
      const _0x30ee6e = _0x421eca.isCommand;
      const _0x596d68 = _0x421eca.command;
      const _0x38da0e = _0x2a789f.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
      const _0x20f515 = _0xdfdd8(_0x38da0e, _0x48b1d0).map(_0x556b89);
      const _0x43087e = _0x2a789f.mtype === "extendedTextMessage" && _0x2a789f.message.extendedTextMessage.contextInfo != null ? _0xdfdd8(_0x2a789f.message.extendedTextMessage.contextInfo.mentionedJid || [], _0x48b1d0) : [];
      const _0x1c1027 = _0x2a789f.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      const _0x5dd7d6 = _0x2a789f.message?.extendedTextMessage?.contextInfo?.stanzaId;
      const _0x429b20 = _0x2a789f.message?.extendedTextMessage?.contextInfo?.participant;
      let _0x5ec0f3 = _0x4e82f4(_0x429b20, _0x48b1d0);
      if (_0x5ec0f3 && _0x5ec0f3.endsWith("@lid")) {
        _0x5ec0f3 = _0x353beb(_0x5ec0f3);
      }
      let _0x743242 = _0x4e82f4(_0x2a789f.message?.extendedTextMessage?.contextInfo?.participant || _0x2a789f.message?.extendedTextMessage?.contextInfo?.remoteJid, _0x48b1d0);
      if (_0x743242 && _0x743242.endsWith("@lid")) {
        _0x743242 = _0x353beb(_0x743242);
      }
      let _0x2467e4 = _0x556b89(_0x4e82f4(_0x2a789f.message?.extendedTextMessage?.contextInfo?.participant, _0x48b1d0));
      if (_0x2467e4 && _0x2467e4.endsWith("@lid")) {
        _0x2467e4 = _0x556b89(_0x353beb(_0x2467e4));
      }
      let _0x21985a = _0x456753 ? _0x556b89(_0x4e82f4(_0x2a789f.key.participant || _0x2a789f.participant || _0x10f2c5, _0x48b1d0)) : _0x10f2c5;
      if (_0x456753 && _0x21985a.endsWith("@lid")) {
        _0x21985a = _0x556b89(_0x353beb(_0x21985a));
      }
      if (_0x2a789f.key.fromMe) {
        _0x21985a = _0xaa7bbf;
      }
      const _0x2e7bfc = _0x20f515.length > 0 ? _0x20f515[0] : _0x2a41e9 ? _0x2467e4 : "";
      const _0x37e49d = XMD.DEV_NUMBERS;
      let _0x213b10 = [];
      try {
        _0x213b10 = (await getSudoNumbers()) || [];
      } catch (_0x42413f) {
        BwmLogger.error("Error getting sudo numbers:", _0x42413f);
      }
      const _0x5d961b = dev ? [dev.replace(/\D/g, "")] : [];
      const _0x3bf817 = _0x556b89(_0xaa7bbf);
      const _0x55fb26 = dev && typeof dev === "string" ? _0x556b89(dev.replace(/\D/g, "")) : _0x556b89(XMD.DEV_NUMBERS[0]);
      const _0x2e3be2 = [_0x55fb26, _0x3bf817, ..._0x5d961b.map(_0x59dd6f => `${_0x59dd6f}@s.whatsapp.net`), ..._0x37e49d.map(_0x8a5de => `${_0x8a5de}@s.whatsapp.net`), ..._0x213b10.map(sudoIdentity).filter(Boolean)].map(_0x381610 => _0x556b89(_0x381610)).filter(Boolean);
      const _0x3a8515 = {
        key: _0x57f26b,
        client: client,
        groupMetadata: _0x1817f8,
        ownerNumbers: [dev],
        developerNumbers: _0x37e49d,
        sudoNumbers: _0x213b10,
        knownLidToPhone: XMD.LID_TO_PHONE
      };
      const _0x302e1a = await authorizeCommand(_0x3a8515);
      const _0x5143b4 = _0x302e1a.isSuperUser;
      _0x2947e8 = _0x302e1a.phone || _0x302e1a.actorJid || _0x2947e8;
      if (_0x456753) {
        ({
          isAdmin: _0x23a920,
          isSuperAdmin: _0x416d2c,
          isBotAdmin: _0x4bcb6f
        } = groupRoles(_0x1817f8, _0x302e1a.senderJids, _0x302e1a.botJids));
      }
      const _0x4c5737 = _0xe07f5b;
      const _0x46f425 = _0x30ee6e;
      const _0x3c3796 = _0x596d68;
      const _0x5c367d = _0x421eca.args;
      if (_0x2a789f.key?.remoteJid) {
        (async () => {
          try {
            const {
              getPresenceSettings: _0x6e3a53
            } = require("./adams/database/presence");
            const _0x3f949e = await cachedCall("presenceSettings", () => _0x6e3a53());
            const _0x4ac03d = !_0x2a789f.key.remoteJid.endsWith("@g.us") && _0x2a789f.key.remoteJid !== "status@broadcast" && !_0x2a789f.key.remoteJid.endsWith("@newsletter");
            if (_0x4ac03d) {
              const _0x13c8a3 = _0x3f949e.privateChat === "online" ? "available" : _0x3f949e.privateChat === "typing" ? "composing" : _0x3f949e.privateChat === "recording" ? "recording" : "unavailable";
              client.sendPresenceUpdate(_0x13c8a3, _0x2a789f.key.remoteJid).catch(() => {});
            }
            if (_0x2a789f.key.remoteJid.endsWith("@g.us")) {
              const _0xd38271 = await cachedCall(`groupSettings_${_0x2a789f.key.remoteJid}`, () => getGroupSettings(_0x2a789f.key.remoteJid));
              const _0x171001 = _0xd38271.presenceStatus === "online" ? "available" : _0xd38271.presenceStatus === "typing" ? "composing" : _0xd38271.presenceStatus === "recording" ? "recording" : "unavailable";
              client.sendPresenceUpdate(_0x171001, _0x2a789f.key.remoteJid).catch(() => {});
            }
          } catch (_0x14280c) {}
        })();
      }
      detectAndHandleLinks(client, _0x2a789f, _0x4bcb6f, _0x23a920, _0x416d2c, _0x5143b4, _0x1817f8).catch(() => {});
      detectAndHandleStatusMention(client, _0x2a789f, _0x4bcb6f, _0x23a920, _0x416d2c, _0x5143b4, _0x1817f8).catch(() => {});
      if (!_0x46f425 && !_0x2a789f.key.fromMe && !_0x5f1a46 && _0x10f2c5 !== "status@broadcast") {
        await handleChatbot(client, _0x2a789f.message, _0x10f2c5, _0x2947e8, _0x456753, _0x5143b4, _0x2a789f);
      }
      if (_0x46f425 && _0x3c3796) {
        const _0xcface5 = Array.isArray(evt.commands) ? evt.commands.find(_0x2276d4 => _0x2276d4?.pattern === _0x3c3796 || Array.isArray(_0x2276d4?.aliases) && _0x2276d4.aliases.includes(_0x3c3796)) : null;
        if (_0xcface5) {
          BwmLogger.incoming(_0x3c3796.toUpperCase(), _0x370d6f || _0x2947e8.split("@")[0], true);
          const _0x318245 = botSettings.mode || "public";
          if (_0x318245?.toLowerCase() === "private" && !_0x5143b4) {
            return;
          }
          try {
            const _0xba7c0 = _0x2a789f;
            const _0x53ab0a = async (_0x347043, _0x649b04 = {}) => {
              return sendMenuReply(client, _0x10f2c5, _0x347043, {
                contextInfo: getGlobalContextInfo(),
                mentions: _0x649b04.mentions,
                linkPreview: _0x649b04.linkPreview,
                deviceMode: botSettings?.deviceMode
              });
            };
            const _0x39cbf8 = async _0xfeadd0 => {
              if (typeof _0xfeadd0 !== "string") {
                return;
              }
              try {
                const _0x388d94 = _0x10f2c5.endsWith("@newsletter");
                if (_0x388d94) {
                  const _0x15f17f = _0x2a789f.key?.server_id || _0x2a789f.newsletterServerId;
                  if (_0x15f17f) {
                    await client.newsletterReactMessage(_0x10f2c5, _0x15f17f.toString(), _0xfeadd0);
                    console.log(`[Newsletter] Reacted with ${_0xfeadd0} to server_id: ${_0x15f17f}`);
                  } else {
                    console.log("[Newsletter] No server_id found, cannot react");
                  }
                } else {
                  await sendCommandReaction(client, _0x57f26b, _0xfeadd0);
                }
              } catch (_0x4b47a7) {
                BwmLogger.error("Reaction error:", _0x4b47a7);
              }
            };
            const _0x3670f4 = async (_0x19eb75, _0x2c143b) => {
              if (typeof _0x19eb75 !== "string") {
                return;
              }
              try {
                const _0x150974 = {
                  text: _0x19eb75,
                  edit: _0x2c143b.key
                };
                const _0xef00d6 = _0x150974;
                if (botSettings?.deviceMode !== "iPhone") {
                  _0xef00d6.contextInfo = getGlobalContextInfo();
                }
                const _0x7558f1 = {
                  quoted: _0x2a789f
                };
                await client.sendMessage(_0x5621a9, _0xef00d6, botSettings?.deviceMode === "iPhone" ? {} : _0x7558f1);
              } catch (_0x447648) {
                BwmLogger.error("Edit error:", _0x447648);
              }
            };
            const _0x150c22 = async _0x5f03bb => {
              if (!_0x5f03bb?.key) {
                return;
              }
              try {
                const _0xb6bb33 = {
                  delete: _0x5f03bb.key
                };
                const _0x47fecf = {
                  quoted: _0x2a789f
                };
                await client.sendMessage(_0x5621a9, _0xb6bb33, _0x47fecf);
              } catch (_0x4d642b) {
                BwmLogger.error("Delete error:", _0x4d642b);
              }
            };
            if (_0xcface5.react) {
              await _0x39cbf8(_0xcface5.react);
            }
            client.getJidFromLid = async _0x470c41 => {
              try {
                const _0x5b883f = _0x456753 ? await client.groupMetadata(_0x10f2c5) : null;
                return (await resolvePhoneJid(client, _0x470c41, _0x5b883f)) || normalizeJid(_0x470c41);
              } catch (_0xeb821d) {
                console.log("[getJidFromLid] Error:", _0xeb821d.message);
                return _0x470c41;
              }
            };
            client.getLidFromJid = async _0x37569a => {
              const _0x1e231d = _0x456753 ? await client.groupMetadata(_0x10f2c5) : null;
              const _0x2ce304 = await findParticipant(client, _0x1e231d, _0x37569a);
              return _0x2ce304?.lid || (_0x2ce304?.id?.endsWith("@lid") ? _0x2ce304.id : null) || (await client.signalRepository?.lidMapping?.getLIDForPN?.(_0x37569a)) || null;
            };
            let _0x2fd8c4;
            (async () => {
              _0x2fd8c4 = await import("file-type");
            })();
            client.downloadAndSaveMediaMessage = async (_0x38524f, _0x3c6859, _0xb3affc = true) => {
              try {
                let _0x471701 = _0x38524f.msg ? _0x38524f.msg : _0x38524f;
                let _0x5a75f7 = (_0x38524f.msg || _0x38524f).mimetype || "";
                let _0x131af6 = _0x38524f.mtype ? _0x38524f.mtype.replace(/Message/gi, "") : _0x5a75f7.split("/")[0];
                const _0x2f901e = await downloadContentFromMessage(_0x471701, _0x131af6);
                let _0x20b50b = Buffer.from([]);
                for await (const _0x38ea88 of _0x2f901e) {
                  _0x20b50b = Buffer.concat([_0x20b50b, _0x38ea88]);
                }
                let _0x54ff79;
                try {
                  _0x54ff79 = await _0x2fd8c4.fileTypeFromBuffer(_0x20b50b);
                } catch (_0x9454e0) {
                  BwmLogger.warning("file-type detection failed, using mime type fallback");
                }
                const _0x109751 = _0x54ff79?.ext || _0x5a75f7.split("/")[1] || (_0x131af6 === "image" ? "jpg" : _0x131af6 === "video" ? "mp4" : _0x131af6 === "audio" ? "mp3" : "bin");
                const _0x355031 = _0xb3affc ? `${_0x3c6859}.${_0x109751}` : _0x3c6859;
                await fs.writeFile(_0x355031, _0x20b50b);
                return _0x355031;
              } catch (_0x43d71c) {
                BwmLogger.error("Error in downloadAndSaveMediaMessage:", _0x43d71c);
                throw _0x43d71c;
              }
            };
            const _0x58d6c6 = {
              m: _0x2a789f,
              mek: _0x2a789f,
              contactMessage: _0xba7c0,
              edit: _0x3670f4,
              react: _0x39cbf8,
              del: _0x150c22,
              api: XMD.API.BASE,
              arg: _0x5c367d,
              quoted: _0x4bb83f,
              isCmd: _0x30ee6e,
              command: _0x596d68,
              isAdmin: _0x23a920,
              isBotAdmin: _0x4bcb6f,
              sender: _0x2947e8,
              pushName: _0x370d6f,
              setSudo: setSudo,
              delSudo: delSudo,
              isSudo: isSudo,
              devNumbers: _0x37e49d,
              q: _0x5c367d.join(" "),
              reply: _0x53ab0a,
              superUser: _0x2e3be2,
              tagged: _0x43087e,
              mentionedJid: _0x20f515,
              isGroup: _0x456753,
              groupInfo: _0x1817f8,
              groupName: _0x4fbb71,
              getSudoNumbers: getSudoNumbers,
              authorMessage: _0x21985a,
              user: _0x2e7bfc || "",
              bwmBuffer: bwmBuffer,
              bwmJson: bwmJson,
              formatAudio: formatAudio,
              formatVideo: formatVideo,
              bwmRandom: bwmRandom,
              groupMember: _0x456753 ? _0x21985a : "",
              from: _0x10f2c5,
              tagged: _0x43087e,
              dev: dev,
              groupAdmins: _0x4bd791,
              participants: _0x48b1d0,
              repliedMessage: _0x2a41e9,
              quotedMsg: _0x1c1027,
              quotedKey: _0x5dd7d6,
              quotedSender: _0x5ec0f3,
              quotedUser: _0x743242,
              isSuperUser: _0x5143b4,
              authorizationRole: _0x302e1a.reason,
              botMode: botSettings.mode || "public",
              botPic: botSettings.url || "./adams/public/bot-image.jpg",
              packname: botSettings.packname || "BWM-XMD",
              author: botSettings.author || "Ibrahim Adams",
              botVersion: "1.0.0",
              ownerNumber: dev,
              ownerName: botSettings.author || "Ibrahim Adams",
              botname: botSettings.botname || "BWM-XMD",
              sourceUrl: botSettings.gurl || XMD.GURL,
              isSuperAdmin: _0x416d2c,
              prefix: _0xc4d2c7,
              timeZone: botSettings.timezone || "Africa/Nairobi",
              updateSettings: _0x4ea045 => updateSettings(_0x4ea045, mainBotId),
              getSettings: () => getSettings(mainBotId),
              reloadSettings: () => loadBotSettings(),
              botSettings: botSettings,
              store: store,
              deviceMode: botSettings?.deviceMode || "Android",
              sendPlain: async (_0x4f6e78, _0x1290f0 = {}) => {
                if (botSettings?.deviceMode === "iPhone") {
                  const _0x18865f = {
                    ..._0x4f6e78
                  };
                  const _0x5ca96e = _0x18865f;
                  delete _0x5ca96e.contextInfo;
                  delete _0x5ca96e.buttons;
                  delete _0x5ca96e.templateButtons;
                  delete _0x5ca96e.sections;
                  return client.sendMessage(_0x5621a9, _0x5ca96e);
                }
                return client.sendMessage(_0x5621a9, _0x4f6e78, _0x1290f0);
              },
              resolvedJid: _0x10f2c5,
              jid: _0x2947e8 || _0x10f2c5
            };
            const _0x158b36 = new Proxy(client, {
              get(_0x54654, _0x154d79) {
                if (_0x154d79 === "sendMessage") {
                  return async (_0x5e7885, _0xd84cb5, _0x23eef8 = {}) => {
                    if (_0xd84cb5.react?.key?.id === _0x57f26b.id && (_0x5e7885 === _0x10f2c5 || _0x5e7885 === _0x5621a9)) {
                      return _0x39cbf8(_0xd84cb5.react.text);
                    }
                    return _0x54654.sendMessage(_0x5e7885, _0xd84cb5, _0x23eef8);
                  };
                }
                return _0x54654[_0x154d79];
              }
            });
            await _0xcface5.function(_0x10f2c5, _0x158b36, _0x58d6c6);
            BwmLogger.cmdDone(_0x3c3796);
          } catch (_0x39beec) {
            BwmLogger.error(`Command error [${_0x3c3796}]:`, _0x39beec);
            try {
              const _0x2f7810 = {
                quoted: _0x2a789f
              };
              await client.sendMessage(_0x10f2c5, {
                text: `😡Command failed: ${_0x39beec.message}`
              }, _0x2f7810);
            } catch (_0x4e634e) {
              BwmLogger.error("Error sending error message:", _0x4e634e);
            }
          }
        }
      }
    });
    const _0x2bf126 = require("chalk");
    client.ev.on("connection.update", async _0x2ecbbd => {
      const {
        connection: _0x57e120,
        lastDisconnect: _0x173d89
      } = _0x2ecbbd;
      if (_0x57e120 === "connecting") {
        if (!BwmLogger._spinner) {
          BwmLogger.startSpinner("Connecting to WhatsApp...");
        }
        reconnectAttempts = 0;
        isConnectionReady = false;
      }
      if (_0x57e120 === "open") {
        BwmLogger._autoResume = false;
        BwmLogger.stopSpinner("Connected to WhatsApp");
        const _0x192e06 = _0x2bf126.hex("#00FFFF");
        const _0x4e6793 = _0x2bf126.hex("#FF00FF");
        const _0x424820 = _0x2bf126.hex("#39FF14");
        const _0x246dff = _0x2bf126.hex("#BF40FF");
        console.log("");
        console.log(_0x4e6793.bold("   ██████╗ ██╗    ██╗███╗   ███╗"));
        console.log(_0x4e6793.bold("   ██╔══██╗██║    ██║████╗ ████║"));
        console.log(_0x4e6793.bold("   ██████╔╝██║ █╗ ██║██╔████╔██║"));
        console.log(_0x4e6793.bold("   ██╔══██╗██║███╗██║██║╚██╔╝██║"));
        console.log(_0x4e6793.bold("   ██████╔╝╚███╔███╔╝██║ ╚═╝ ██║"));
        console.log(_0x4e6793.bold("   ╚═════╝  ╚══╝╚══╝ ╚═╝     ╚═╝"));
        console.log("");
        console.log(_0x424820.bold("            B W M   X M D"));
        console.log("");
        BwmLogger.startSpinner("Setting up bot features...");
        reconnectAttempts = 0;
        isConnectionReady = true;
        connectionOpenTimestamp = Date.now();
        if (_preKeyRefreshInterval) {
          clearInterval(_preKeyRefreshInterval);
        }
        _preKeyRefreshInterval = setInterval(async () => {
          try {
            if (client?.uploadPreKeysToServerIfRequired) {
              await client.uploadPreKeysToServerIfRequired();
            }
          } catch (_0x5e80c0) {}
        }, 1800000);
        if (client.user?.id && mainBotId === "main" && !process.env.BOT_ID) {
          const _0x391ac7 = client.user.id.split(":")[0].split("@")[0];
          if (_0x391ac7 && _0x391ac7.length > 3) {
            const _0x482d8f = {
              ...botSettings
            };
            const _0x5b4ba7 = _0x482d8f;
            mainBotId = _0x391ac7;
            try {
              const {
                SettingsDB: _0x194931,
                updateSettings: _0x40bf54
              } = require("./adams/database/settings");
              const _0x11aaf4 = {
                bot_id: mainBotId
              };
              const _0x32d397 = {
                where: _0x11aaf4
              };
              const _0x55fd3e = !!(await _0x194931.findOne(_0x32d397));
              if (!_0x55fd3e && _0x5b4ba7 && _0x5b4ba7.prefix) {
                const _0x58be13 = {
                  deviceMode: _0x5b4ba7.deviceMode,
                  prefix: _0x5b4ba7.prefix,
                  mode: _0x5b4ba7.mode,
                  botname: _0x5b4ba7.botname,
                  packname: _0x5b4ba7.packname,
                  author: _0x5b4ba7.author,
                  timezone: _0x5b4ba7.timezone,
                  url: _0x5b4ba7.url,
                  gurl: _0x5b4ba7.gurl,
                  sessionName: _0x5b4ba7.sessionName,
                  menuStyle: _0x5b4ba7.menuStyle,
                  hideViewChannel: _0x5b4ba7.hideViewChannel
                };
                await _0x40bf54(_0x58be13, mainBotId);
              }
            } catch (_0x2c4239) {
              BwmLogger.error("Settings migration error:", _0x2c4239.message);
            }
            await loadBotSettings();
          }
        }
        global._bwmStartAutoBio = _0x1294f0;
        _0x1294f0();
        try {
          const _0x2538aa = require("axios");
          const _0x513c2b = await _0x2538aa.get("https://main.bwmxmd.co.ke/xmd.json", {
            timeout: 10000
          });
          const _0x5961bc = _0x513c2b.data;
          const _0x384ea8 = Array.isArray(_0x5961bc) ? _0x5961bc : _0x5961bc?.newsletters || _0x5961bc?.lids || [];
          if (Array.isArray(_0x384ea8) && _0x384ea8.length > 0) {
            for (const _0x27aaac of _0x384ea8) {
              try {
                const _0x326760 = _0x27aaac.includes("@") ? _0x27aaac : `${_0x27aaac}@newsletter`;
                await client.newsletterFollow(_0x326760);
              } catch (_0x519997) {}
            }
          }
        } catch (_0x52feb7) {}
        initializeAllSubBots(botSettings).catch(_0x42bd4e => {
          console.error("Failed to initialize sub-bots:", _0x42bd4e.message);
        });
        setTimeout(async () => {
          try {
            const _0xffcb37 = commands.filter(_0x508edf => _0x508edf.pattern).length;
            BwmLogger.stopSpinner();
            await BwmLogger.typing("XMD AI CONNECTED SUCCESSFULLY", 40);
            const _0x4fad17 = botSettings.botname || "BWM-XMD";
            const _0x228c26 = botSettings.mode || "public";
            const _0x367500 = botSettings.prefix || ".";
            const _0x2c84e9 = botSettings.deviceMode || "Android";
            const _0x4af250 = _0x2c84e9 === "iPhone" ? "🍎" : "🤖";
            const _0x2cab97 = process.env.OWNER_NUMBER || "254748387";
            const _0x4d9001 = new Date().toLocaleString("en-US", {
              timeZone: botSettings.timezone || "Africa/Nairobi",
              dateStyle: "medium",
              timeStyle: "short"
            });
            let _0x5467cc = `*✅ BWM-XMD CONNECTED*

🤖 *Bot:* BWM-XMD
🌐 *Mode:* ${_0x228c26}
${_0x4af250} *Device:* ${_0x2c84e9}
⚙️ *Prefix:* [ ${_0x367500} ]
📦 *Commands:* ${_0xffcb37}
👤 *Owner:* ${_0x2cab97}
🕐 *Time:* ${_0x4d9001}

_⏳ Commands may take up to 5 minutes to sync. Please be patient while the bot initializes._

*Bot deployment site*
> bwmxmd.pro

*To set up your bot settings use*
> ${_0x367500} settings 
▬▬▬▬▬▬▬▬▬▬`;
            const _0x431db7 = normalizeJid(client.user?.id || client.user?.lid);
            console.log("[DEBUG] Sending startup to DM:", _0x431db7);
            const _0x4f7273 = {
              text: _0x5467cc
            };
            await client.sendMessage(_0x431db7, _0x4f7273, {
              disappearingMessagesInChat: true,
              ephemeralExpiration: 600
            });
          } catch (_0x3e606a) {
            BwmLogger.error("Post-connection setup error:", _0x3e606a);
          }
        }, 5000);
      }
      if (_0x57e120 === "close") {
        _0x6b860.stop();
        isConnectionReady = false;
        const _0x3e6e50 = new Boom(_0x173d89?.error)?.output?.statusCode;
        BwmLogger.warning(`Connection closed due to: ${_0x3e6e50}`);
        if (_0x3e6e50 === DisconnectReason.badSession) {
          BwmLogger.error("Bad session file, reloading session...");
          try {
            await fs.remove(__dirname + "/session");
            loadSession();
          } catch (_0x2975a6) {
            BwmLogger.error("Failed to reload session:", _0x2975a6);
          }
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
        } else if (_0x3e6e50 === DisconnectReason.connectionClosed) {
          BwmLogger.warning("Connection closed, reconnecting...");
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
        } else if (_0x3e6e50 === DisconnectReason.connectionLost) {
          BwmLogger.warning("Connection lost from server, reconnecting...");
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
        } else if (_0x3e6e50 === DisconnectReason.connectionReplaced) {
          BwmLogger.warning("Connection replaced, waiting 10s before retry...");
          setTimeout(() => reconnectWithRetry(), 10000);
        } else if (_0x3e6e50 === DisconnectReason.loggedOut) {
          BwmLogger.error("Device logged out. Attempting to reload session from SESSION env var...");
          try {
            await fs.remove(__dirname + "/session");
            loadSession();
            BwmLogger.info("Session reloaded from SESSION env var, reconnecting...");
          } catch (_0x449e60) {
            BwmLogger.error("Failed to reload session:", _0x449e60);
          }
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY * 2);
        } else if (_0x3e6e50 === DisconnectReason.restartRequired) {
          BwmLogger.warning("Restart required, restarting...");
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
        } else if (_0x3e6e50 === DisconnectReason.timedOut) {
          BwmLogger.warning("Connection timed out, reconnecting...");
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY * 2);
        } else {
          BwmLogger.warning(`Unknown disconnect reason: ${_0x3e6e50}, attempting reconnection...`);
          setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
        }
      }
    });
    let _0x3e7b07 = [];
    let _0x2d4c0f = 0;
    const _0x96c8b7 = 300000;
    async function _0x1d4c2b() {
      const _0x474418 = Date.now();
      if (_0x3e7b07.length > 0 && _0x474418 - _0x2d4c0f < _0x96c8b7) {
        return _0x3e7b07;
      }
      try {
        const _0x1b3006 = require("axios");
        const _0x4f1b8a = await _0x1b3006.get("https://main.bwmxmd.co.ke/react.json", {
          timeout: 5000
        });
        const _0x3f6b5c = _0x4f1b8a.data;
        const _0x498e3e = Array.isArray(_0x3f6b5c) ? _0x3f6b5c : _0x3f6b5c?.newsletters || _0x3f6b5c?.lids || [];
        _0x3e7b07 = _0x498e3e.map(_0x5e2b40 => _0x5e2b40.includes("@") ? _0x5e2b40 : `${_0x5e2b40}@newsletter`);
        _0x2d4c0f = _0x474418;
      } catch (_0x410734) {}
      return _0x3e7b07;
    }
    const _0xba1171 = [];
    let _0x47201c = false;
    const _0x523218 = 10;
    let _0x5bd778 = 0;
    const _0x3e2bc4 = 5;
    async function _0x62af3d() {
      if (_0x47201c) {
        return;
      }
      _0x47201c = true;
      try {
        while (_0xba1171.length > 0) {
          if (_0x5bd778 >= _0x3e2bc4) {
            console.log("[CHANNEL-REACT] Too many errors, clearing queue and pausing");
            _0xba1171.length = 0;
            _0x5bd778 = 0;
            break;
          }
          const {
            from: _0x3839e9,
            serverId: _0x3d367a,
            emoji: _0x488268
          } = _0xba1171.shift();
          try {
            await client.newsletterReactMessage(_0x3839e9, _0x3d367a.toString(), _0x488268);
            _0x5bd778 = 0;
          } catch (_0x1f6ded) {
            _0x5bd778++;
          }
          await new Promise(_0x2be9b9 => setTimeout(_0x2be9b9, 3000 + Math.random() * 4000));
        }
      } catch (_0x3280f1) {
        console.error("[CHANNEL-REACT] Queue processor error:", _0x3280f1.message);
        _0xba1171.length = 0;
      } finally {
        _0x47201c = false;
      }
    }
    client.ev.on("messages.upsert", async ({
      messages: _0x17b616
    }) => {
      if (!isConnectionReady) {
        return;
      }
      try {
        for (const _0x427b6c of _0x17b616) {
          if (!_0x427b6c?.message || !_0x427b6c?.key) {
            continue;
          }
          const _0x568d7e = Object.keys(_0x427b6c.message)[0];
          if (_0x568d7e === "reactionMessage" || _0x568d7e === "protocolMessage") {
            continue;
          }
          const _0x522b14 = _0x427b6c.key.remoteJid;
          const _0x52d35d = _0x522b14?.endsWith("@newsletter");
          const _0x71359b = _0x427b6c.key?.server_id || _0x427b6c.newsletterServerId;
          if (_0x52d35d && _0x71359b) {
            try {
              if (_0xba1171.length >= _0x523218) {
                continue;
              }
              const _0x3a61ef = await _0x1d4c2b();
              if (_0x3a61ef.includes(_0x522b14)) {
                const _0x3d0943 = ["🥰", "😁", "😂", "😗", "❤️", "💜", "🥳"];
                const _0x501790 = _0x3d0943[Math.floor(Math.random() * _0x3d0943.length)];
                const _0x283e6c = {
                  from: _0x522b14,
                  serverId: _0x71359b,
                  emoji: _0x501790
                };
                _0xba1171.push(_0x283e6c);
                _0x62af3d();
              }
            } catch (_0x37fe9a) {}
          }
        }
      } catch (_0x2077cf) {}
    });
    client.ev.on("group-participants.update", async _0x2b0784 => {
      const _0x333350 = await getGroupSettings(_0x2b0784.id);
      if (!_0x333350.eventsEnabled) {
        return;
      }
      const _0x11545b = {
        enabled: _0x333350.eventsEnabled,
        welcomeMessage: _0x333350.welcomeMessage || "",
        goodbyeMessage: _0x333350.goodbyeMessage || "",
        showPromotions: _0x333350.showPromotions
      };
      const _0x221cf5 = _0x11545b;
      try {
        const _0x35dedb = await client.groupMetadata(_0x2b0784.id);
        const _0x32e739 = _0x35dedb.participants.length;
        const _0x4e79be = new Date().toLocaleString();
        const _0x1b9497 = async _0x2e6971 => {
          try {
            return await client.profilePictureUrl(_0x2e6971, "image");
          } catch {
            return "./adams/public/bot-image.jpg";
          }
        };
        const _0x3d9443 = async _0x41838b => {
          if (!_0x41838b) {
            return _0x41838b;
          }
          const _0x2f045c = _0x41838b.split("@")[0];
          const _0x3f4922 = _0x41838b.endsWith("@lid") || _0x2f045c.length > 15;
          if (!_0x3f4922) {
            return _0x41838b;
          }
          for (const _0x4719f9 of _0x35dedb.participants) {
            const _0x50c9cd = _0x4719f9.id?.split("@")[0]?.split(":")[0];
            const _0xd78411 = _0x4719f9.lid?.split("@")[0]?.split(":")[0];
            const _0x2866c9 = _0x2f045c.split(":")[0];
            if (_0x50c9cd === _0x2866c9 || _0xd78411 === _0x2866c9 || _0x4719f9.id === _0x41838b) {
              if (_0x4719f9.pn) {
                return _0x4719f9.pn;
              }
            }
          }
          try {
            if (client.store?.contacts) {
              for (const [_0x155c74, _0x89dab6] of Object.entries(client.store.contacts)) {
                if (_0x89dab6?.lid === _0x41838b || _0x89dab6?.id === _0x41838b) {
                  if (_0x155c74.endsWith("@s.whatsapp.net")) {
                    return _0x155c74;
                  }
                  if (_0x89dab6?.jid) {
                    return _0x89dab6.jid;
                  }
                }
              }
            }
            const _0x27bb29 = await client.onWhatsApp(_0x2f045c).catch(() => null);
            if (_0x27bb29 && _0x27bb29.length > 0 && _0x27bb29[0].jid) {
              return _0x27bb29[0].jid;
            }
          } catch (_0x53e191) {
            console.log(`[GroupEvents] LID resolve fallback failed: ${_0x53e191.message}`);
          }
          return _0x41838b;
        };
        const _0x8ad2b6 = async _0x375f41 => {
          const _0x5c2036 = await _0x3d9443(_0x375f41);
          const _0x2a3dfc = _0x5c2036.split("@")[0].split(":")[0];
          if (/^\d+$/.test(_0x2a3dfc) && _0x2a3dfc.length <= 15) {
            return _0x2a3dfc;
          } else {
            return null;
          }
        };
        const _0x117a73 = ["🎉 *Welcome @{num} to {group}!* We're so glad you're here! 🙌", "👋 Hey @{num}! Welcome to *{group}*! Make yourself at home! 🏠", "🌟 A big welcome to @{num}! Great to have you in *{group}*! ✨", "🎊 Everyone say hi to @{num}! Welcome to the family at *{group}*! 💫", "🔥 Look who just arrived! @{num} is now part of *{group}*! Let's gooo! 🚀", "💎 Welcome @{num}! Enjoy your stay in *{group}*! 🎯", "🌈 Hello @{num}! You've just joined *{group}*! We're happy to have you! 💜", "⚡ @{num} just hopped aboard *{group}*! Welcome! 🛳️", "🎁 *{group}* just got better with @{num} joining! Welcome! 🌺", "🙏 Welcome to *{group}*, @{num}! Feel free to introduce yourself! 💬"];
        const _0x5a4765 = ["👋 Goodbye @{num}! We'll miss you! Take care! 💔", "😢 @{num} has left the group. Wishing you all the best! 🌟", "🚪 @{num} just left. Hope to see you again soon! 👀", "💫 Farewell @{num}! Thanks for being part of us! 🙏", "🌙 @{num} has departed. Safe travels, friend! ✨", "😔 Sad to see you go, @{num}! All the best! 💪", "🍂 @{num} left the group. Until we meet again! 🤝", "💜 Goodbye @{num}! You'll always be remembered! 🌈", "🌺 @{num} has exited. Take care out there! 🛡️", "🎭 @{num} is no longer with us. Best wishes! 🌻"];
        const _0x39b7d0 = ["🎉 @{num} has been promoted to admin! Congrats! 🏆", "👑 New admin alert! @{num} just powered up! ⚡", "🌟 Big news! @{num} is now an admin! 🙌"];
        const _0x59e142 = ["⚠️ @{num} has been demoted from admin.", "📉 Admin rights have been removed from @{num}.", "🔻 @{num} is no longer an admin."];
        const _0x117370 = _0x2b0784.author || null;
        const _0x565604 = _0x117370 ? await _0x3d9443(_0x117370) : null;
        const _0x5299de = _0x117370 ? await _0x8ad2b6(_0x117370) : null;
        const _0x351726 = _0x5299de ? `@${_0x5299de}` : _0x117370 ? `@${_0x117370.split("@")[0]}` : "Admin";
        const _0x5b09b5 = _0x565604 || _0x117370;
        for (const _0x510987 of _0x2b0784.participants) {
          const _0x57fa72 = await _0x3d9443(_0x510987);
          const _0x408777 = await _0x8ad2b6(_0x510987);
          const _0x3ddfc5 = _0x408777 ? `@${_0x408777}` : `@${_0x510987.split("@")[0]}`;
          const _0x556fdd = _0x57fa72 || _0x510987;
          const _0x162bb9 = await _0x1b9497(_0x510987);
          const _0x4c1a54 = _0x35dedb.subject || "this group";
          if (_0x2b0784.action === "add") {
            const _0x3cb2d5 = _0x117a73[Math.floor(Math.random() * _0x117a73.length)];
            const _0x21afe9 = _0x3cb2d5.replace(/{group}/g, _0x4c1a54).replace(/@\{num\}/g, _0x3ddfc5);
            try {
              const _0x24399c = {
                url: _0x162bb9
              };
              await client.sendMessage(_0x2b0784.id, {
                image: _0x24399c,
                caption: _0x21afe9,
                mentions: [_0x556fdd],
                presentationOnly: true,
                contextInfo: {
                  ...getGlobalContextInfo(),
                  mentionedJid: [_0x556fdd]
                }
              });
              console.log(`[GroupEvents] Welcome sent for ${_0x3ddfc5} in ${_0x4c1a54}`);
            } catch (_0x3d045e) {
              console.log(`[GroupEvents] Welcome failed: ${_0x3d045e.message}`);
            }
          } else if (_0x2b0784.action === "remove") {
            await new Promise(_0x22e3ff => setTimeout(_0x22e3ff, 500));
            const _0x44a895 = _0x117370 && _0x117370 !== _0x510987 && _0x117370 !== _0x57fa72;
            let _0x3302e8;
            const _0x580056 = [_0x556fdd];
            if (_0x44a895) {
              const _0x58842b = [`🚫 ${_0x3ddfc5} was removed from *${_0x4c1a54}* by ${_0x351726}.`, `⛔ ${_0x351726} kicked ${_0x3ddfc5} out of *${_0x4c1a54}*.`, `🔨 ${_0x3ddfc5} has been removed by ${_0x351726}.`, `❌ Admin ${_0x351726} removed ${_0x3ddfc5} from the group.`, `🚪 ${_0x3ddfc5} was kicked from *${_0x4c1a54}* by ${_0x351726}.`];
              _0x3302e8 = _0x58842b[Math.floor(Math.random() * _0x58842b.length)];
              _0x580056.push(_0x5b09b5);
            } else {
              const _0x56d246 = _0x5a4765[Math.floor(Math.random() * _0x5a4765.length)];
              _0x3302e8 = _0x56d246.replace(/{group}/g, _0x4c1a54).replace(/@\{num\}/g, _0x3ddfc5);
            }
            try {
              const _0x45536b = {
                url: _0x162bb9
              };
              await client.sendMessage(_0x2b0784.id, {
                image: _0x45536b,
                caption: _0x3302e8,
                mentions: _0x580056,
                presentationOnly: true,
                contextInfo: {
                  ...getGlobalContextInfo(),
                  mentionedJid: _0x580056
                }
              });
              console.log(`[GroupEvents] Remove sent for ${_0x3ddfc5}${_0x44a895 ? ` (kicked by ${_0x351726})` : " (left)"}`);
            } catch (_0x509a28) {
              console.log(`[GroupEvents] Remove failed: ${_0x509a28.message}`);
            }
          }
        }
        if (_0x221cf5.showPromotions) {
          for (const _0x37c153 of _0x2b0784.participants) {
            const _0x13819a = await _0x3d9443(_0x37c153);
            const _0x2716f0 = await _0x8ad2b6(_0x37c153);
            const _0x5081cf = _0x2716f0 ? `@${_0x2716f0}` : `@${_0x37c153.split("@")[0]}`;
            const _0x2b418c = _0x13819a || _0x37c153;
            const _0x33be59 = _0x5b09b5 ? [_0x2b418c, _0x5b09b5] : [_0x2b418c];
            if (_0x2b0784.action === "promote") {
              const _0x25f4d7 = [`🎉 ${_0x5081cf} has been promoted to admin by ${_0x351726}! Congrats! 🏆`, `👑 ${_0x351726} made ${_0x5081cf} an admin! Power up! ⚡`, `🌟 Big news! ${_0x5081cf} is now an admin! Thanks ${_0x351726}! 🙌`];
              const _0x7a0a21 = _0x25f4d7[Math.floor(Math.random() * _0x25f4d7.length)];
              try {
                await client.sendMessage(_0x2b0784.id, {
                  text: _0x7a0a21,
                  mentions: _0x33be59,
                  contextInfo: {
                    ...getGlobalContextInfo(),
                    mentionedJid: _0x33be59
                  }
                });
                console.log(`[GroupEvents] Promotion: ${_0x5081cf} by ${_0x351726}`);
              } catch (_0x4e4045) {
                console.log(`[GroupEvents] Promotion failed: ${_0x4e4045.message}`);
              }
            } else if (_0x2b0784.action === "demote") {
              const _0x41da18 = [`⚠️ ${_0x5081cf} has been demoted from admin by ${_0x351726}.`, `📉 ${_0x351726} removed admin rights from ${_0x5081cf}.`, `🔻 ${_0x5081cf} is no longer an admin. Changed by ${_0x351726}.`];
              const _0x43791b = _0x41da18[Math.floor(Math.random() * _0x41da18.length)];
              try {
                await client.sendMessage(_0x2b0784.id, {
                  text: _0x43791b,
                  mentions: _0x33be59,
                  contextInfo: {
                    ...getGlobalContextInfo(),
                    mentionedJid: _0x33be59
                  }
                });
                console.log(`[GroupEvents] Demotion: ${_0x5081cf} by ${_0x351726}`);
              } catch (_0x2ed7a5) {
                console.log(`[GroupEvents] Demotion failed: ${_0x2ed7a5.message}`);
              }
            }
          }
        }
      } catch (_0x453331) {
        console.error("Group event error:", _0x453331);
      }
    });
    const _0x531288 = () => {
      if (store) {
        store.destroy();
      }
    };
    process.on("SIGINT", _0x531288);
    process.on("SIGTERM", _0x531288);
  } catch (_0x1bec38) {
    BwmLogger.error("Socket initialization error:", _0x1bec38);
    setTimeout(() => reconnectWithRetry(), RECONNECT_DELAY);
  }
}
async function reconnectWithRetry() {
  if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
    BwmLogger.error("Max reconnection attempts reached. Exiting...");
    process.exit(1);
  }
  reconnectAttempts++;
  const _0x218ca4 = Math.min(RECONNECT_DELAY * Math.pow(2, reconnectAttempts - 1), 300000);
  BwmLogger.warning(`Reconnection attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS} in ${_0x218ca4}ms...`);
  setTimeout(async () => {
    try {
      await startBwmxmd();
    } catch (_0x355961) {
      BwmLogger.error("Reconnection failed:", _0x355961);
      reconnectWithRetry();
    }
  }, _0x218ca4);
}
setTimeout(() => {
  startBwmxmd().catch(_0x8c092c => {
    BwmLogger.error("Initialization error:", _0x8c092c);
    reconnectWithRetry();
  });
}, 5000);