const { bwmxmd } = require('../adams/commandHandler');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

async function sendGame(from, client, mek, file, label, idPrefix) {
  const html = await readFile(path.join(__dirname, '..', 'adams', 'assets', 'games', file), 'utf8');
  if (!html.trim()) throw new Error('The local game HTML is empty. Restore the game file and try again.');
  const responseId = `${idPrefix}-${Date.now()}`;

  const content = {
    messageContextInfo: {
      deviceListMetadata: {},
      deviceListMetadataVersion: 2,
      botMetadata: { messageDisclaimerText: "", botResponseId: responseId }
    },
    botForwardedMessage: {
      message: {
        richResponseMessage: {
          messageType: 1,
          submessages: [{ messageType: 2, messageText: label }],
          unifiedResponse: {
            data: Buffer.from(JSON.stringify({
              response_id: responseId,
              sections: [{
                view_model: {
                  primitive: {
                    __typename: "GenAIaeacdsnwHtmlPrimitive",
                    payload: html
                  },
                  __typename: "GenAISingleLayoutViewModel"
                }
              }]
            })).toString('base64')
          },
          contextInfo: {
            forwardingScore: 1,
            isForwarded: true,
            forwardedAiBotMessageInfo: { botJid: "867051314767696@bot" },
            forwardOrigin: 4
          }
        }
      }
    }
  };

  await client.relayMessage(from, content, {});
}

// Game configs with aliases
const games = {
  bubble: {
    file: "bubbleshooter.html",
    label: "🎮 Bubble Shooter",
    id: "bubblegame",
    aliases: ["bubbleshooter","bubblegame","shootbubble"]
  },
  tictactoe: {
    file: "tictactoe.html",
    label: "🎮 Tic Tac Toe",
    id: "tictactoe",
    aliases: ["ttt","ttc","xoxo"]
  },
  hillclimber: {
    file: "hillclimber.html",
    label: "🏔️ Hill Climber",
    id: "hillclimber",
    aliases: ["hillclimb","hcr","climber"]
  },
  racing: {
    file: "turborace.html",
    label: "🏎️ Turbo Race",
    id: "turbo",
    aliases: ["turborace","turbo","carrace","racingcar"]
  },
  blockbuster: {
    file: "blockbuster.html",
    label: "🎬 Blockbuster",
    id: "blockbuster",
    aliases: ["block","buster","moviegame"]
  },
  cardriver: {
    file: "cardriver.html",
    label: "🚗 Car Driver",
    id: "cardriver",
    aliases: ["driver","car","drivegame"]
  },
  chess: {
    file: "chess.html",
    label: "♟️ Chess",
    id: "chess",
    aliases: ["chessgame","boardchess"]
  },
  fruitmatch: {
    file: "fruitmatch.html",
    label: "🍓 Fruit Match",
    id: "fruitmatch",
    aliases: ["fruit","matchfruit","fruitgame"]
  },
  geometrydash: {
    file: "geometrydash.html",
    label: "📐 Geometry Dash",
    id: "geometrydash",
    aliases: ["geo","dash","gdash"]
  },
  plane: {
    file: "plane.html",
    label: "✈️ Plane Game",
    id: "plane",
    aliases: ["plane","fly","airgame"]
  },
  tetris: {
    file: "tetris.html",
    label: "🧩 Tetris",
    id: "tetris",
    aliases: ["tet","blocks","tetrisgame"]
  }
};

// Auto-register each game
for (const [pattern, cfg] of Object.entries(games)) {
  bwmxmd({
    pattern,
    aliases: cfg.aliases,
    category: "Game",
    description: `Play ${cfg.label.replace(/^[^ ]+ /,'')}`,
    filename: __filename
  }, async (from, client, { mek, reply }) => {
    try {
      await sendGame(from, client, mek, cfg.file, cfg.label, cfg.id);
    } catch (err) {
      return reply(`❌ Error: ${err.message}`);
    }
  });
}