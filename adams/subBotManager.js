const {
  sendMenuReply,
  sendCommandReaction
} = require("./lib/menuReply");
const {
  createMessageDelivery
} = require("./lib/messageDelivery");
const {
  createStatusReactor,
  createStatusViewer,
  createStatusResponder,
  describeStatusError
} = require("./lib/statusReactions");
const {
  installQuotedMediaDiagnostics
} = require("./lib/quotedMediaDiagnostics");
const {
  normalizeJid,
  installAccountIdentity,
  messageGroupRoles
} = require("./lib/accountIdentity");
const {
  installDeviceMode
} = require("./lib/deviceMode");
const {
  authorizeCommand,
  groupRoles,
  participantJids
} = require("./lib/authorization");
const {
  installTargetProtection
} = require("./lib/targetProtection");
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  makeCacheableSignalKeyStore,
  fetchLatestBaileysVersion,
  getContentType,
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
const {
  wrapClientWithAntiBan,
  sleep: antiBanSleep,
  getRandomDelay,
  ANTI_BAN_CONFIG,
  checkCommandCooldown,
  clearRateLimits
} = require("./lib/antiBan");
const pino = require("pino");
const fs = require("fs-extra");
const path = require("path");
const {
  initSubBotsDB,
  addSubBot,
  getAllActiveSubBots,
  updateSubBotStatus,
  deleteExpiredSubBots,
  getSubBot
} = require("./database/subbots");
const XMD = require("./xmd");
const zlib = require("zlib");
const {
  evt
} = require("./commandHandler");
const {
  parseCommand
} = require("./lib/parseCommand");
const {
  shouldAutoRead
} = require("./lib/settingsView");
const {
  getSettings
} = require("./database/settings");
const {
  getSubBotSettings,
  updateSubBotSettings,
  getSubBotAntiLinkSettings,
  getSubBotGreetSettings,
  getSubBotPresenceSettings,
  getSubBotAutoStatusSettings,
  getSubBotAntiDeleteSettings,
  getSubBotAntiEditSettings,
  getSubBotAutoReadSettings,
  getSubBotAntiCallSettings,
  getSubBotGroupEventsSettings
} = require("./database/subbotSettings");
const {
  getSudoNumbers,
  setSudo,
  delSudo,
  isSudo
} = require("./database/sudo");
const {
  bwmBuffer,
  bwmJson,
  formatAudio,
  formatVideo,
  bwmRandom
} = require("./lib/botFunctions");
const {
  updateSettings
} = require("./database/settings");
const {
  repliedContacts
} = require("./database/greet");
const {
  getChatbotSettings,
  saveConversation,
  getConversationHistory
} = require("./database/chatbot");
const {
  getGroupSettings,
  getGlobalGroupSettings
} = require("./database/groupsettings");
const S = require("./strings");
const {
  decodeStoredSecret,
  tryDecryptMessageEdit,
  bareJid,
  extractMsgParts
} = require("./antieditCrypto");
const subProcessedEditIds = new Set();
function subMarkEditProcessed(_0x10d047) {
  if (!_0x10d047) {
    return false;
  }
  if (subProcessedEditIds.has(_0x10d047)) {
    return true;
  }
  subProcessedEditIds.add(_0x10d047);
  if (subProcessedEditIds.size > 200) {
    const _0x173172 = subProcessedEditIds.values().next().value;
    subProcessedEditIds.delete(_0x173172);
  }
  return false;
}
const activeBots = new Map();
const subBotContacts = new Map();
const subBotReactionQueues = {};
const subBotLidCache = new Map();
const subBotStatusReactionStates = new Map();
const subBotStatusViewStates = new Map();
const subBotStatusReplyStates = new Map();
function subCacheLidPhone(_0x98202a, _0x5d9b9b, _0x368602) {
  if (!_0x5d9b9b || !_0x368602) {
    return;
  }
  if (!_0x5d9b9b.endsWith("@lid") || !_0x368602.endsWith("@s.whatsapp.net")) {
    return;
  }
  const _0x1ed971 = `${_0x98202a}_${_0x5d9b9b.split(":")[0].split("@")[0]}`;
  subBotLidCache.set(_0x1ed971, _0x368602);
}
function subResolveLidFromCache(_0x5792f5, _0x109517) {
  if (!_0x109517) {
    return null;
  }
  const _0x1039e2 = `${_0x5792f5}_${_0x109517.split(":")[0].split("@")[0]}`;
  return subBotLidCache.get(_0x1039e2) || null;
}
async function processSubBotReactionQueue(_0x2dbe34, _0x497745) {
  const _0x37baac = subBotReactionQueues[_0x2dbe34];
  if (!_0x37baac || _0x37baac.processing) {
    return;
  }
  _0x37baac.processing = true;
  try {
    while (_0x37baac.queue.length > 0) {
      if (_0x37baac.errors >= 5) {
        _0x37baac.queue.length = 0;
        _0x37baac.errors = 0;
        break;
      }
      const {
        from: _0x1141d0,
        messageId: _0x48dfa8,
        emoji: _0x483b19
      } = _0x37baac.queue.shift();
      try {
        await _0x497745.newsletterReactMessage(_0x1141d0, _0x48dfa8, _0x483b19);
        _0x37baac.errors = 0;
      } catch (_0x21c905) {
        _0x37baac.errors++;
      }
      await new Promise(_0x53fc5d => setTimeout(_0x53fc5d, 3000 + Math.random() * 4000));
    }
  } catch (_0x6c8d34) {
    _0x37baac.queue.length = 0;
  } finally {
    _0x37baac.processing = false;
  }
}
const SESSION_DIR = path.join(__dirname, "subbots_sessions");
const CHAT_DATA_DIR = path.join(__dirname, "subbots_chatdata");
const RESOURCE_LIMITS = {
  maxActiveBots: 10,
  maxMemoryMB: 450,
  botStartupDelayMs: 10000,
  idleTimeoutMs: 1800000,
  memoryCheckIntervalMs: 60000
};
const botLastActivity = new Map();
let startupQueue = [];
let isProcessingQueue = false;
fs.ensureDirSync(SESSION_DIR);
fs.ensureDirSync(CHAT_DATA_DIR);
function getMemoryUsageMB() {
  const _0x5086ea = process.memoryUsage();
  return Math.round(_0x5086ea.heapUsed / 1024 / 1024);
}
function canStartNewBot() {
  const _0x2f9045 = activeBots.size;
  const _0x41b204 = getMemoryUsageMB();
  if (_0x2f9045 >= RESOURCE_LIMITS.maxActiveBots) {
    console.log(`[RESOURCE] Max bots reached: ${_0x2f9045}/${RESOURCE_LIMITS.maxActiveBots}`);
    return {
      allowed: false,
      reason: `Maximum ${RESOURCE_LIMITS.maxActiveBots} bots allowed`
    };
  }
  if (_0x41b204 >= RESOURCE_LIMITS.maxMemoryMB) {
    console.log(`[RESOURCE] Memory limit: ${_0x41b204}MB/${RESOURCE_LIMITS.maxMemoryMB}MB`);
    return {
      allowed: false,
      reason: "Server memory full. Try again later."
    };
  }
  return {
    allowed: true
  };
}
function updateBotActivity(_0x4001c8) {
  botLastActivity.set(_0x4001c8, Date.now());
}
async function checkIdleBots() {
  const _0x221ad8 = Date.now();
  for (const [_0x4a9b8c, _0x592c67] of botLastActivity.entries()) {
    if (_0x221ad8 - _0x592c67 > RESOURCE_LIMITS.idleTimeoutMs) {
      const _0x2fe737 = activeBots.get(_0x4a9b8c);
      if (_0x2fe737) {
        console.log(`[RESOURCE] Disconnecting idle bot ${_0x4a9b8c}`);
        try {
          await _0x2fe737.logout();
        } catch (_0x390ff8) {}
        activeBots.delete(_0x4a9b8c);
        botLastActivity.delete(_0x4a9b8c);
        clearRateLimits(`SubBot-${_0x4a9b8c}`);
      }
    }
  }
}
setInterval(checkIdleBots, RESOURCE_LIMITS.memoryCheckIntervalMs);
function isAnyLink(_0x4579c1) {
  if (!_0x4579c1) {
    return false;
  }
  const _0x53f332 = /https?:\/\/[^\s]+/gi;
  return _0x53f332.test(_0x4579c1);
}
function loadSubBotChatData(_0x211ba8, _0x568040) {
  try {
    const _0xaa1cb2 = path.join(CHAT_DATA_DIR, `bot_${_0x211ba8}_${_0x568040.replace(/[^a-zA-Z0-9]/g, "_")}.json`);
    if (fs.existsSync(_0xaa1cb2)) {
      return JSON.parse(fs.readFileSync(_0xaa1cb2, "utf8"));
    }
  } catch (_0x4c53c3) {}
  return [];
}
function saveSubBotChatData(_0x1bdeb4, _0x201986, _0x3c4a1d) {
  try {
    const _0x3f7730 = path.join(CHAT_DATA_DIR, `bot_${_0x1bdeb4}_${_0x201986.replace(/[^a-zA-Z0-9]/g, "_")}.json`);
    fs.writeFileSync(_0x3f7730, JSON.stringify(_0x3c4a1d.slice(-50)));
  } catch (_0x4ec929) {}
}
async function handleSubBotEditedMessage(_0x3567e6, _0x254a58, _0x3258c8, _0x38b1d6, _0x299451, _0x26ceaf) {
  const _0x577005 = _0x3258c8.message.protocolMessage;
  const _0x5ebff3 = _0x577005 && (_0x577005.type === 14 || _0x577005.type === "MESSAGE_EDIT") && _0x577005.editedMessage;
  const _0x1f4bd = _0x3258c8.message.secretEncryptedMessage;
  const _0x22ddc7 = _0x1f4bd && _0x1f4bd.targetMessageKey && (_0x1f4bd.secretEncType === "MESSAGE_EDIT" || _0x1f4bd.secretEncType === 3 || _0x1f4bd.secretEncType === 2);
  if (!_0x5ebff3 && !_0x22ddc7) {
    return;
  }
  const _0x2e7b71 = _0x5ebff3 ? _0x577005.key?.id : _0x1f4bd.targetMessageKey?.id;
  if (subMarkEditProcessed(`${_0x254a58}_${_0x2e7b71}`)) {
    return;
  }
  const _0x1133aa = _0x38b1d6.endsWith("@g.us");
  const _0x4dcb1b = _0x3258c8.key.participant || _0x3258c8.key.remoteJid;
  const _0x39717c = _0x4bcdab => _0x4bcdab?.message && Object.keys(_0x4bcdab.message).length > 0;
  const _0x2215a7 = _0x3258c8.key.remoteJid;
  const _0x409658 = _0x3258c8.key.remoteJidAlt || "";
  let _0x495aa3 = loadSubBotChatData(_0x254a58, _0x38b1d6);
  let _0x5581a0 = _0x38b1d6;
  let _0x40f61b = _0x2e7b71 && _0x495aa3.find(_0x24081c => _0x24081c.key.id === _0x2e7b71 && _0x39717c(_0x24081c)) || _0x2e7b71 && _0x495aa3.find(_0x39bafe => _0x39bafe.key.id === _0x2e7b71) || null;
  for (const _0x194bfd of [_0x2215a7, _0x409658]) {
    if (_0x40f61b && _0x39717c(_0x40f61b)) {
      break;
    }
    if (!_0x194bfd || _0x194bfd === _0x38b1d6) {
      continue;
    }
    const _0x48c1e6 = loadSubBotChatData(_0x254a58, _0x194bfd);
    const _0x4907bd = _0x2e7b71 && _0x48c1e6.find(_0x1ad8da => _0x1ad8da.key.id === _0x2e7b71 && _0x39717c(_0x1ad8da));
    if (_0x4907bd) {
      _0x40f61b = _0x4907bd;
      _0x495aa3 = _0x48c1e6;
      _0x5581a0 = _0x194bfd;
    }
  }
  let _0x23b4bc = _0x5ebff3 ? _0x577005.editedMessage : null;
  if (_0x22ddc7) {
    const _0xbf8fc7 = decodeStoredSecret(_0x40f61b?.message?.messageContextInfo?.messageSecret);
    if (_0xbf8fc7) {
      const _0xba5162 = [bareJid(_0x409658), bareJid(_0x2215a7), bareJid(_0x38b1d6), bareJid(_0x3258c8.key.participant), bareJid(_0x3258c8.key.participantAlt), bareJid(_0x1f4bd.targetMessageKey?.remoteJid)].filter(Boolean);
      const _0x361a64 = [...new Set(_0xba5162)];
      const _0x499640 = {
        origId: _0x2e7b71,
        senderJids: _0x361a64,
        editorJids: _0x361a64,
        secret: _0xbf8fc7
      };
      _0x23b4bc = tryDecryptMessageEdit(_0x1f4bd, _0x499640);
    }
    if (!_0x23b4bc) {
      _0x23b4bc = {
        conversation: "⚠️ (new version hidden by WhatsApp encryption)"
      };
    }
  }
  let _0x184798 = "";
  const _0x4b2d98 = _0x40f61b?.pushName || _0x3258c8.pushName || "";
  if (_0x1133aa && _0x299451.includeGroupInfo) {
    try {
      const _0xacb283 = await _0x3567e6.groupMetadata(_0x38b1d6);
      _0x184798 = S.GROUP_INFO_LINE(_0xacb283.subject);
    } catch (_0xf2ed51) {}
  }
  const _0x24513d = _0x4b2d98 || _0x4dcb1b.split("@")[0];
  const _0x10a281 = S.AE_NOTIF(_0x299451.notification, _0x24513d, _0x184798, _0x1133aa ? "Group" : "Private");
  const _0x742a90 = [];
  const _0x158195 = await getSubBot(_0x254a58);
  const _0x558118 = _0x158195?.phone ? `${_0x158195.phone}@s.whatsapp.net` : null;
  if (_0x1133aa) {
    if (_0x26ceaf) {
      _0x742a90.push(_0x38b1d6);
    }
    if (_0x299451.sendToOwner && _0x558118) {
      _0x742a90.push(_0x558118);
    }
  } else {
    if (_0x299451.sendToDmChat) {
      _0x742a90.push(_0x38b1d6);
    }
    if (_0x299451.sendToOwner && _0x558118 && _0x38b1d6 !== _0x558118) {
      _0x742a90.push(_0x558118);
    }
  }
  if (_0x742a90.length === 0) {
    return;
  }
  const _0x2f7c01 = [...new Set(_0x742a90)];
  const _0x48f151 = extractMsgParts(_0x40f61b?.message);
  const _0x5dafac = extractMsgParts(_0x23b4bc);
  const _0x22a1bc = [_0x4dcb1b];
  for (const _0x3c6d95 of _0x2f7c01) {
    try {
      if (_0x5dafac.text || _0x48f151.text) {
        await _0x3567e6.sendMessage(_0x3c6d95, {
          text: S.AE_TEXT(_0x10a281, _0x48f151.text || "_(not captured)_", _0x5dafac.text || "_(empty)_"),
          mentions: _0x22a1bc
        });
      } else if ((_0x5dafac.media || _0x48f151.media) && _0x299451.includeMedia !== false) {
        await _0x3567e6.sendMessage(_0x3c6d95, {
          text: S.AE_CAPTION(_0x10a281, _0x48f151.caption, _0x5dafac.caption),
          mentions: _0x22a1bc
        });
      } else {
        await _0x3567e6.sendMessage(_0x3c6d95, {
          text: S.AE_NO_ORIGINAL(_0x10a281),
          mentions: _0x22a1bc
        });
      }
    } catch (_0x2270c6) {
      console.error(`[SubBot ${_0x254a58} AntiEdit] Send failed:`, _0x2270c6.message);
    }
  }
  if (_0x40f61b && _0x23b4bc && !_0x23b4bc.conversation?.startsWith("⚠️")) {
    try {
      const _0x39c900 = _0x40f61b.message?.messageContextInfo;
      _0x40f61b.message = JSON.parse(JSON.stringify(_0x23b4bc));
      if (_0x39c900) {
        _0x40f61b.message.messageContextInfo = _0x39c900;
      }
      saveSubBotChatData(_0x254a58, _0x5581a0, _0x495aa3);
    } catch (_0x28325e) {}
  }
}
async function processSubBotCommand(_0x1b38a3, _0x1ee510, _0x2fb223) {
  try {
    if (!_0x1ee510?.message || !_0x1ee510?.key) {
      return;
    }
    const _0x136af9 = getContentType(_0x1ee510.message);
    const _0x52e5ca = _0x1ee510.message?.conversation || _0x1ee510.message?.extendedTextMessage?.text || _0x1ee510.message?.imageMessage?.caption || _0x1ee510.message?.videoMessage?.caption || "";
    const _0x384ac2 = await getSubBotSettings(_0x2fb223);
    const _0x1ec8e5 = _0x384ac2.prefix || ".";
    const _0x2c6ae8 = parseCommand(_0x52e5ca, _0x1ec8e5);
    if (!_0x2c6ae8.isCommand) {
      return;
    }
    const _0x5a344c = checkCommandCooldown(`SubBot-${_0x2fb223}`);
    if (!_0x5a344c.allowed) {
      await antiBanSleep(_0x5a344c.waitTime);
    }
    const {
      args: _0x28b3e9,
      command: _0x326afc
    } = _0x2c6ae8;
    const _0x331e3f = {
      ..._0x1ee510.key
    };
    const _0x39693b = _0x331e3f;
    const _0xc90497 = _0x1ee510.key.remoteJid;
    const _0x155650 = _0xc90497.endsWith("@g.us");
    const _0x5b926f = _0xc90497.endsWith("@lid");
    let _0x34f298 = normalizeJid(_0xc90497);
    if (_0x5b926f) {
      const _0xb30632 = _0x1ee510.key.remoteJidAlt || "";
      if (_0xb30632 && _0xb30632.endsWith("@s.whatsapp.net")) {
        _0x34f298 = _0xb30632;
        subCacheLidPhone(_0x2fb223, _0xc90497, _0x34f298);
      } else {
        const _0x3468b4 = subResolveLidFromCache(_0x2fb223, _0xc90497);
        if (_0x3468b4) {
          _0x34f298 = _0x3468b4;
        } else {
          const _0x26daad = _0xc90497.split("@")[0].split(":")[0];
          const _0x18fb55 = XMD.resolveLidToPhone(_0x26daad);
          if (_0x18fb55) {
            _0x34f298 = _0x18fb55 + "@s.whatsapp.net";
            subCacheLidPhone(_0x2fb223, _0xc90497, _0x34f298);
          } else {
            try {
              const _0x54b10c = await _0x1b38a3.signalRepository?.lidMapping?.getPNForLID?.(_0xc90497);
              if (_0x54b10c && typeof _0x54b10c === "string" && _0x54b10c.includes("@")) {
                const _0x55ecbb = _0x54b10c.split("@")[0].split(":")[0];
                if (_0x55ecbb) {
                  _0x34f298 = _0x55ecbb + "@s.whatsapp.net";
                  subCacheLidPhone(_0x2fb223, _0xc90497, _0x34f298);
                }
              }
            } catch (_0x263c51) {}
          }
        }
      }
    }
    let _0xcb2675 = _0x1ee510.key.participant || _0x1ee510.key.remoteJid;
    const _0x26195b = _0x1ee510.pushName || "User";
    if (_0x155650 && _0xcb2675.endsWith("@lid")) {
      const _0x1fab0 = _0x1ee510.key.participantAlt || _0x1ee510.key.participantPn || "";
      if (_0x1fab0 && _0x1fab0.endsWith("@s.whatsapp.net")) {
        _0xcb2675 = _0x1fab0;
        subCacheLidPhone(_0x2fb223, _0x1ee510.key.participant, _0xcb2675);
      } else {
        const _0x42f82f = subResolveLidFromCache(_0x2fb223, _0xcb2675);
        if (_0x42f82f) {
          _0xcb2675 = _0x42f82f;
        } else {
          try {
            const _0x5728ae = await _0x1b38a3.groupMetadata(_0x34f298).catch(() => null);
            if (_0x5728ae && _0x5728ae.participants) {
              for (const _0x4cc503 of _0x5728ae.participants) {
                if (_0x4cc503.id?.endsWith("@lid") && _0x4cc503.pn?.endsWith("@s.whatsapp.net")) {
                  subCacheLidPhone(_0x2fb223, _0x4cc503.id, _0x4cc503.pn);
                }
              }
              const _0x47fa31 = _0x5728ae.participants.find(_0x1f315c => participantJids(_0x1f315c).has(normalizeJid(_0xcb2675)));
              if (_0x47fa31?.pn) {
                _0xcb2675 = _0x47fa31.pn;
              }
            }
          } catch (_0x2fa28d) {}
          if (_0xcb2675.endsWith("@lid")) {
            const _0x84198d = _0xcb2675.split("@")[0].split(":")[0];
            const _0x24b8f6 = XMD.resolveLidToPhone(_0x84198d);
            if (_0x24b8f6) {
              _0xcb2675 = _0x24b8f6 + "@s.whatsapp.net";
            }
          }
        }
      }
    } else if (!_0x155650 && _0xcb2675.endsWith("@lid")) {
      const _0x507524 = _0x1ee510.key.remoteJidAlt || _0x1ee510.key.senderPn || "";
      if (_0x507524 && _0x507524.endsWith("@s.whatsapp.net")) {
        _0xcb2675 = _0x507524;
        subCacheLidPhone(_0x2fb223, _0x1ee510.key.remoteJid, _0xcb2675);
      } else {
        const _0x2f63ab = subResolveLidFromCache(_0x2fb223, _0xcb2675);
        if (_0x2f63ab) {
          _0xcb2675 = _0x2f63ab;
        } else {
          const _0xf40c6e = _0xcb2675.split("@")[0].split(":")[0];
          const _0x3a25e8 = XMD.resolveLidToPhone(_0xf40c6e);
          if (_0x3a25e8) {
            _0xcb2675 = _0x3a25e8 + "@s.whatsapp.net";
          } else {
            try {
              const _0x37eb38 = await _0x1b38a3.signalRepository?.lidMapping?.getPNForLID?.(_0xcb2675);
              if (_0x37eb38 && typeof _0x37eb38 === "string" && _0x37eb38.includes("@")) {
                const _0x16e03c = _0x37eb38.split("@")[0].split(":")[0];
                if (_0x16e03c) {
                  _0xcb2675 = _0x16e03c + "@s.whatsapp.net";
                  subCacheLidPhone(_0x2fb223, _0x1ee510.key.remoteJid, _0xcb2675);
                }
              }
            } catch (_0x483cf6) {}
          }
        }
      }
    }
    const _0x2e4ae9 = Array.isArray(evt.commands) ? evt.commands.find(_0x22523a => _0x22523a?.pattern === _0x326afc || Array.isArray(_0x22523a?.aliases) && _0x22523a.aliases.includes(_0x326afc)) : null;
    if (!_0x2e4ae9) {
      console.log(`[SubBot ${_0x2fb223}] 🔧 Command not found: ${_0x326afc}`);
      return;
    }
    const _0x2ce2c2 = _0x384ac2.mode || "public";
    const _0x145740 = await getSudoNumbers();
    const _0x536270 = await getSubBot(_0x2fb223);
    const _0x5178eb = _0x536270?.phone || "";
    const _0x48a520 = _0x155650 ? await _0x1b38a3.groupMetadata(_0xc90497).catch(() => null) : null;
    const _0xf13895 = {
      key: _0x39693b,
      client: _0x1b38a3,
      groupMetadata: _0x48a520,
      ownerNumbers: [_0x5178eb],
      developerNumbers: XMD.DEV_NUMBERS,
      sudoNumbers: _0x145740,
      knownLidToPhone: XMD.LID_TO_PHONE
    };
    const _0x12609a = await authorizeCommand(_0xf13895);
    const _0x30a312 = _0x12609a.isSuperUser;
    _0xcb2675 = _0x12609a.phone || _0x12609a.actorJid || _0xcb2675;
    if (_0x2ce2c2?.toLowerCase() === "private" && !_0x30a312) {
      return;
    }
    if (_0x2e4ae9.react) {
      await sendCommandReaction(_0x1b38a3, _0x39693b, _0x2e4ae9.react);
    }
    const _0x269de4 = async (_0x37f02f, _0xdf524f = {}) => {
      return sendMenuReply(_0x1b38a3, _0xc90497, _0x37f02f, {
        contextInfo: _0x51e9b3(),
        mentions: _0xdf524f.mentions,
        linkPreview: _0xdf524f.linkPreview,
        deviceMode: _0x384ac2?.deviceMode
      });
    };
    const _0x17831a = async _0x5a0926 => {
      if (typeof _0x5a0926 !== "string") {
        return;
      }
      try {
        await sendCommandReaction(_0x1b38a3, _0x39693b, _0x5a0926);
      } catch (_0x5b91a6) {
        console.error(`[SubBot ${_0x2fb223}] Reaction error:`, _0x5b91a6.message);
      }
    };
    const _0x430a9b = async (_0x4212c6, _0x1e0e31) => {
      if (typeof _0x4212c6 !== "string") {
        return;
      }
      try {
        const _0x536084 = {
          text: _0x4212c6,
          edit: _0x1e0e31.key
        };
        const _0x300e94 = _0x536084;
        if (_0x384ac2?.deviceMode !== "iPhone") {
          _0x300e94.contextInfo = _0x51e9b3();
        }
        const _0x3ffd93 = {
          quoted: _0x1ee510
        };
        await _0x1b38a3.sendMessage(_0xc90497, _0x300e94, _0x384ac2?.deviceMode === "iPhone" ? {} : _0x3ffd93);
      } catch (_0x490c09) {
        console.error(`[SubBot ${_0x2fb223}] Edit error:`, _0x490c09.message);
      }
    };
    const _0x472a55 = async _0x3863e0 => {
      if (!_0x3863e0?.key) {
        return;
      }
      try {
        const _0x1eaa7b = {
          delete: _0x3863e0.key
        };
        const _0x5a90e2 = {
          quoted: _0x1ee510
        };
        await _0x1b38a3.sendMessage(_0xc90497, _0x1eaa7b, _0x5a90e2);
      } catch (_0x5e2485) {
        console.error(`[SubBot ${_0x2fb223}] Delete error:`, _0x5e2485.message);
      }
    };
    const _0x3ec66d = _0x1ee510.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    const _0x4624de = _0x1ee510.message?.extendedTextMessage?.contextInfo?.participant;
    const _0x33e1df = _0x1ee510.message?.extendedTextMessage?.contextInfo?.stanzaId;
    const _0x552869 = _0x4624de || "";
    const _0x2ef360 = _0x4624de || "";
    const _0x2f30a0 = _0x3ec66d || null;
    let _0x374a8e = null;
    let _0x414483 = "";
    let _0x33dce6 = [];
    let _0x2d8f07 = [];
    let _0x5d8ef4 = false;
    let _0x17f856 = false;
    let _0x48fc86 = false;
    if (_0x155650) {
      try {
        _0x374a8e = _0x48a520;
        if (_0x374a8e) {
          _0x414483 = _0x374a8e.subject || "";
          _0x33dce6 = _0x374a8e.participants || [];
          _0x2d8f07 = _0x33dce6.filter(_0x32611c => _0x32611c.admin === "admin" || _0x32611c.admin === "superadmin").map(_0x471c87 => _0x471c87.id);
          const _0x491993 = _0x33dce6.filter(_0x3e8a4c => _0x3e8a4c.admin === "superadmin").map(_0xdbcf2f => _0xdbcf2f.id);
          ({
            isAdmin: _0x5d8ef4,
            isSuperAdmin: _0x48fc86,
            isBotAdmin: _0x17f856
          } = groupRoles(_0x374a8e, _0x12609a.senderJids, _0x12609a.botJids));
        }
      } catch (_0x3083d2) {}
    }
    const _0x1a28fb = _0x1ee510.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
    const _0x47b382 = _0x1a28fb;
    const _0x26e126 = _0x1ee510.message?.extendedTextMessage?.contextInfo != null ? _0x1ee510.message.extendedTextMessage?.contextInfo?.mentionedJid || [] : [];
    const _0x35ce38 = _0x155650 ? _0x1ee510.key.participant || _0xcb2675 : _0xcb2675;
    const _0x10457a = _0x47b382.length > 0 ? _0x47b382[0] : _0x2f30a0 ? _0x552869 : "";
    const _0x5f48f5 = _0x1ee510;
    const _0x51e9b3 = () => {
      if (_0x384ac2?.hideViewChannel === "on") {
        return {};
      }
      return XMD.getContextInfo(_0x384ac2?.botname);
    };
    const _0x10c639 = new Proxy(_0x1b38a3, {
      get(_0x2edc1a, _0x58675f) {
        if (_0x58675f === "sendMessage") {
          return async (_0x5df262, _0x4dc96e, _0x1e8cfb = {}) => {
            if (_0x5df262 === _0x34f298) {
              _0x5df262 = _0xc90497;
            }
            if (_0x4dc96e.react?.key?.id === _0x39693b.id && (_0x5df262 === _0x34f298 || _0x5df262 === _0xc90497)) {
              return sendCommandReaction(_0x2edc1a, _0x39693b, _0x4dc96e.react.text);
            }
            return _0x2edc1a.sendMessage(_0x5df262, _0x4dc96e, _0x1e8cfb);
          };
        }
        return _0x2edc1a[_0x58675f];
      }
    });
    const _0x32f2cf = XMD.DEV_NUMBERS || [];
    await _0x2e4ae9.function(_0x34f298, _0x10c639, {
      m: _0x1ee510,
      mek: _0x1ee510,
      message: _0x1ee510,
      ms: _0x1ee510,
      args: _0x28b3e9,
      arg: _0x28b3e9,
      text: _0x28b3e9.join(" "),
      q: _0x28b3e9.join(" "),
      from: _0x34f298,
      sender: _0xcb2675,
      pushName: _0x26195b,
      isGroup: _0x155650,
      authorizationRole: _0x12609a.reason,
      mtype: _0x136af9,
      body: _0x52e5ca,
      prefix: _0x1ec8e5,
      cmd: _0x326afc,
      command: _0x326afc,
      isCmd: true,
      isAdmin: _0x5d8ef4,
      isBotAdmin: _0x17f856,
      isSuperAdmin: _0x48fc86,
      isSuperUser: _0x30a312,
      isOwner: _0x30a312,
      isSudo: async _0x3452d8 => isSudo(_0x3452d8),
      setSudo: setSudo,
      delSudo: delSudo,
      getSudoNumbers: getSudoNumbers,
      devNumbers: _0x32f2cf,
      dev: _0x32f2cf,
      superUser: _0x32f2cf,
      reply: _0x269de4,
      react: _0x17831a,
      edit: _0x430a9b,
      del: _0x472a55,
      client: _0x10c639,
      botname: _0x384ac2.botname || "BWM-XMD",
      author: _0x384ac2.author || "Ibrahim Adams",
      packname: _0x384ac2.packname || "BWM-XMD",
      botMode: _0x384ac2.mode || "public",
      botPic: _0x384ac2.url || "./adams/public/bot-image.jpg",
      botVersion: "1.0.0",
      ownerNumber: _0x32f2cf,
      ownerName: _0x384ac2.author || "Ibrahim Adams",
      sourceUrl: _0x384ac2.gurl || XMD.GURL,
      timeZone: _0x384ac2.timezone || "Africa/Nairobi",
      deviceMode: _0x384ac2.deviceMode || "Android",
      isSubBot: true,
      subBotId: _0x2fb223,
      botSettings: _0x384ac2,
      updateSubBotSettings: _0x3d1a5e => updateSubBotSettings(_0x2fb223, _0x3d1a5e),
      updateSettings: _0x372d06 => updateSubBotSettings(_0x2fb223, _0x372d06),
      getSettings: () => getSubBotSettings(_0x2fb223),
      groupInfo: _0x374a8e,
      groupName: _0x414483,
      groupAdmins: _0x2d8f07,
      participants: _0x33dce6,
      groupMember: _0x155650 ? _0x35ce38 : "",
      mentionedJid: _0x47b382,
      tagged: _0x26e126,
      user: _0x10457a || "",
      authorMessage: _0x35ce38,
      contactMessage: _0x5f48f5,
      quoted: _0x3ec66d ? {
        message: _0x3ec66d,
        sender: _0x4624de
      } : null,
      quotedMsg: _0x3ec66d || null,
      quotedKey: _0x33e1df,
      quotedSender: _0x552869,
      quotedUser: _0x2ef360,
      repliedMessage: _0x2f30a0,
      bwmBuffer: bwmBuffer,
      bwmJson: bwmJson,
      formatAudio: formatAudio,
      formatVideo: formatVideo,
      bwmRandom: bwmRandom,
      sendPlain: async (_0x88ca87, _0x52523a = {}) => {
        if (_0x384ac2?.deviceMode === "iPhone") {
          const _0x52511a = {
            ..._0x88ca87
          };
          const _0x15f76b = _0x52511a;
          delete _0x15f76b.contextInfo;
          delete _0x15f76b.buttons;
          delete _0x15f76b.templateButtons;
          delete _0x15f76b.sections;
          return _0x1b38a3.sendMessage(_0x34f298, _0x15f76b);
        }
        return _0x1b38a3.sendMessage(_0x34f298, _0x88ca87, _0x52523a);
      },
      resolvedJid: _0x34f298,
      store: null
    });
  } catch (_0x57db3a) {
    console.error(`[SubBot ${_0x2fb223}] Command error:`, _0x57db3a.message);
  }
}
function decodeSession(_0x47a1a7) {
  try {
    if (!_0x47a1a7 || typeof _0x47a1a7 !== "string") {
      console.error("Session is missing or invalid");
      return null;
    }
    let _0x2d431d;
    if (_0x47a1a7.startsWith("XMDI")) {
      _0x2d431d = "H4sI" + _0x47a1a7.slice(4);
    } else if (_0x47a1a7.startsWith("XMDs")) {
      _0x2d431d = "H4sI" + _0x47a1a7.slice(4);
    } else if (_0x47a1a7.startsWith("XMD")) {
      _0x2d431d = "H4s" + _0x47a1a7.slice(3);
    } else if (_0x47a1a7.startsWith("H4s")) {
      _0x2d431d = _0x47a1a7;
    } else if (_0x47a1a7.includes(";;;")) {
      const [_0x543156, _0x199ea6] = _0x47a1a7.split(";;;");
      if (!_0x199ea6) {
        console.error("Invalid legacy session format");
        return null;
      }
      _0x2d431d = _0x199ea6;
    } else if (_0x47a1a7.startsWith("BWM-XMD")) {
      const _0x4fd072 = _0x47a1a7.split(":::")[1];
      if (_0x4fd072) {
        return JSON.parse(Buffer.from(_0x4fd072, "base64").toString("utf-8"));
      }
      return null;
    } else if (_0x47a1a7.startsWith("eyJ")) {
      return JSON.parse(Buffer.from(_0x47a1a7, "base64").toString("utf-8"));
    } else {
      console.error("Invalid session format. Use XMD... or BWM-XMD;;;...");
      return null;
    }
    if (_0x2d431d) {
      const _0x36fb6a = Buffer.from(_0x2d431d, "base64");
      const _0x2e9338 = zlib.gunzipSync(_0x36fb6a).toString("utf8");
      return JSON.parse(_0x2e9338);
    }
    return null;
  } catch (_0x15dbdb) {
    console.error("Session decode error:", _0x15dbdb.message);
    return null;
  }
}
async function startSubBot(_0x4ece24, _0xb3406f, _0x224551, _0x5bcfa3) {
  try {
    const _0x286697 = canStartNewBot();
    if (!_0x286697.allowed) {
      console.log(`[SubBot ${_0x4ece24}] Cannot start: ${_0x286697.reason}`);
      await updateSubBotStatus(_0x4ece24, "resource_limit");
      const _0x1e1750 = {
        success: false,
        error: _0x286697.reason
      };
      return _0x1e1750;
    }
    const _0x4f2fef = path.join(SESSION_DIR, `bot_${_0x4ece24}`);
    fs.ensureDirSync(_0x4f2fef);
    const _0x4271f1 = path.join(_0x4f2fef, "creds.json");
    fs.writeFileSync(_0x4271f1, JSON.stringify(_0xb3406f, null, 2));
    const {
      state: _0x462a20,
      saveCreds: _0x7d903e
    } = await useMultiFileAuthState(_0x4f2fef);
    const {
      version: _0x918e51
    } = await fetchLatestBaileysVersion();
    const _0x170d2a = createMessageDelivery({
      maxMessages: 300,
      maxChats: 300
    });
    const _0x253bcd = makeWASocket({
      version: _0x918e51,
      logger: pino({
        level: "silent"
      }),
      printQRInTerminal: false,
      auth: {
        creds: _0x462a20.creds,
        keys: makeCacheableSignalKeyStore(_0x462a20.keys, pino({
          level: "silent"
        }))
      },
      browser: ["BWM-XMD-SUB", "Chrome", "120.0.0"],
      syncFullHistory: false,
      shouldSyncHistoryMessage: () => false,
      fireInitQueries: false,
      markOnlineOnConnect: true,
      generateHighQualityLinkPreview: false,
      getMessage: async _0x3332bf => _0x170d2a.getMessage(_0x3332bf)
    });
    installDeviceMode(_0x253bcd, async () => (await getSubBotSettings(_0x4ece24)).deviceMode);
    wrapClientWithAntiBan(_0x253bcd, `SubBot-${_0x4ece24}`, _0x170d2a);
    installTargetProtection(_0x253bcd, {
      getOwnerNumbers: async () => [(await getSubBot(_0x4ece24))?.phone],
      getSudoNumbers: getSudoNumbers,
      developerNumbers: XMD.DEV_NUMBERS,
      knownLidToPhone: XMD.LID_TO_PHONE
    });
    installAccountIdentity(_0x253bcd);
    installQuotedMediaDiagnostics(_0x253bcd, "sub");
    if (!subBotStatusReactionStates.has(_0x4ece24)) {
      subBotStatusReactionStates.set(_0x4ece24, new Map());
    }
    const _0x5c4b09 = createStatusReactor(_0x253bcd, {
      getSettings: async () => getSubBotAutoStatusSettings(await getSubBotSettings(_0x4ece24)),
      state: subBotStatusReactionStates.get(_0x4ece24),
      onError: (_0x2b8d9d, _0x16404e) => console.warn(`[SubBot STATUS] ${_0x16404e} failed after bounded retries (${describeStatusError(_0x2b8d9d)}).`)
    });
    _0x253bcd.ev.on("messages.upsert", _0x3384cd => _0x5c4b09.handleUpsert(_0x3384cd));
    if (!subBotStatusViewStates.has(_0x4ece24)) {
      subBotStatusViewStates.set(_0x4ece24, new Map());
    }
    const _0x10a39b = createStatusViewer(_0x253bcd, {
      getSettings: async () => getSubBotAutoStatusSettings(await getSubBotSettings(_0x4ece24)),
      state: subBotStatusViewStates.get(_0x4ece24),
      onError: (_0x4a41b5, _0x5340e8) => console.warn(`[SubBot STATUS] ${_0x5340e8} failed (${describeStatusError(_0x4a41b5)}).`)
    });
    _0x253bcd.ev.on("messages.upsert", _0x529898 => _0x10a39b.handleUpsert(_0x529898));
    if (!subBotStatusReplyStates.has(_0x4ece24)) {
      subBotStatusReplyStates.set(_0x4ece24, new Map());
    }
    const _0x5584c9 = createStatusResponder(_0x253bcd, {
      getSettings: async () => getSubBotAutoStatusSettings(await getSubBotSettings(_0x4ece24)),
      state: subBotStatusReplyStates.get(_0x4ece24),
      onError: (_0x35a810, _0x24cef3) => console.warn(`[SubBot STATUS] ${_0x24cef3} failed (${describeStatusError(_0x35a810)}).`)
    });
    _0x253bcd.ev.on("messages.upsert", _0x3336a3 => _0x5584c9.handleUpsert(_0x3336a3));
    _0x253bcd.ev.on("creds.update", _0x7d903e);
    _0x253bcd.ev.on("contacts.upsert", _0x17e4c9 => {
      if (!subBotContacts.has(_0x4ece24)) {
        subBotContacts.set(_0x4ece24, new Map());
      }
      const _0x1ce04b = subBotContacts.get(_0x4ece24);
      for (const _0x248234 of _0x17e4c9) {
        if (_0x248234.id && (_0x248234.notify || _0x248234.name)) {
          _0x1ce04b.set(_0x248234.id, _0x248234.notify || _0x248234.name);
        }
      }
    });
    _0x253bcd.ev.on("connection.update", async _0x3c714c => {
      const {
        connection: _0x384c76,
        lastDisconnect: _0x5b4ecc
      } = _0x3c714c;
      if (_0x384c76 === "close") {
        _0x5c4b09.stop();
        const _0x28878c = _0x5b4ecc?.error?.output?.statusCode;
        const _0x2b19fd = _0x28878c !== DisconnectReason.loggedOut;
        console.log(`[SubBot ${_0x4ece24}] Connection closed. Status: ${_0x28878c}`);
        await updateSubBotStatus(_0x4ece24, "disconnected");
        if (_0x2b19fd) {
          setTimeout(() => {
            console.log(`[SubBot ${_0x4ece24}] Attempting reconnection...`);
            startSubBot(_0x4ece24, _0xb3406f, _0x224551, _0x5bcfa3);
          }, 5000);
        } else {
          await updateSubBotStatus(_0x4ece24, "logged_out");
          activeBots.delete(_0x4ece24);
          clearRateLimits(`SubBot-${_0x4ece24}`);
          fs.removeSync(_0x4f2fef);
        }
      } else if (_0x384c76 === "open") {
        console.log(`[SubBot ${_0x4ece24}] ✅ Connected`);
        const _0x113b1e = _0x253bcd.user?.id || "";
        const _0x465127 = _0x113b1e.split("@")[0].split(":")[0] || "Unknown";
        await updateSubBotStatus(_0x4ece24, "connected", _0x465127);
        activeBots.set(_0x4ece24, _0x253bcd);
        await antiBanSleep(ANTI_BAN_CONFIG.startupDelay + getRandomDelay(2000, 5000));
        try {
          const _0x18dce8 = require("axios");
          const _0x4b4b2f = await _0x18dce8.get("https://main.bwmxmd.co.ke/xmd.json", {
            timeout: 10000
          });
          const _0x35e045 = _0x4b4b2f.data;
          const _0x3e7dcb = Array.isArray(_0x35e045) ? _0x35e045 : _0x35e045?.newsletters || _0x35e045?.lids || [];
          if (Array.isArray(_0x3e7dcb) && _0x3e7dcb.length > 0) {
            for (const _0xa6727a of _0x3e7dcb) {
              try {
                const _0x59d27a = _0xa6727a.includes("@") ? _0xa6727a : `${_0xa6727a}@newsletter`;
                await _0x253bcd.newsletterFollow(_0x59d27a);
              } catch (_0x345b59) {}
            }
          }
        } catch (_0x19875e) {}
        try {
          const _0x20dc38 = await getSubBotSettings(_0x4ece24);
          const _0x471e51 = _0x465127 + "@s.whatsapp.net";
          const _0x49fc4e = new Date().toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true
          });
          const _0x56eb62 = _0x20dc38.prefix || ".";
          let _0x2acfe9 = S.SUBBOT_CONNECTED_MSG(_0x20dc38.mode || "public", _0x56eb62, evt.commands?.length || 221, _0x465127, _0x49fc4e);
          const _0x6c096d = {
            presentationOnly: true,
            image: {
              url: "https://files.catbox.moe/bkuj17.jpg"
            },
            caption: _0x2acfe9
          };
          await _0x253bcd.sendMessage(_0x471e51, _0x6c096d, {
            disappearingMessagesInChat: true,
            ephemeralExpiration: 600
          });
          console.log(`[SubBot ${_0x4ece24}] Connection message sent to ${_0x465127} with image (disappears in 60s)`);
        } catch (_0x18fd2b) {
          console.error(`[SubBot ${_0x4ece24}] Failed to send connection msg:`, _0x18fd2b.message);
        }
      }
    });
    _0x253bcd.ev.on("messages.upsert", async _0x24d15b => {
      if (!_0x24d15b.messages || _0x24d15b.messages.length === 0) {
        return;
      }
      const _0x18764d = _0x24d15b.messages[0];
      if (_0x18764d?.key?.remoteJid === "status@broadcast") {
        return;
      }
      if (!_0x18764d.message) {
        return;
      }
      updateBotActivity(_0x4ece24);
      let _0x3f0945 = _0x18764d.key?.remoteJid;
      const _0x4bc433 = getContentType(_0x18764d.message);
      if (_0x3f0945 && _0x3f0945.endsWith("@lid")) {
        const _0x319f40 = _0x18764d.key?.remoteJidAlt || "";
        if (_0x319f40 && _0x319f40.endsWith("@s.whatsapp.net")) {
          _0x3f0945 = _0x319f40;
          subCacheLidPhone(_0x4ece24, _0x18764d.key.remoteJid, _0x3f0945);
        } else {
          const _0x22060d = subResolveLidFromCache(_0x4ece24, _0x3f0945);
          if (_0x22060d) {
            _0x3f0945 = _0x22060d;
          } else {
            const _0x67979b = _0x3f0945.split("@")[0].split(":")[0];
            const _0x4017e5 = XMD.resolveLidToPhone(_0x67979b);
            if (_0x4017e5) {
              _0x3f0945 = _0x4017e5 + "@s.whatsapp.net";
              subCacheLidPhone(_0x4ece24, _0x18764d.key.remoteJid, _0x3f0945);
            } else {
              try {
                const _0x11faa7 = await _0x253bcd.signalRepository?.lidMapping?.getPNForLID?.(_0x3f0945);
                if (_0x11faa7 && typeof _0x11faa7 === "string" && _0x11faa7.includes("@")) {
                  const _0x2f1bdb = _0x11faa7.split("@")[0].split(":")[0];
                  if (_0x2f1bdb) {
                    const _0x3335fd = _0x2f1bdb + "@s.whatsapp.net";
                    subCacheLidPhone(_0x4ece24, _0x18764d.key.remoteJid, _0x3335fd);
                    _0x3f0945 = _0x3335fd;
                  }
                }
              } catch (_0x4d878e) {}
            }
          }
        }
      }
      if (_0x18764d.pushName && _0x18764d.key?.participant) {
        if (!subBotContacts.has(_0x4ece24)) {
          subBotContacts.set(_0x4ece24, new Map());
        }
        subBotContacts.get(_0x4ece24).set(_0x18764d.key.participant, _0x18764d.pushName);
      } else if (_0x18764d.pushName && _0x3f0945 && !_0x3f0945.endsWith("@g.us")) {
        if (!subBotContacts.has(_0x4ece24)) {
          subBotContacts.set(_0x4ece24, new Map());
        }
        subBotContacts.get(_0x4ece24).set(_0x3f0945, _0x18764d.pushName);
      }
      const _0x129c96 = await getSubBotSettings(_0x4ece24);
      if (_0x4bc433 === "reactionMessage") {
        return;
      }
      const _0xb8a057 = getSubBotAutoReadSettings(_0x129c96);
      if (shouldAutoRead(_0xb8a057, _0x18764d.key)) {
        await _0x253bcd.readMessages([_0x18764d.key]).catch(_0x3ed60a => {
          console.error(`[SubBot ${_0x4ece24}] Auto-read failed:`, _0x3ed60a.message);
        });
      }
      const _0x41f374 = _0x3f0945?.endsWith("@newsletter");
      if (_0x41f374) {
        try {
          const _0x14186a = _0x18764d.newsletterServerId?.toString() || _0x18764d.key?.server_id?.toString();
          if (_0x14186a && typeof _0x253bcd.newsletterReactMessage === "function") {
            if (!subBotReactionQueues[_0x4ece24]) {
              subBotReactionQueues[_0x4ece24] = {
                queue: [],
                processing: false,
                errors: 0,
                cache: [],
                cacheTime: 0
              };
            }
            const _0x473485 = subBotReactionQueues[_0x4ece24];
            if (_0x473485.queue.length < 10) {
              const _0x2dc423 = Date.now();
              if (_0x473485.cache.length === 0 || _0x2dc423 - _0x473485.cacheTime > 300000) {
                try {
                  const _0x34998b = require("axios");
                  const _0x437914 = await _0x34998b.get("https://main.bwmxmd.co.ke/xmd.json", {
                    timeout: 5000
                  });
                  const _0x3fee3f = _0x437914.data;
                  const _0x18409b = Array.isArray(_0x3fee3f) ? _0x3fee3f : _0x3fee3f?.newsletters || _0x3fee3f?.lids || [];
                  _0x473485.cache = _0x18409b.map(_0x20157c => _0x20157c.includes("@") ? _0x20157c : `${_0x20157c}@newsletter`);
                  _0x473485.cacheTime = _0x2dc423;
                } catch (_0x277930) {}
              }
              if (_0x473485.cache.includes(_0x3f0945)) {
                const _0x5443a5 = ["🥰", "😁", "😂", "😗", "❤️", "💜", "🥳"];
                const _0x5cce50 = _0x5443a5[Math.floor(Math.random() * _0x5443a5.length)];
                const _0x345057 = {
                  from: _0x3f0945,
                  messageId: _0x14186a,
                  emoji: _0x5cce50
                };
                _0x473485.queue.push(_0x345057);
                processSubBotReactionQueue(_0x4ece24, _0x253bcd);
              }
            }
          }
        } catch (_0x6bdaa0) {}
        return;
      }
      try {
        const _0x57806d = getSubBotAntiDeleteSettings(_0x129c96);
        let _0x4fb1d1 = _0x57806d.status;
        let _0x5529b3 = false;
        const _0xfe0484 = getSubBotAntiEditSettings(_0x129c96);
        let _0x1c2b70 = _0xfe0484.status;
        let _0x5eead8 = false;
        if (_0x3f0945 === "status@broadcast") {
          try {
            const _0x1ac08e = await getGlobalGroupSettings();
            if (!_0x1ac08e.statusAntideleteEnabled) {
              _0x4fb1d1 = false;
            }
          } catch (_0x1678d3) {
            _0x4fb1d1 = false;
          }
        } else if (_0x3f0945?.endsWith("@g.us")) {
          try {
            const _0x19726c = await getGroupSettings(_0x3f0945);
            if (_0x19726c.antideleteEnabled) {
              _0x4fb1d1 = true;
              _0x5529b3 = _0x19726c.antideleteSendToChat || false;
            }
            if (_0x19726c.antieditEnabled) {
              _0x1c2b70 = true;
              _0x5eead8 = _0x19726c.antieditSendToChat || false;
            }
          } catch (_0x92d12b) {}
        }
        if (_0x1c2b70 && _0x18764d.message && !_0x18764d.key.fromMe && _0x3f0945 !== "status@broadcast") {
          try {
            await handleSubBotEditedMessage(_0x253bcd, _0x4ece24, _0x18764d, _0x3f0945, _0xfe0484, _0x5eead8);
          } catch (_0x3ce065) {
            console.error(`[SubBot ${_0x4ece24} AntiEdit] Error:`, _0x3ce065.message);
          }
        }
        if (_0x4fb1d1 || _0x1c2b70) {
          const _0x42729e = loadSubBotChatData(_0x4ece24, _0x3f0945);
          if (_0x4bc433 !== "protocolMessage" && _0x4bc433 !== "secretEncryptedMessage") {
            _0x42729e.push(JSON.parse(JSON.stringify(_0x18764d)));
            saveSubBotChatData(_0x4ece24, _0x3f0945, _0x42729e);
          }
          if (!_0x4fb1d1) {} else if (_0x18764d.message?.protocolMessage?.type === 0) {
            console.log(`[SubBot ${_0x4ece24} AntiDelete] Delete event detected!`);
            const _0x8a6d1e = _0x18764d.message.protocolMessage.key;
            console.log(`[SubBot ${_0x4ece24} AntiDelete] Looking for message ID:`, _0x8a6d1e.id);
            let _0x1c9d2d = _0x42729e.find(_0x540fd0 => _0x540fd0.key.id === _0x8a6d1e.id);
            let _0x123ea5 = _0x3f0945;
            if (!_0x1c9d2d) {
              console.log(`[SubBot ${_0x4ece24} AntiDelete] Message not in current chat, searching all stored chats...`);
              const _0x338969 = path.join(__dirname, "subbots_chatdata");
              if (fs.existsSync(_0x338969)) {
                const _0x10dd4b = fs.readdirSync(_0x338969);
                for (const _0x205525 of _0x10dd4b) {
                  if (_0x205525.startsWith(`bot_${_0x4ece24}_`) && _0x205525.endsWith(".json")) {
                    try {
                      const _0x219856 = JSON.parse(fs.readFileSync(path.join(_0x338969, _0x205525), "utf8"));
                      const _0x486780 = _0x219856.find(_0x3e5625 => _0x3e5625.key.id === _0x8a6d1e.id);
                      if (_0x486780) {
                        _0x1c9d2d = _0x486780;
                        const _0x588c65 = _0x205525.replace(`bot_${_0x4ece24}_`, "").replace(".json", "");
                        if (_0x588c65.endsWith("_lid")) {
                          _0x123ea5 = _0x588c65.replace("_lid", "@lid");
                        } else if (_0x588c65.endsWith("_g_us")) {
                          _0x123ea5 = _0x588c65.replace("_g_us", "@g.us").replace(/_/g, "");
                        } else if (_0x588c65.endsWith("_s_whatsapp_net")) {
                          _0x123ea5 = _0x588c65.replace("_s_whatsapp_net", "@s.whatsapp.net").replace(/_/g, "");
                        } else {
                          _0x123ea5 = _0x588c65.replace(/_/g, ".");
                        }
                        console.log(`[SubBot ${_0x4ece24} AntiDelete] Found message in:`, _0x123ea5);
                        break;
                      }
                    } catch (_0x5edd35) {}
                  }
                }
              }
            }
            if (!_0x1c9d2d) {
              console.log(`[SubBot ${_0x4ece24} AntiDelete] Original message not found in any chat data`);
            }
            if (_0x1c9d2d) {
              console.log(`[SubBot ${_0x4ece24} AntiDelete] Found deleted message! Type:`, Object.keys(_0x1c9d2d.message || {})[0]);
              const _0x54b4b8 = _0x18764d.key.participant || _0x18764d.key.remoteJid;
              const _0xa63672 = _0x1c9d2d.key.participant || _0x1c9d2d.key.remoteJid;
              if (!_0x54b4b8.includes(_0x253bcd.user.id.split(":")[0])) {
                const _0x718733 = _0x123ea5.endsWith("@g.us");
                let _0x16f1a0 = "";
                let _0x64af28 = _0x18764d.pushName || "";
                let _0x5d09f8 = _0x1c9d2d.pushName || "";
                if (_0x718733 && _0x57806d.includeGroupInfo) {
                  try {
                    const _0x2a694a = await _0x253bcd.groupMetadata(_0x123ea5);
                    _0x16f1a0 = S.GROUP_INFO_LINE(_0x2a694a.subject);
                  } catch (_0x1c5113) {}
                }
                const _0x3c09bf = getContentType(_0x1c9d2d.message);
                const _0x4852df = _0x1c9d2d.message?.conversation || _0x1c9d2d.message?.extendedTextMessage?.text || "";
                const _0x6aeed2 = _0x1c9d2d.message?.imageMessage?.caption || _0x1c9d2d.message?.videoMessage?.caption || "";
                let _0x3310e1 = S.AD_NOTIF_SUBBOT(_0x57806d.notification || S.AD_DEFAULT_HEADER, _0x5d09f8 || _0xa63672, _0x16f1a0, _0x64af28 || _0x54b4b8, _0x3c09bf);
                const _0x4e41d2 = async _0x4894d3 => {
                  if (_0x4852df) {
                    await _0x253bcd.sendMessage(_0x4894d3, {
                      text: S.AD_CONTENT(_0x3310e1, _0x4852df)
                    });
                  } else if (_0x57806d.includeMedia) {
                    try {
                      let _0x6fbfd1 = null;
                      let _0x127399 = null;
                      if (_0x1c9d2d.message.imageMessage) {
                        const _0x3c98bf = await downloadContentFromMessage(_0x1c9d2d.message.imageMessage, "image");
                        _0x6fbfd1 = Buffer.from([]);
                        for await (const _0x3ab923 of _0x3c98bf) {
                          _0x6fbfd1 = Buffer.concat([_0x6fbfd1, _0x3ab923]);
                        }
                        _0x127399 = "image";
                      } else if (_0x1c9d2d.message.videoMessage) {
                        const _0x4c78fc = await downloadContentFromMessage(_0x1c9d2d.message.videoMessage, "video");
                        _0x6fbfd1 = Buffer.from([]);
                        for await (const _0xcb3898 of _0x4c78fc) {
                          _0x6fbfd1 = Buffer.concat([_0x6fbfd1, _0xcb3898]);
                        }
                        _0x127399 = "video";
                      } else if (_0x1c9d2d.message.audioMessage) {
                        const _0x17baf0 = await downloadContentFromMessage(_0x1c9d2d.message.audioMessage, "audio");
                        _0x6fbfd1 = Buffer.from([]);
                        for await (const _0x1070db of _0x17baf0) {
                          _0x6fbfd1 = Buffer.concat([_0x6fbfd1, _0x1070db]);
                        }
                        _0x127399 = "audio";
                      } else if (_0x1c9d2d.message.stickerMessage) {
                        const _0x35ee9d = await downloadContentFromMessage(_0x1c9d2d.message.stickerMessage, "sticker");
                        _0x6fbfd1 = Buffer.from([]);
                        for await (const _0x59c9e3 of _0x35ee9d) {
                          _0x6fbfd1 = Buffer.concat([_0x6fbfd1, _0x59c9e3]);
                        }
                        _0x127399 = "sticker";
                      }
                      if (_0x6fbfd1 && _0x127399) {
                        const _0x28b376 = S.AD_FULL_CAPTION(_0x3310e1, _0x6aeed2);
                        if (_0x127399 === "image") {
                          const _0x18075b = {
                            image: _0x6fbfd1,
                            caption: _0x28b376
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0x18075b);
                        } else if (_0x127399 === "video") {
                          const _0x3b2790 = {
                            video: _0x6fbfd1,
                            caption: _0x28b376
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0x3b2790);
                        } else if (_0x127399 === "audio") {
                          const _0xd9ad51 = {
                            audio: _0x6fbfd1,
                            ptt: _0x1c9d2d.message.audioMessage?.ptt || false
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0xd9ad51);
                          const _0x4e5f9d = {
                            text: _0x3310e1
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0x4e5f9d);
                        } else if (_0x127399 === "sticker") {
                          const _0x1d9aa9 = {
                            sticker: _0x6fbfd1
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0x1d9aa9);
                          const _0x345f21 = {
                            text: _0x3310e1
                          };
                          await _0x253bcd.sendMessage(_0x4894d3, _0x345f21);
                        }
                      } else {
                        await _0x253bcd.sendMessage(_0x4894d3, {
                          text: S.AD_UNKNOWN_TYPE_SUBBOT(_0x3310e1)
                        });
                      }
                    } catch (_0x1d620a) {
                      console.error(`[SubBot ${_0x4ece24} AntiDelete] Media error:`, _0x1d620a.message);
                      await _0x253bcd.sendMessage(_0x4894d3, {
                        text: S.AD_MEDIA_FAIL_SUBBOT(_0x3310e1)
                      });
                    }
                  } else {
                    await _0x253bcd.sendMessage(_0x4894d3, {
                      text: S.AD_MEDIA_DISABLED_SUBBOT(_0x3310e1)
                    });
                  }
                };
                if (_0x57806d.sendToOwner) {
                  const _0x2203bc = await getSubBot(_0x4ece24);
                  const _0x1cc0ce = _0x2203bc?.phone ? `${_0x2203bc.phone}@s.whatsapp.net` : null;
                  if (_0x1cc0ce) {
                    await _0x4e41d2(_0x1cc0ce);
                    console.log(`[SubBot ${_0x4ece24} AntiDelete] Notification sent to owner!`);
                  }
                }
                if (_0x5529b3 && _0x718733) {
                  try {
                    await _0x4e41d2(_0x123ea5);
                    console.log(`[SubBot ${_0x4ece24} AntiDelete] Recovery sent to group chat!`);
                  } catch (_0x3e98ab) {
                    console.error(`[SubBot ${_0x4ece24} AntiDelete] Failed to send to group:`, _0x3e98ab.message);
                  }
                }
              }
            }
          }
        }
      } catch (_0x2cfc53) {
        console.error(`[SubBot ${_0x4ece24} AntiDelete] Error:`, _0x2cfc53.message);
      }
      try {
        const _0x4cbd37 = _0x18764d.message?.viewOnceMessage?.message || _0x18764d.message?.viewOnceMessageV2?.message || _0x18764d.message?.viewOnceMessageV2Extension?.message;
        if (_0x4cbd37) {
          const _0x4c2965 = _0x3f0945?.endsWith("@g.us");
          let _0x2c30dd = false;
          try {
            if (_0x4c2965) {
              const _0x3e8419 = await getGroupSettings(_0x3f0945);
              _0x2c30dd = _0x3e8419.viewonceEnabled || false;
            } else {
              const _0x1fff3a = await getGlobalGroupSettings();
              _0x2c30dd = _0x1fff3a.viewonceEnabled || false;
            }
          } catch (_0x200a2f) {}
          if (_0x2c30dd) {
            try {
              const _0x3815a4 = await getSubBot(_0x4ece24);
              const _0x1801f5 = _0x3815a4?.phone ? `${_0x3815a4.phone}@s.whatsapp.net` : null;
              if (_0x1801f5) {
                const _0xdbf9f5 = _0x18764d.key.participant || _0x18764d.key.remoteJid;
                const _0x6038fa = _0x18764d.pushName || _0xdbf9f5?.split("@")[0] || "Unknown";
                let _0x19899f = "";
                if (_0x4c2965) {
                  try {
                    const _0x1a75e8 = await _0x253bcd.groupMetadata(_0x3f0945);
                    _0x19899f = _0x1a75e8.subject || "";
                  } catch (_0x230bc) {}
                }
                let _0x5e4347 = null;
                let _0x11044a = null;
                let _0x4ab861 = "";
                if (_0x4cbd37.imageMessage) {
                  const _0x11a181 = await downloadContentFromMessage(_0x4cbd37.imageMessage, "image");
                  _0x5e4347 = Buffer.from([]);
                  for await (const _0xba5209 of _0x11a181) {
                    _0x5e4347 = Buffer.concat([_0x5e4347, _0xba5209]);
                  }
                  _0x11044a = "image";
                  _0x4ab861 = _0x4cbd37.imageMessage.caption || "";
                } else if (_0x4cbd37.videoMessage) {
                  const _0x3660d0 = await downloadContentFromMessage(_0x4cbd37.videoMessage, "video");
                  _0x5e4347 = Buffer.from([]);
                  for await (const _0x3d115f of _0x3660d0) {
                    _0x5e4347 = Buffer.concat([_0x5e4347, _0x3d115f]);
                  }
                  _0x11044a = "video";
                  _0x4ab861 = _0x4cbd37.videoMessage.caption || "";
                } else if (_0x4cbd37.audioMessage) {
                  const _0x1dc612 = await downloadContentFromMessage(_0x4cbd37.audioMessage, "audio");
                  _0x5e4347 = Buffer.from([]);
                  for await (const _0x23fea9 of _0x1dc612) {
                    _0x5e4347 = Buffer.concat([_0x5e4347, _0x23fea9]);
                  }
                  _0x11044a = "audio";
                }
                if (_0x5e4347 && _0x11044a) {
                  const _0x369b5c = S.VIEWONCE_CAPTION_SUBBOT(_0x6038fa, _0x19899f, _0x4ab861);
                  if (_0x11044a === "image") {
                    const _0x5b7a15 = {
                      image: _0x5e4347,
                      caption: _0x369b5c
                    };
                    await _0x253bcd.sendMessage(_0x1801f5, _0x5b7a15);
                  } else if (_0x11044a === "video") {
                    const _0x37f5ac = {
                      video: _0x5e4347,
                      caption: _0x369b5c
                    };
                    await _0x253bcd.sendMessage(_0x1801f5, _0x37f5ac);
                  } else if (_0x11044a === "audio") {
                    const _0x26d3af = {
                      audio: _0x5e4347,
                      ptt: _0x4cbd37.audioMessage?.ptt || false
                    };
                    await _0x253bcd.sendMessage(_0x1801f5, _0x26d3af);
                    const _0x42f3f8 = {
                      text: _0x369b5c
                    };
                    await _0x253bcd.sendMessage(_0x1801f5, _0x42f3f8);
                  }
                  console.log(`[SubBot ${_0x4ece24}] ViewOnce forwarded to owner`);
                }
              }
            } catch (_0x3a0dbe) {
              console.error(`[SubBot ${_0x4ece24}] ViewOnce forward error:`, _0x3a0dbe.message);
            }
          }
        }
      } catch (_0x38d649) {
        console.error(`[SubBot ${_0x4ece24}] ViewOnce detection error:`, _0x38d649.message);
      }
      if (_0x4bc433 === "reactionMessage") {
        return;
      }
      if (_0x4bc433 === "protocolMessage") {
        return;
      }
      const _0x5528d9 = _0x3f0945?.endsWith("@g.us");
      let _0x9b6a60 = _0x18764d.key.participant || _0x18764d.key.remoteJid;
      const _0x415588 = _0x18764d.message?.conversation || _0x18764d.message?.extendedTextMessage?.text || _0x18764d.message?.imageMessage?.caption || _0x18764d.message?.videoMessage?.caption || "";
      if (_0x5528d9 && _0x9b6a60.endsWith("@lid")) {
        const _0x5216c1 = _0x18764d.key.participantAlt || _0x18764d.key.participantPn || "";
        if (_0x5216c1 && _0x5216c1.endsWith("@s.whatsapp.net")) {
          _0x9b6a60 = _0x5216c1;
          subCacheLidPhone(_0x4ece24, _0x18764d.key.participant, _0x9b6a60);
        } else {
          const _0xcd8fa5 = subResolveLidFromCache(_0x4ece24, _0x9b6a60);
          if (_0xcd8fa5) {
            _0x9b6a60 = _0xcd8fa5;
          } else {
            try {
              const _0x38f85d = await _0x253bcd.groupMetadata(_0x3f0945).catch(() => null);
              if (_0x38f85d?.participants) {
                for (const _0x1168dd of _0x38f85d.participants) {
                  if (_0x1168dd.id?.endsWith("@lid") && _0x1168dd.pn?.endsWith("@s.whatsapp.net")) {
                    subCacheLidPhone(_0x4ece24, _0x1168dd.id, _0x1168dd.pn);
                  }
                }
                const _0x4b366e = _0x38f85d.participants.find(_0x33225f => participantJids(_0x33225f).has(normalizeJid(_0x9b6a60)));
                if (_0x4b366e?.pn) {
                  _0x9b6a60 = _0x4b366e.pn;
                }
              }
            } catch (_0x17541d) {}
            if (_0x9b6a60.endsWith("@lid")) {
              const _0x2456ad = _0x9b6a60.split("@")[0].split(":")[0];
              const _0x44d5a6 = XMD.resolveLidToPhone(_0x2456ad);
              if (_0x44d5a6) {
                _0x9b6a60 = _0x44d5a6 + "@s.whatsapp.net";
              }
            }
          }
        }
      } else if (!_0x5528d9 && _0x9b6a60.endsWith("@lid")) {
        const _0x5c402f = _0x18764d.key.remoteJidAlt || _0x18764d.key.senderPn || "";
        if (_0x5c402f && _0x5c402f.endsWith("@s.whatsapp.net")) {
          _0x9b6a60 = _0x5c402f;
          subCacheLidPhone(_0x4ece24, _0x18764d.key.remoteJid, _0x9b6a60);
        } else {
          const _0x52d008 = subResolveLidFromCache(_0x4ece24, _0x9b6a60);
          if (_0x52d008) {
            _0x9b6a60 = _0x52d008;
          } else {
            const _0x4cd2a7 = _0x9b6a60.split("@")[0].split(":")[0];
            const _0x890d40 = XMD.resolveLidToPhone(_0x4cd2a7);
            if (_0x890d40) {
              _0x9b6a60 = _0x890d40 + "@s.whatsapp.net";
            }
          }
        }
      }
      let _0x24e183 = false;
      let _0x17e106 = false;
      if (_0x5528d9) {
        try {
          const _0x4f8621 = await _0x253bcd.groupMetadata(_0x3f0945);
          ({
            isAdmin: _0x17e106,
            isBotAdmin: _0x24e183
          } = await messageGroupRoles(_0x253bcd, _0x4f8621, _0x18764d.key));
        } catch (_0x3f1d18) {}
      }
      try {
        let _0x1cd652 = getSubBotAntiLinkSettings(_0x129c96);
        if (_0x5528d9) {
          try {
            const _0x60b1d8 = await getGroupSettings(_0x3f0945);
            if (_0x60b1d8.antilinkStatus !== "off") {
              const _0x2ed35f = {
                status: _0x60b1d8.antilinkStatus,
                action: _0x60b1d8.antilinkAction || "warn",
                warn_limit: _0x60b1d8.antilinkWarnLimit || 3
              };
              _0x1cd652 = _0x2ed35f;
            }
          } catch (_0x3994d1) {}
        }
        const _0x28454a = _0x5528d9 && (await _0x253bcd.isProtectedAccount(_0x18764d.key.participant, {
          groupJid: _0x3f0945,
          key: _0x18764d.key
        }));
        if (_0x1cd652.status !== "off" && _0x5528d9 && !_0x18764d.key.fromMe && !_0x17e106 && !_0x28454a) {
          if (isAnyLink(_0x415588)) {
            if (_0x24e183) {
              const _0x4e5d6d = {
                delete: _0x18764d.key
              };
              await _0x253bcd.sendMessage(_0x3f0945, _0x4e5d6d);
              if (_0x1cd652.action === "remove") {
                await _0x253bcd.groupParticipantsUpdate(_0x3f0945, [_0x9b6a60], "remove");
                await _0x253bcd.sendMessage(_0x3f0945, {
                  text: `@${_0x9b6a60.split("@")[0]} removed for sending links!`,
                  mentions: [_0x9b6a60]
                });
              } else if (_0x1cd652.action === "warn") {
                const _0x1863a4 = _0x1cd652.warn_limit || 3;
                await _0x253bcd.sendMessage(_0x3f0945, {
                  text: `⚠️ @${_0x9b6a60.split("@")[0]} Warning for sending links!`,
                  mentions: [_0x9b6a60]
                });
              } else {
                await _0x253bcd.sendMessage(_0x3f0945, {
                  text: `🚫 Links not allowed! Message from @${_0x9b6a60.split("@")[0]} deleted.`,
                  mentions: [_0x9b6a60]
                });
              }
            } else {
              await _0x253bcd.sendMessage(_0x3f0945, {
                text: `Link detected from @${_0x9b6a60.split("@")[0]}! Promote me to admin to take action.`,
                mentions: [_0x9b6a60]
              });
            }
            return;
          }
        }
      } catch (_0x594f87) {}
      try {
        const _0x344fe2 = getSubBotGreetSettings(_0x129c96);
        if (_0x344fe2.enabled && !_0x5528d9 && !_0x18764d.key.fromMe) {
          const _0x9f41fc = `${_0x4ece24}_${_0x9b6a60}`;
          if (!repliedContacts.has(_0x9f41fc)) {
            repliedContacts.add(_0x9f41fc);
            const _0x6d2732 = (_0x344fe2.message || "Hello! Thanks for messaging.").replace("@user", _0x18764d.pushName || "there");
            const _0x26a481 = {
              text: _0x6d2732
            };
            await _0x253bcd.sendMessage(_0x3f0945, _0x26a481);
          }
        }
      } catch (_0x94c240) {}
      try {
        const _0x1fdad2 = getSubBotPresenceSettings(_0x129c96);
        if (!_0x5528d9 && _0x1fdad2.privateChat !== "off") {
          const _0x469215 = _0x1fdad2.privateChat === "online" ? "available" : _0x1fdad2.privateChat === "typing" ? "composing" : _0x1fdad2.privateChat === "recording" ? "recording" : "unavailable";
          await _0x253bcd.sendPresenceUpdate(_0x469215, _0x3f0945);
        }
        if (_0x5528d9) {
          let _0x211d4a = _0x1fdad2.groupChat;
          try {
            const _0x604fb1 = await getGroupSettings(_0x3f0945);
            if (_0x604fb1.presenceStatus !== "off") {
              _0x211d4a = _0x604fb1.presenceStatus;
            }
          } catch (_0x179a6f) {}
          if (_0x211d4a !== "off") {
            const _0x3dab32 = _0x211d4a === "online" ? "available" : _0x211d4a === "typing" ? "composing" : _0x211d4a === "recording" ? "recording" : "unavailable";
            await _0x253bcd.sendPresenceUpdate(_0x3dab32, _0x3f0945);
          }
        }
      } catch (_0x6fecaa) {}
      try {
        await processSubBotCommand(_0x253bcd, _0x18764d, _0x4ece24);
      } catch (_0x139e16) {}
    });
    _0x253bcd.ev.on("messages.update", async _0x5bdd78 => {
      try {
        const _0x7f98b6 = await getSubBotSettings(_0x4ece24);
        const _0x584627 = getSubBotAntiDeleteSettings(_0x7f98b6);
        for (const _0x59b2b2 of _0x5bdd78) {
          const _0x516bd6 = _0x59b2b2.update?.message?.protocolMessage;
          if (_0x516bd6 && _0x516bd6.type === 0) {
            console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Delete detected via messages.update!`);
            const _0x5d621a = _0x59b2b2.key.remoteJid;
            let _0x50063b = _0x584627.status;
            let _0x24afbe = false;
            if (_0x5d621a === "status@broadcast") {
              try {
                const _0x4f2d7f = await getGlobalGroupSettings();
                if (!_0x4f2d7f.statusAntideleteEnabled) {
                  _0x50063b = false;
                }
              } catch (_0x1558a3) {
                _0x50063b = false;
              }
            } else if (_0x5d621a?.endsWith("@g.us")) {
              try {
                const _0x2f9726 = await getGroupSettings(_0x5d621a);
                if (_0x2f9726.antideleteEnabled) {
                  _0x50063b = true;
                  _0x24afbe = _0x2f9726.antideleteSendToChat || false;
                }
              } catch (_0x17c65b) {}
            }
            if (!_0x50063b) {
              continue;
            }
            const _0x1d5024 = loadSubBotChatData(_0x4ece24, _0x5d621a);
            const _0x4370a9 = _0x516bd6.key;
            console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Looking for message ID:`, _0x4370a9.id);
            const _0x3dfca9 = _0x1d5024.find(_0x2d1f09 => _0x2d1f09.key.id === _0x4370a9.id);
            if (!_0x3dfca9) {
              console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Original message not found`);
              continue;
            }
            console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Found deleted message!`);
            const _0x343c76 = _0x59b2b2.key.participant || _0x59b2b2.key.remoteJid;
            const _0x344305 = _0x3dfca9.key.participant || _0x3dfca9.key.remoteJid;
            if (_0x343c76.includes(_0x253bcd.user.id.split(":")[0])) {
              continue;
            }
            const _0x37961b = _0x5d621a.endsWith("@g.us");
            let _0x376d7e = "";
            let _0x11771f = _0x3dfca9.pushName || "";
            if (_0x37961b && _0x584627.includeGroupInfo) {
              try {
                const _0x31ea56 = await _0x253bcd.groupMetadata(_0x5d621a);
                _0x376d7e = S.GROUP_INFO_LINE(_0x31ea56.subject);
              } catch (_0xd1cb2c) {}
            }
            const _0x4a3ff7 = getContentType(_0x3dfca9.message);
            const _0x84d64b = _0x3dfca9.message?.conversation || _0x3dfca9.message?.extendedTextMessage?.text || "";
            const _0x3ca998 = _0x3dfca9.message?.imageMessage?.caption || _0x3dfca9.message?.videoMessage?.caption || "";
            let _0x253dcd = S.AD_NOTIF_SUBBOT(_0x584627.notification || S.AD_DEFAULT_HEADER, _0x11771f || _0x344305, _0x376d7e, _0x343c76.split("@")[0], _0x4a3ff7);
            const _0x7c09a6 = async _0x46c547 => {
              if (_0x84d64b) {
                await _0x253bcd.sendMessage(_0x46c547, {
                  text: S.AD_CONTENT(_0x253dcd, _0x84d64b)
                });
              } else if (_0x584627.includeMedia) {
                try {
                  let _0x5836b1 = null;
                  let _0x55e85a = null;
                  if (_0x3dfca9.message.imageMessage) {
                    const _0x3d49a3 = await downloadContentFromMessage(_0x3dfca9.message.imageMessage, "image");
                    _0x5836b1 = Buffer.from([]);
                    for await (const _0x1b3234 of _0x3d49a3) {
                      _0x5836b1 = Buffer.concat([_0x5836b1, _0x1b3234]);
                    }
                    _0x55e85a = "image";
                  } else if (_0x3dfca9.message.videoMessage) {
                    const _0x5963d6 = await downloadContentFromMessage(_0x3dfca9.message.videoMessage, "video");
                    _0x5836b1 = Buffer.from([]);
                    for await (const _0x166dd2 of _0x5963d6) {
                      _0x5836b1 = Buffer.concat([_0x5836b1, _0x166dd2]);
                    }
                    _0x55e85a = "video";
                  } else if (_0x3dfca9.message.audioMessage) {
                    const _0x16d8a8 = await downloadContentFromMessage(_0x3dfca9.message.audioMessage, "audio");
                    _0x5836b1 = Buffer.from([]);
                    for await (const _0x7da4b6 of _0x16d8a8) {
                      _0x5836b1 = Buffer.concat([_0x5836b1, _0x7da4b6]);
                    }
                    _0x55e85a = "audio";
                  } else if (_0x3dfca9.message.stickerMessage) {
                    const _0x3abc03 = await downloadContentFromMessage(_0x3dfca9.message.stickerMessage, "sticker");
                    _0x5836b1 = Buffer.from([]);
                    for await (const _0x2cd791 of _0x3abc03) {
                      _0x5836b1 = Buffer.concat([_0x5836b1, _0x2cd791]);
                    }
                    _0x55e85a = "sticker";
                  }
                  if (_0x5836b1 && _0x55e85a) {
                    const _0x54b7ad = S.AD_FULL_CAPTION(_0x253dcd, _0x3ca998);
                    if (_0x55e85a === "image") {
                      const _0x27446f = {
                        image: _0x5836b1,
                        caption: _0x54b7ad
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0x27446f);
                    } else if (_0x55e85a === "video") {
                      const _0xd757fb = {
                        video: _0x5836b1,
                        caption: _0x54b7ad
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0xd757fb);
                    } else if (_0x55e85a === "audio") {
                      const _0x2652ad = {
                        audio: _0x5836b1,
                        ptt: _0x3dfca9.message.audioMessage?.ptt || false
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0x2652ad);
                      const _0x2f2f25 = {
                        text: _0x253dcd
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0x2f2f25);
                    } else if (_0x55e85a === "sticker") {
                      const _0x41e392 = {
                        sticker: _0x5836b1
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0x41e392);
                      const _0x193b2b = {
                        text: _0x253dcd
                      };
                      await _0x253bcd.sendMessage(_0x46c547, _0x193b2b);
                    }
                  } else {
                    await _0x253bcd.sendMessage(_0x46c547, {
                      text: S.AD_UNKNOWN_TYPE_SUBBOT(_0x253dcd)
                    });
                  }
                } catch (_0x232e2c) {
                  console.error(`[SubBot ${_0x4ece24} AntiDelete] Media error:`, _0x232e2c.message);
                  await _0x253bcd.sendMessage(_0x46c547, {
                    text: S.AD_MEDIA_FAIL_SUBBOT(_0x253dcd)
                  });
                }
              } else {
                await _0x253bcd.sendMessage(_0x46c547, {
                  text: S.AD_MEDIA_DISABLED_SUBBOT(_0x253dcd)
                });
              }
            };
            if (_0x584627.sendToOwner) {
              const _0x44c228 = await getSubBot(_0x4ece24);
              const _0x5041b5 = _0x44c228?.phone ? `${_0x44c228.phone}@s.whatsapp.net` : null;
              if (_0x5041b5) {
                await _0x7c09a6(_0x5041b5);
                console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Notification sent to owner!`);
              }
            }
            if (_0x24afbe && _0x37961b) {
              try {
                await _0x7c09a6(_0x5d621a);
                console.log(`[SubBot ${_0x4ece24} AntiDelete-Update] Recovery sent to group chat!`);
              } catch (_0x54f3e9) {
                console.error(`[SubBot ${_0x4ece24} AntiDelete-Update] Failed to send to group:`, _0x54f3e9.message);
              }
            }
          }
        }
      } catch (_0x124985) {
        console.error(`[SubBot ${_0x4ece24} AntiDelete] Error:`, _0x124985.message);
      }
    });
    _0x253bcd.ev.on("call", async _0x6212a2 => {
      try {
        const _0x45a66c = await getSubBotSettings(_0x4ece24);
        const _0x2c8448 = getSubBotAntiCallSettings(_0x45a66c);
        if (!_0x2c8448.status) {
          return;
        }
        const _0x3ff228 = _0x6212a2[0].id;
        const _0x383598 = _0x6212a2[0].from;
        if (await _0x253bcd.isProtectedAccount(_0x383598)) {
          return;
        }
        if (XMD.isDev(_0x383598)) {
          console.log(`[SubBot ${_0x4ece24} DEV BYPASS] Call from developer ${_0x383598} - bypassing AntiCall`);
          return;
        }
        if (_0x2c8448.action === "block") {
          await _0x253bcd.updateBlockStatus(_0x383598, "block");
          console.log(`[SubBot ${_0x4ece24} AntiCall] Blocked caller: ${_0x383598}`);
        } else {
          await _0x253bcd.rejectCall(_0x3ff228, _0x383598);
          console.log(`[SubBot ${_0x4ece24} AntiCall] Rejected call from: ${_0x383598}`);
        }
        const _0x3f578b = {
          text: _0x2c8448.message
        };
        await _0x253bcd.sendMessage(_0x383598, _0x3f578b);
      } catch (_0x177a4c) {
        console.error(`[SubBot ${_0x4ece24} AntiCall] Error:`, _0x177a4c.message);
      }
    });
    _0x253bcd.ev.on("group-participants.update", async _0x921bc1 => {
      try {
        const _0x47b1cd = await getSubBotSettings(_0x4ece24);
        const _0x3faf22 = getSubBotGroupEventsSettings(_0x47b1cd);
        if (!_0x3faf22.enabled) {
          return;
        }
        const _0x2ba84a = _0x921bc1.id;
        const _0x148096 = await _0x253bcd.groupMetadata(_0x2ba84a);
        const _0x2bc10f = _0x148096.participants.length;
        const _0x32c2d1 = new Date().toLocaleString();
        const _0xa74ce6 = async _0x46f93d => {
          try {
            return await _0x253bcd.profilePictureUrl(_0x46f93d, "image");
          } catch {
            return "./adams/public/bot-image.jpg";
          }
        };
        const _0x3ea5a6 = async _0x2156ad => {
          if (!_0x2156ad) {
            return "Someone";
          }
          try {
            const _0x5694ae = _0x2156ad.split("@")[0];
            const _0x2549a4 = _0x2156ad.endsWith("@lid") || _0x5694ae.length > 15;
            const _0x458bc7 = subBotContacts.get(_0x4ece24);
            for (const _0xc6bb37 of _0x148096.participants) {
              const _0x3330d9 = _0xc6bb37.id?.split("@")[0];
              if (_0xc6bb37.id === _0x2156ad || _0x3330d9 === _0x5694ae) {
                if (_0xc6bb37.notify) {
                  return _0xc6bb37.notify;
                }
                if (_0xc6bb37.name) {
                  return _0xc6bb37.name;
                }
              }
              if (_0x2549a4 && _0xc6bb37.lid) {
                const _0x39616d = _0xc6bb37.lid.split("@")[0];
                if (_0x39616d === _0x5694ae) {
                  if (_0xc6bb37.notify) {
                    return _0xc6bb37.notify;
                  }
                  if (_0xc6bb37.name) {
                    return _0xc6bb37.name;
                  }
                  if (_0x458bc7 && _0x3330d9) {
                    for (const [_0x25002d, _0x1f8cc7] of _0x458bc7) {
                      if (_0x25002d.split("@")[0] === _0x3330d9) {
                        return _0x1f8cc7;
                      }
                    }
                  }
                }
              }
            }
            if (_0x458bc7) {
              if (_0x458bc7.has(_0x2156ad)) {
                return _0x458bc7.get(_0x2156ad);
              }
              for (const [_0x33739a, _0x2a98d6] of _0x458bc7) {
                if (_0x33739a.split("@")[0] === _0x5694ae) {
                  return _0x2a98d6;
                }
              }
            }
            if (_0x2549a4) {
              const _0x5dd0b3 = XMD.resolveLidToPhone(_0x5694ae);
              if (_0x5dd0b3 && _0x5dd0b3 !== _0x5694ae) {
                if (_0x458bc7) {
                  for (const [_0x30d197, _0x37aa39] of _0x458bc7) {
                    if (_0x30d197.split("@")[0] === _0x5dd0b3) {
                      return _0x37aa39;
                    }
                  }
                }
                for (const _0x2212b6 of _0x148096.participants) {
                  const _0x1ba257 = _0x2212b6.id?.split("@")[0];
                  if (_0x1ba257 === _0x5dd0b3) {
                    if (_0x2212b6.notify) {
                      return _0x2212b6.notify;
                    }
                    if (_0x2212b6.name) {
                      return _0x2212b6.name;
                    }
                  }
                }
                return _0x5dd0b3;
              }
            }
            try {
              const _0x7c43c2 = await _0x253bcd.onWhatsApp(_0x5694ae);
              if (_0x7c43c2?.[0]?.jid) {
                const _0x106732 = _0x7c43c2[0].jid.split("@")[0];
                if (_0x458bc7) {
                  for (const [_0xef5162, _0x22012c] of _0x458bc7) {
                    if (_0xef5162.split("@")[0] === _0x106732) {
                      return _0x22012c;
                    }
                  }
                }
                for (const _0xe4571 of _0x148096.participants) {
                  if (_0xe4571.id?.split("@")[0] === _0x106732) {
                    if (_0xe4571.notify) {
                      return _0xe4571.notify;
                    }
                  }
                }
                if (_0x106732.length <= 15) {
                  return _0x106732;
                }
              }
            } catch {}
            if (_0x2549a4) {
              for (const _0x561fe6 of _0x148096.participants) {
                if (_0x561fe6.lid?.split("@")[0] === _0x5694ae) {
                  const _0x23e59d = _0x561fe6.id?.split("@")[0];
                  if (_0x23e59d && _0x23e59d.length <= 15) {
                    if (_0x458bc7) {
                      for (const [_0x3d5b79, _0x224f67] of _0x458bc7) {
                        if (_0x3d5b79.split("@")[0] === _0x23e59d) {
                          return _0x224f67;
                        }
                      }
                    }
                    return _0x23e59d;
                  }
                }
              }
            }
            if (_0x5694ae.length <= 15 && /^\d+$/.test(_0x5694ae)) {
              return _0x5694ae;
            }
            return "User";
          } catch (_0x266a0f) {
            console.log(`[SubBot ${_0x4ece24} GroupEvents] getRealName error:`, _0x266a0f.message);
            return "User";
          }
        };
        const _0x55af4b = ["🎉 *Welcome {name}!* We're so glad you're here in *{group}*! 🙌", "👋 Hey *{name}*! Welcome to *{group}*! Make yourself at home! 🏠", "🌟 A big welcome to *{name}*! Great to have you in *{group}*! ✨", "🎊 *{name}* just joined! Welcome to the family at *{group}*! 💫", "🔥 Look who's here! Welcome *{name}* to *{group}*! Let's gooo! 🚀", "💎 *{name}* has arrived! Welcome to *{group}*! Enjoy your stay! 🎯", "🌈 Hello *{name}*! You've just joined *{group}*! We're happy to have you! 💜", "⚡ *{name}* is now part of *{group}*! Welcome aboard! 🛳️", "🎁 Special welcome to *{name}*! *{group}* just got better! 🌺", "🙏 *{name}*, welcome to *{group}*! Feel free to introduce yourself! 💬"];
        const _0x45e0c7 = ["👋 Goodbye *{name}*! We'll miss you! Take care! 💔", "😢 *{name}* has left the group. Wishing you all the best! 🌟", "🚪 *{name}* just left. Hope to see you again soon! 👀", "💫 Farewell *{name}*! Thanks for being part of us! 🙏", "🌙 *{name}* has departed. Safe travels, friend! ✨", "😔 Sad to see you go, *{name}*! All the best! 💪", "🍂 *{name}* left the group. Until we meet again! 🤝", "💜 Goodbye *{name}*! You'll always be remembered! 🌈", "🌺 *{name}* has exited. Take care out there! 🛡️", "🎭 *{name}* is no longer with us. Best wishes! 🌻"];
        const _0x1a5cda = _0x921bc1.author ? await _0x3ea5a6(_0x921bc1.author) : "Admin";
        for (const _0x372dcc of _0x921bc1.participants) {
          const _0x345aa5 = await _0x3ea5a6(_0x372dcc);
          const _0x2f9e5e = await _0xa74ce6(_0x372dcc);
          const _0x492433 = _0x148096.subject || "this group";
          if (_0x921bc1.action === "add") {
            const _0x1d7316 = _0x55af4b[Math.floor(Math.random() * _0x55af4b.length)];
            const _0x36a8ba = _0x1d7316.replace(/{name}/g, _0x345aa5).replace(/{group}/g, _0x492433);
            const _0x51328a = {
              url: _0x2f9e5e
            };
            const _0x239ea3 = {
              image: _0x51328a,
              caption: _0x36a8ba,
              mentions: [_0x372dcc]
            };
            await _0x253bcd.sendMessage(_0x2ba84a, _0x239ea3);
            console.log(`[SubBot ${_0x4ece24} GroupEvents] Welcome sent for ${_0x345aa5} in ${_0x492433}`);
          } else if (_0x921bc1.action === "remove") {
            await new Promise(_0x228e06 => setTimeout(_0x228e06, 500));
            const _0x4bb434 = _0x921bc1.author && _0x921bc1.author !== _0x372dcc;
            let _0x259705;
            const _0x2d6523 = [_0x372dcc];
            if (_0x4bb434) {
              const _0x2325ed = [`🚫 *${_0x345aa5}* was removed from *${_0x492433}* by *${_0x1a5cda}*.`, `⛔ *${_0x1a5cda}* kicked *${_0x345aa5}* out of *${_0x492433}*.`, `🔨 *${_0x345aa5}* has been removed by admin *${_0x1a5cda}*.`, `❌ Admin *${_0x1a5cda}* removed *${_0x345aa5}* from the group.`, `🚪 *${_0x345aa5}* was kicked from *${_0x492433}* by *${_0x1a5cda}*.`];
              _0x259705 = _0x2325ed[Math.floor(Math.random() * _0x2325ed.length)];
            } else {
              const _0x59a8f0 = _0x45e0c7[Math.floor(Math.random() * _0x45e0c7.length)];
              _0x259705 = _0x59a8f0.replace(/{name}/g, _0x345aa5);
            }
            const _0x30b7ca = {
              url: _0x2f9e5e
            };
            const _0xcdeca8 = {
              image: _0x30b7ca,
              caption: _0x259705,
              mentions: _0x2d6523
            };
            await _0x253bcd.sendMessage(_0x2ba84a, _0xcdeca8);
            console.log(`[SubBot ${_0x4ece24} GroupEvents] Remove: ${_0x345aa5}${_0x4bb434 ? ` kicked by ${_0x1a5cda}` : " left"}`);
          }
        }
        if (_0x3faf22.showPromotions) {
          const _0x529e10 = await _0x3ea5a6(_0x921bc1.participants[0]);
          if (_0x921bc1.action === "promote") {
            const _0x5b6721 = [`🎉 *${_0x529e10}* has been promoted to admin by *${_0x1a5cda}*! Congrats! 🏆`, `👑 *${_0x1a5cda}* made *${_0x529e10}* an admin! Power up! ⚡`, `🌟 Big news! *${_0x529e10}* is now an admin! Thanks *${_0x1a5cda}*! 🙌`];
            const _0x365575 = _0x5b6721[Math.floor(Math.random() * _0x5b6721.length)];
            const _0x57aa3f = {
              text: _0x365575
            };
            await _0x253bcd.sendMessage(_0x2ba84a, _0x57aa3f);
            console.log(`[SubBot ${_0x4ece24} GroupEvents] Promotion: ${_0x529e10} by ${_0x1a5cda}`);
          } else if (_0x921bc1.action === "demote") {
            const _0x78e9d1 = [`⚠️ *${_0x529e10}* has been demoted from admin by *${_0x1a5cda}*.`, `📉 *${_0x1a5cda}* removed admin rights from *${_0x529e10}*.`, `🔻 *${_0x529e10}* is no longer an admin. Changed by *${_0x1a5cda}*.`];
            const _0x3888fd = _0x78e9d1[Math.floor(Math.random() * _0x78e9d1.length)];
            const _0x16629e = {
              text: _0x3888fd
            };
            await _0x253bcd.sendMessage(_0x2ba84a, _0x16629e);
            console.log(`[SubBot ${_0x4ece24} GroupEvents] Demotion: ${_0x529e10} by ${_0x1a5cda}`);
          }
        }
      } catch (_0x5b6a9b) {
        console.error(`[SubBot ${_0x4ece24} GroupEvents] Error:`, _0x5b6a9b.message);
      }
    });
    const _0x36b264 = {
      success: true,
      client: _0x253bcd
    };
    return _0x36b264;
  } catch (_0x55f482) {
    console.error(`[SubBot ${_0x4ece24}] Start error:`, _0x55f482);
    await updateSubBotStatus(_0x4ece24, "error");
    const _0x11cd93 = {
      success: false,
      error: _0x55f482.message
    };
    return _0x11cd93;
  }
}
async function stopSubBot(_0x4925fc) {
  try {
    const _0x4c2850 = activeBots.get(_0x4925fc);
    if (_0x4c2850) {
      await _0x4c2850.logout();
      activeBots.delete(_0x4925fc);
      clearRateLimits(`SubBot-${_0x4925fc}`);
    }
    const _0x138c41 = path.join(SESSION_DIR, `bot_${_0x4925fc}`);
    if (fs.existsSync(_0x138c41)) {
      fs.removeSync(_0x138c41);
    }
    return true;
  } catch (_0x209007) {
    console.error(`[SubBot ${_0x4925fc}] Stop error:`, _0x209007);
    return false;
  }
}
const MAX_SUB_BOTS = 2;
async function deployNewBot(_0x2c7797) {
  try {
    const _0x2ed9cb = decodeSession(_0x2c7797);
    if (!_0x2ed9cb) {
      return {
        success: false,
        message: "Invalid session format. Use XMD..., H4s..., or BWM-XMD;;;..."
      };
    }
    const _0x2d32a3 = await getAllActiveSubBots();
    if (_0x2d32a3.length >= MAX_SUB_BOTS) {
      return {
        success: false,
        message: `Maximum of ${MAX_SUB_BOTS} sub-bots allowed per main bot. You currently have ${_0x2d32a3.length} active sub-bot(s). Please remove one before deploying a new one.`
      };
    }
    const _0xbff85c = await addSubBot(_0x2c7797, 7);
    if (_0xbff85c.alreadyExists) {
      console.log(`[SubBotManager] Session already exists with ID: ${_0xbff85c.id}, checking if already running...`);
      if (activeBots.has(_0xbff85c.id)) {
        return {
          success: false,
          message: `This session is already deployed and running as Bot #${_0xbff85c.id}. No duplicate created.`,
          botId: _0xbff85c.id,
          alreadyExists: true
        };
      }
      console.log(`[SubBotManager] Bot ${_0xbff85c.id} exists but not running, starting it...`);
      const _0x2b0d84 = await startSubBot(_0xbff85c.id, _0x2ed9cb, null, null);
      return {
        success: true,
        message: `Session already in database. Bot #${_0xbff85c.id} restarted.`,
        botId: _0xbff85c.id,
        expiresAt: _0xbff85c.expires_at,
        alreadyExists: true
      };
    }
    console.log(`[SubBotManager] Starting new sub-bot ${_0xbff85c.id}...`);
    const _0x478b4e = await startSubBot(_0xbff85c.id, _0x2ed9cb, null, null);
    if (_0x478b4e.success) {
      const _0x1ceec0 = {
        success: true,
        message: "Bot deployed and connected successfully!",
        botId: _0xbff85c.id,
        expiresAt: _0xbff85c.expires_at
      };
      return _0x1ceec0;
    } else {
      const _0x531db1 = {
        success: true,
        message: "Bot deployed! Connecting in background...",
        botId: _0xbff85c.id,
        expiresAt: _0xbff85c.expires_at
      };
      return _0x531db1;
    }
  } catch (_0x2756df) {
    console.error("Deploy error:", _0x2756df);
    const _0x5320e8 = {
      success: false,
      message: "Failed to deploy bot: " + _0x2756df.message
    };
    return _0x5320e8;
  }
}
async function initializeAllSubBots(_0x3b7127, _0x3717f9) {
  try {
    await initSubBotsDB();
    await deleteExpiredSubBots();
    const _0x442b9c = await getAllActiveSubBots();
    console.log(`[SubBotManager] Found ${_0x442b9c.length} active sub-bots to start`);
    for (const _0x40b5a3 of _0x442b9c) {
      try {
        const _0x238a64 = decodeSession(_0x40b5a3.session);
        if (_0x238a64) {
          console.log(`[SubBotManager] Starting sub-bot ${_0x40b5a3.id}...`);
          await startSubBot(_0x40b5a3.id, _0x238a64, _0x3b7127, _0x3717f9);
          await new Promise(_0x4bfdd9 => setTimeout(_0x4bfdd9, 3000 + Math.random() * 2000));
        }
      } catch (_0x13f9e3) {
        console.error(`[SubBotManager] Failed to start sub-bot ${_0x40b5a3.id}:`, _0x13f9e3.message);
      }
    }
    setInterval(async () => {
      try {
        await deleteExpiredSubBots();
      } catch (_0x53e1e8) {
        console.error("[SubBotManager] Cleanup error:", _0x53e1e8.message);
      }
    }, 3600000);
    return true;
  } catch (_0x4b2da1) {
    console.error("[SubBotManager] Init error:", _0x4b2da1);
    return false;
  }
}
function getActiveBotsCount() {
  return activeBots.size;
}
function getActiveBot(_0x3cb094) {
  return activeBots.get(_0x3cb094);
}
function getResourceStats() {
  return {
    activeBots: activeBots.size,
    maxBots: RESOURCE_LIMITS.maxActiveBots,
    memoryUsedMB: getMemoryUsageMB(),
    maxMemoryMB: RESOURCE_LIMITS.maxMemoryMB,
    canAcceptMore: canStartNewBot().allowed
  };
}
const _0x4fa29e = {
  startSubBot: startSubBot,
  stopSubBot: stopSubBot,
  deployNewBot: deployNewBot,
  initializeAllSubBots: initializeAllSubBots,
  getActiveBotsCount: getActiveBotsCount,
  getActiveBot: getActiveBot,
  decodeSession: decodeSession,
  activeBots: activeBots,
  getResourceStats: getResourceStats,
  canStartNewBot: canStartNewBot,
  RESOURCE_LIMITS: RESOURCE_LIMITS
};
module.exports = _0x4fa29e;