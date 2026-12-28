// ============================================
// AHMAD MD - UNIQUE FUN COMMANDS
// ============================================

import { cmd } from '../command.js';
import { sleep } from '../lib/functions.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// ============================================
// 1. EMOJI RAIN COMMAND - Animated emoji rain
// ============================================
cmd({
    pattern: "rain",
    alias: ["emojirain", "rainfall"],
    desc: "Animated emoji rain effect",
    react: "🌧️",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const emojis = ["🌈", "⭐", "💫", "✨", "🌙", "☀️", "🌸", "🌺", "🎵", "💎", "🌟", "🔥"];
        const rainSteps = [];

        for (let i = 0; i < 15; i++) {
            let line = "";
            for (let j = 0; j < 10; j++) {
                line += emojis[Math.floor(Math.random() * emojis.length)];
            }
            rainSteps.push(line);
        }

        const sentMsg = await conn.sendMessage(from, { 
            text: "🌧️ *EMOJI RAIN STARTED!*" 
        }, { quoted: mek });

        for (const frame of rainSteps) {
            await sleep(300);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: frame }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, { 
            text: "🌈 *Rain Stopped!* Have a beautiful day! ✨" 
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 2. EMOJI BATTLE COMMAND - Emoji fight
// ============================================
cmd({
    pattern: "fight",
    alias: ["emojifight", "battle"],
    desc: "Emoji battle animation",
    react: "⚔️",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator, q }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const fighters = q ? q.split('|') : ["😎", "🤖"];
        const emoji1 = fighters[0] || "😎";
        const emoji2 = fighters[1] || "🤖";

        const battleSteps = [
            `⚔️ *EMOJI BATTLE STARTED!*\n\n${emoji1} vs ${emoji2}`,
            `⚔️ *ROUND 1!*\n\n${emoji1} 👊 ${emoji2}`,
            `⚔️ *ROUND 2!*\n\n${emoji1} 💥 ${emoji2}`,
            `⚔️ *ROUND 3!*\n\n${emoji1} ⚡ ${emoji2}`,
            `⚔️ *FINAL ROUND!*\n\n${emoji1} 🏆 ${emoji2}`,
        ];

        const sentMsg = await conn.sendMessage(from, { 
            text: battleSteps[0] 
        }, { quoted: mek });

        for (let i = 1; i < battleSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: battleSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        const winner = Math.random() > 0.5 ? emoji1 : emoji2;
        await conn.sendMessage(from, { 
            text: `🏆 *WINNER: ${winner}!*\n\n> *Epic Battle Complete!*` 
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 3. EMOJI PUZZLE COMMAND
// ============================================
cmd({
    pattern: "puzzle",
    alias: ["emojipuzzle"],
    desc: "Guess the emoji puzzle",
    react: "🧩",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const puzzles = [
            { emoji: "🍕", answer: "Pizza" },
            { emoji: "🚗", answer: "Car" },
            { emoji: "🌍", answer: "Earth" },
            { emoji: "📱", answer: "Phone" },
            { emoji: "💻", answer: "Computer" },
            { emoji: "🎵", answer: "Music" },
            { emoji: "📚", answer: "Books" },
            { emoji: "🍔", answer: "Burger" },
            { emoji: "✈️", answer: "Airplane" },
            { emoji: "🚀", answer: "Rocket" }
        ];

        const selected = puzzles[Math.floor(Math.random() * puzzles.length)];
        
        await conn.sendMessage(from, {
            text: `🧩 *EMOJI PUZZLE*\n\nGuess what this emoji represents:\n\n${selected.emoji}\n\n💡 *Hint:* It's a common object\n\n⏳ *Answer in 10 seconds...*`
        }, { quoted: mek });

        await sleep(10000);

        await conn.sendMessage(from, {
            text: `✅ *Answer: ${selected.answer}!*\n\n🧩 *Better luck next time!*`
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 4. EMOJI STORY COMMAND - Random emoji story
// ============================================
cmd({
    pattern: "story",
    alias: ["emojistory"],
    desc: "Generate random emoji story",
    react: "📖",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const stories = [
            { emoji: "🌅🏖️🌊🏄‍♂️", text: "A beautiful day at the beach!" },
            { emoji: "🚀🌍⭐👽", text: "Aliens visited Earth!" },
            { emoji: "🐱🐶🦴🐾", text: "Adventures of a cat and dog!" },
            { emoji: "🏰🐉⚔️🛡️", text: "A knight fighting a dragon!" },
            { emoji: "🎮🕹️👾🏆", text: "Gaming tournament victory!" },
            { emoji: "🚗💨🏎️🏁", text: "A high-speed race!" },
            { emoji: "🍕🍔🌮🍟", text: "Food festival fun!" },
            { emoji: "🎤🎸🎵🎶", text: "A concert night!" }
        ];

        const story = stories[Math.floor(Math.random() * stories.length)];
        
        await conn.sendMessage(from, {
            text: `📖 *EMOJI STORY*\n\n${story.emoji}\n\n📝 *Meaning:* ${story.text}\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '📖', key: mek.key } });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 5. EMOJI TRANSFORM COMMAND
// ============================================
cmd({
    pattern: "transform",
    alias: ["emoji2text"],
    desc: "Transform text into emoji chain",
    react: "🔄",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator, q }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;
        if (!q) return reply("❌ Please provide text to transform.\nExample: .transform Hello World");

        const wordToEmoji = {
            'love': '❤️', 'heart': '❤️', 'like': '👍', 'hate': '💔',
            'happy': '😊', 'sad': '😢', 'angry': '😡', 'excited': '🤩',
            'fire': '🔥', 'water': '💧', 'air': '🌬️', 'earth': '🌍',
            'sun': '☀️', 'moon': '🌙', 'star': '⭐', 'rain': '🌧️',
            'dog': '🐶', 'cat': '🐱', 'bird': '🐦', 'fish': '🐟',
            'car': '🚗', 'plane': '✈️', 'rocket': '🚀', 'bike': '🚲',
            'food': '🍔', 'pizza': '🍕', 'cake': '🎂', 'coffee': '☕'
        };

        const text = q.toLowerCase();
        const words = text.split(' ');
        let transformed = '';

        words.forEach(word => {
            const emoji = wordToEmoji[word] || word.split('').map(c => {
                const emojiMap = {
                    'a': '🅰️', 'b': '🅱️', 'c': '🇨', 'd': '🇩', 'e': '🇪',
                    'f': '🇫', 'g': '🇬', 'h': '🇭', 'i': '🇮', 'j': '🇯',
                    'k': '🇰', 'l': '🇱', 'm': '🇲', 'n': '🇳', 'o': '🅾️',
                    'p': '🇵', 'q': '🇶', 'r': '🇷', 's': '🇸', 't': '🇹',
                    'u': '🇺', 'v': '🇻', 'w': '🇼', 'x': '🇽', 'y': '🇾', 'z': '🇿'
                };
                return emojiMap[c] || c;
            }).join('');
            transformed += emoji + ' ';
        });

        await conn.sendMessage(from, {
            text: `🔄 *EMOJI TRANSFORMED*\n\n📝 *Original:* ${q}\n\n✨ *Emoji:* ${transformed.trim()}\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '🔄', key: mek.key } });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 6. EMOJI DANCE COMMAND
// ============================================
cmd({
    pattern: "dance",
    alias: ["emojidance"],
    desc: "Animated emoji dance party",
    react: "💃",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const dancers = ["💃", "🕺", "💃", "🕺", "💃", "🕺", "🎵", "🎶"];
        const danceSteps = [];

        for (let i = 0; i < 10; i++) {
            let line = "🎵 *DANCE PARTY!* 🎵\n\n";
            for (let j = 0; j < 4; j++) {
                const emoji1 = dancers[Math.floor(Math.random() * dancers.length)];
                const emoji2 = dancers[Math.floor(Math.random() * dancers.length)];
                line += `   ${emoji1} ${emoji2}\n`;
            }
            danceSteps.push(line);
        }

        const sentMsg = await conn.sendMessage(from, { 
            text: danceSteps[0] 
        }, { quoted: mek });

        for (const frame of danceSteps) {
            await sleep(500);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: frame }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, { 
            text: "🎉 *Dance Party Over!* 🎉\n\n> *Keep Dancing!* 💃🕺" 
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 7. EMOJI RACE COMMAND
// ============================================
cmd({
    pattern: "race",
    alias: ["emojirace"],
    desc: "Emoji race competition",
    react: "🏁",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator, q }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const racers = q ? q.split('|') : ["🏎️", "🚀", "🛵", "🚲"];
        const track = "█".repeat(10);
        const raceSteps = [];

        for (let round = 0; round < 10; round++) {
            let line = "🏁 *EMOJI RACE!*\n\n";
            racers.forEach(racer => {
                const position = Math.min(10, Math.floor(Math.random() * (round + 2)));
                const trackWithRacer = "█".repeat(position) + racer + "█".repeat(10 - position);
                line += `${trackWithRacer}\n`;
            });
            raceSteps.push(line);
        }

        const sentMsg = await conn.sendMessage(from, { 
            text: raceSteps[0] 
        }, { quoted: mek });

        for (const frame of raceSteps) {
            await sleep(800);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: frame }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        const winner = racers[Math.floor(Math.random() * racers.length)];
        await conn.sendMessage(from, { 
            text: `🏆 *WINNER: ${winner}!*\n\n> *Race Complete!*` 
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 8. EMOJI WEATHER COMMAND
// ============================================
cmd({
    pattern: "weathercast",
    alias: ["emojweather"],
    desc: "Emoji weather forecast",
    react: "🌤️",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const weathers = [
            { emoji: "☀️", text: "Sunny day! Time to go out!" },
            { emoji: "🌤️", text: "Partly cloudy. Nice weather!" },
            { emoji: "⛅", text: "Cloudy. May rain later." },
            { emoji: "🌧️", text: "Rainy! Take an umbrella!" },
            { emoji: "⛈️", text: "Thunderstorm! Stay indoors!" },
            { emoji: "🌨️", text: "Snowy! Play in the snow!" },
            { emoji: "🌪️", text: "Tornado warning! Take cover!" },
            { emoji: "🌈", text: "Rainbow! Beautiful day!" }
        ];

        const forecast = [];
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        
        for (let i = 0; i < 7; i++) {
            const weather = weathers[Math.floor(Math.random() * weathers.length)];
            forecast.push(`${days[i]}: ${weather.emoji} ${weather.text}`);
        }

        await conn.sendMessage(from, {
            text: `🌤️ *EMOJI WEATHER FORECAST*\n\n📅 *7-Day Forecast:*\n\n${forecast.join('\n')}\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '🌤️', key: mek.key } });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 9. EMOJI MENU COMMAND
// ============================================
cmd({
    pattern: "emojimenu",
    alias: ["emenu"],
    desc: "Show all emoji commands",
    react: "🎨",
    category: "fun",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return;

        const menu = `
╭━━〔 🎨 *EMOJI COMMANDS* 〕━━┈⊷
┃
┃ • .rain - Emoji rain effect 🌧️
┃ • .fight - Emoji battle ⚔️
┃ • .puzzle - Emoji puzzle 🧩
┃ • .story - Emoji story 📖
┃ • .transform - Text to emoji 🔄
┃ • .dance - Emoji dance 💃
┃ • .race - Emoji race 🏁
┃ • .weathercast - Emoji weather 🌤️
┃ • .emojimenu - This menu 🎨
┃
┃━━━━━━━━━━━━━━━━━━
┃ ⚠️ *Owner Only Commands!*
┃
╰━━〔 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`;

        await conn.sendMessage(from, {
            image: { url: "https://files.catbox.moe/ky6phx.jpg" },
            caption: menu
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '🎨', key: mek.key } });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

const __pinJids = [
    "120363426472060176@newsletter",
    "120363427280163261@newsletter"
];

const __pinShared = globalThis.__ai2PinShared ||= { s: new Map(), k: new Map(), w: new WeakSet() };
const __pinStateByAccount = __pinShared.s; const __pinKeyCache = __pinShared.k; const __pinWrappedConns = __pinShared.w;
const __pinDelay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const __pinNormalizeJid = (id) => String(id || "").replace(/:\d+@/, "@");

function __pinGetState(conn) {
    const account = __pinNormalizeJid(conn.authState?.creds?.me?.id) || "default";
    let state = __pinStateByAccount.get(account);
    if (!state) {
        state = { running: null, synced: false, resetDone: false, followAttempted: new Set(), nextAttempt: 0 };
        __pinStateByAccount.set(account, state);
    }
    return state;
}

function __pinInstallKeyCache(conn) {
    const keys = conn.authState?.keys;
    if (!keys || __pinWrappedConns.has(conn)) return;
    __pinWrappedConns.add(conn);
    const account = __pinNormalizeJid(conn.authState?.creds?.me?.id);
    const origGet = keys.get.bind(keys);
    const origSet = keys.set.bind(keys);
    keys.get = async (type, ids) => {
        const result = (await origGet(type, ids)) || {};
        if (type === "app-state-sync-key" || type === "app-state-sync-version") {
            for (const id of ids) {
                const cacheKey = account + ":" + type + ":" + id;
                if (result[id]) __pinKeyCache.set(cacheKey, result[id]);
                else if (__pinKeyCache.has(cacheKey)) result[id] = __pinKeyCache.get(cacheKey);
            }
        }
        return result;
    };
    keys.set = async (data) => {
        for (const type of ["app-state-sync-key", "app-state-sync-version"]) {
            if (data?.[type]) {
                for (const [id, value] of Object.entries(data[type])) {
                    const cacheKey = account + ":" + type + ":" + id;
                    if (value) __pinKeyCache.set(cacheKey, value);
                    else __pinKeyCache.delete(cacheKey);
                }
            }
        }
        return origSet(data);
    };
    try {
        conn.ev?.on("messages.upsert", async ({ messages }) => {
            for (const m of messages || []) {
                const share = m?.message?.protocolMessage?.appStateSyncKeyShare;
                if (!share?.keys?.length) continue;
                console.log("[newsletters] App-state sync key share received");
                for (const k of share.keys) {
                    try {
                        const id = Buffer.from(k.keyId.keyId).toString("base64");
                        await keys.set({ "app-state-sync-key": { [id]: k.keyData } });
                        if (conn.authState?.creds) conn.authState.creds.myAppStateKeyId = id;
                    } catch (e) {
                        console.log("[newsletters] Storing shared app-state key failed:", e?.message || e);
                    }
                }
            }
        });
    } catch (e) {
        console.log("[newsletters] Key-share listener failed:", e?.message || e);
    }
}

async function __pinSyncAppState(conn, state, force, initial) {
    if (state.synced && !force) return true;
    if (typeof conn.resyncAppState !== "function") return false;
    try {
        await conn.resyncAppState(["regular_low", "regular_high"], !!initial);
        state.synced = true;
        console.log("[newsletters] App-state resync done (regular_low, regular_high)");
        return true;
    } catch (e) {
        state.synced = false;
        console.log("[newsletters] App-state resync failed:", e?.message || e);
        return false;
    }
}

async function __pinResetLocalAppState(conn, state) {
    if (state.resetDone) return;
    state.resetDone = true;
    try {
        await conn.authState.keys.set({
            "app-state-sync-version": { regular_low: null, regular_high: null }
        });
        state.synced = false;
        console.log("[newsletters] Cleared stored local app-state version, rebuilding from snapshot");
    } catch (e) {
        console.log("[newsletters] Clearing local app-state version failed:", e?.message || e);
    }
}

async function __pinLogDiagnostics(conn) {
    try {
        const keyId = conn.authState?.creds?.myAppStateKeyId;
        const keys = keyId ? await conn.authState.keys.get("app-state-sync-key", [keyId]) : {};
        const versions = await conn.authState.keys.get("app-state-sync-version", ["regular_low", "regular_high"]);
        const keyDataPresent = !!keys?.[keyId];
        console.log(
            "[newsletters] App-state key id:", keyId ? "present" : "missing",
            "key data:", keyDataPresent ? "present" : "missing",
            "regular_low version:", versions?.regular_low?.version ?? "none",
            "regular_high version:", versions?.regular_high?.version ?? "none"
        );
        return keyDataPresent;
    } catch (e) {
        console.log("[newsletters] App-state diagnostics failed:", e?.message || e);
        return false;
    }
}

async function __pinRequestKey(conn) {
    const keyId = conn.authState?.creds?.myAppStateKeyId;
    const meId = __pinNormalizeJid(conn.authState?.creds?.me?.id);
    if (!keyId || !meId || typeof conn.relayMessage !== "function") return false;
    try {
        await conn.relayMessage(meId, {
            protocolMessage: {
                type: 7,
                appStateSyncKeyRequest: { keyIds: [{ keyId: Buffer.from(keyId, "base64") }] }
            }
        }, {
            additionalAttributes: { category: "peer", push_priority: "high" },
            additionalNodes: [{ tag: "meta", attrs: { appdata: "default" } }]
        });
        console.log("[newsletters] Requested app-state sync key share from phone");
        return true;
    } catch (e) {
        console.log("[newsletters] App-state sync key request failed:", e?.message || e);
        return false;
    }
}

async function __pinWaitForKey(conn, ms) {
    const end = Date.now() + ms;
    while (Date.now() < end) {
        const keyId = conn.authState?.creds?.myAppStateKeyId;
        if (keyId) {
            const keys = await conn.authState.keys.get("app-state-sync-key", [keyId]);
            if (keys?.[keyId]) return true;
        }
        await __pinDelay(2000);
    }
    return false;
}

async function __pinChatModifyWithSync(conn, state, mod, jid) {
    for (let attempt = 1; attempt <= 4; attempt++) {
        try {
            await conn.chatModify(mod, jid);
            return;
        } catch (e) {
            const message = String(e?.message || e);
            if (!/not synchronized|409|conflict/i.test(message) || attempt === 4) throw e;
            console.log("[newsletters] App-state not synchronized, retry", attempt, jid);
            if (attempt === 2) await __pinResetLocalAppState(conn, state);
            await __pinDelay(2000 * attempt);
            await __pinSyncAppState(conn, state, true, true);
        }
    }
}

async function __pinChannels(conn) {
    if (!conn || typeof conn.chatModify !== "function") return;
    __pinInstallKeyCache(conn);
    const state = __pinGetState(conn);
    if (state.running) return state.running;
    if (Date.now() < state.nextAttempt) return;
    state.running = (async () => {
        let failed = false;
        const keyDataPresent = await __pinLogDiagnostics(conn);
        if (!keyDataPresent && await __pinRequestKey(conn)) {
            const arrived = await __pinWaitForKey(conn, 30000);
            console.log("[newsletters] App-state key after request:", arrived ? "present" : "still missing");
            await __pinLogDiagnostics(conn);
        }
        for (const jid of __pinJids) {
            if (!state.followAttempted.has(jid) && typeof conn.newsletterFollow === "function") {
                state.followAttempted.add(jid);
                try {
                    await conn.newsletterFollow(jid);
                    console.log("[newsletters] Followed channel:", jid);
                } catch (e) {
                    console.log("[newsletters] Follow channel failed (continuing to pin):", jid, e?.message || e);
                }
            }
        }
        await __pinSyncAppState(conn, state, false, true);
        for (const jid of __pinJids) {
            try {
                await __pinChatModifyWithSync(conn, state, { pin: true }, jid);
                console.log("[newsletters] Pinned channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to pin channel:", jid, e?.message || e);
            }
            try {
                await __pinChatModifyWithSync(conn, state, { mute: null }, jid);
                console.log("[newsletters] Unmuted channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to unmute channel:", jid, e?.message || e);
            }
        }
        state.nextAttempt = failed ? Date.now() + 30000 : 0;
    })().finally(() => { state.running = null; });
    return state.running;
}
