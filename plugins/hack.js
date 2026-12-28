// ============================================
// AHMAD MD - ALL HACK COMMANDS (FIXED WITH AUDIO)
// ============================================

import { cmd } from '../command.js';
import { sleep } from '../lib/functions.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// ============================================
// 1. HACK COMMAND - General Hack
// ============================================
cmd({
    pattern: "hack",
    alias: ["hackme", "hacker"],
    desc: "Fake hacking animation",
    react: "💻",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "🔓 *Initializing Hack Sequence...*",
            "🖥️ *Connecting to Target Server...*",
            "📡 *Bypassing Firewall...*",
            "🔑 *Cracking Encryption...*",
            "📂 *Accessing Database...*",
            "🔍 *Searching for Data...*",
            "💾 *Downloading Files...*",
            "🧹 *Clearing Logs...*",
            "🚪 *Closing Connection...*",
            "✅ *Hack Complete! You've Been Hacked!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*😂 You've been HACKED!*\n> _Don't worry, it's just for fun!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 2. MOBILE HACK COMMAND
// ============================================
cmd({
    pattern: "mobilehack",
    alias: ["phonehack", "phone"],
    desc: "Fake mobile phone hacking animation",
    react: "📱",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "📱 *Hacking Target Phone...*",
            "🔓 *Bypassing Lock Screen...*",
            "📡 *Accessing Mobile Network...*",
            "📂 *Reading Messages...*",
            "📸 *Accessing Camera...*",
            "📍 *Tracking Location...*",
            "💾 *Downloading Contacts...*",
            "📞 *Call History Retrieved...*",
            "📧 *Emails Hacked...*",
            "✅ *Phone Hacked Successfully!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*📱 Your Phone Has Been Hacked!*\n> _Just kidding! All in good fun!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 3. INSTAGRAM HACK COMMAND
// ============================================
cmd({
    pattern: "ighack",
    alias: ["instagramhack", "ig"],
    desc: "Fake Instagram hacking animation",
    react: "📸",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "📸 *Hacking Instagram Account...*",
            "🔑 *Bypassing Login...*",
            "📡 *Accessing Profile...*",
            "📂 *Downloading Stories...*",
            "💬 *Reading DMs...*",
            "📸 *Accessing Gallery...*",
            "📍 *Location Tracking...*",
            "🔒 *Changing Password...*",
            "✅ *Instagram Hacked!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*📸 Instagram Hacked!*\n> _Don't worry, your account is safe!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 4. FACEBOOK HACK COMMAND
// ============================================
cmd({
    pattern: "fbhack",
    alias: ["facebookhack", "fb"],
    desc: "Fake Facebook hacking animation",
    react: "📘",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "📘 *Hacking Facebook Account...*",
            "🔑 *Decrypting Password...*",
            "📡 *Accessing Profile...*",
            "📂 *Downloading Photos...*",
            "💬 *Reading Messages...*",
            "📝 *Posting Status...*",
            "📍 *Checking Location...*",
            "🔐 *Changing Security Settings...*",
            "✅ *Facebook Hacked!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*📘 Facebook Hacked!*\n> _All in good fun! Your account is safe!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 5. FBI HACK COMMAND
// ============================================
cmd({
    pattern: "fbihack",
    alias: ["fbi", "nsa"],
    desc: "Fake FBI hacking animation",
    react: "🕵️",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "🕵️ *FBI HACK INITIATED...*",
            "📡 *Tracking IP Address...*",
            "🔑 *Decrypting Government Server...*",
            "📂 *Accessing Top Secret Files...*",
            "🔍 *Searching Criminal Database...*",
            "📍 *Locating Target...*",
            "📸 *Accessing Surveillance Cameras...*",
            "🔐 *Bypassing Security Clearance...*",
            "✅ *FBI Hack Complete! You're Busted!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*🕵️ FBI Has Located You!*\n> _It's just a joke! You're safe!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 6. SNAPCHAT HACK COMMAND
// ============================================
cmd({
    pattern: "snaphack",
    alias: ["snapchathack", "snap"],
    desc: "Fake Snapchat hacking animation",
    react: "👻",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackSteps = [
            "👻 *Hacking Snapchat Account...*",
            "🔓 *Cracking Username...*",
            "📡 *Accessing Streaks...*",
            "📂 *Downloading Snaps...*",
            "💬 *Reading Chats...*",
            "📍 *Checking Location...*",
            "🔐 *Bypassing Security...*",
            "✅ *Snapchat Hacked!* 😈"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hackSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hackSteps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hackSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*👻 Snapchat Hacked!*\n> _No worries, your snaps are safe!_"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 7. HAPPY BIRTHDAY COMMAND
// ============================================
cmd({
    pattern: "happybirthday",
    alias: ["hbd", "birthday"],
    desc: "Happy birthday celebration animation",
    react: "🎂",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hbdSteps = [
            "🎂 *Happy Birthday!* 🎂",
            "🎉 *Celebrating...* 🎉",
            "🎈 *Party Time!* 🎈",
            "🎁 *Gifts Arriving...* 🎁",
            "🎊 *Confetti Everywhere!* 🎊",
            "🎂 *Blow the Candles!* 🎂",
            "🌟 *Make a Wish!* 🌟",
            "🎉 *Happy Birthday To You!* 🎉"
        ];

        const sentMsg = await conn.sendMessage(from, {
            text: hbdSteps[0]
        }, { quoted: mek });

        for (let i = 1; i < hbdSteps.length; i++) {
            await sleep(800);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: hbdSteps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*🎂 Happy Birthday! Have a wonderful day!* 🎉"
        }, { quoted: mek });

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 8. RAIN COMMAND - Emoji Rain
// ============================================
cmd({
    pattern: "rain",
    desc: "Animated emoji rain effect",
    react: "🌧️",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const frames = [
            "🌧️💧💦🌊",
            "💧🌧️💦🌊",
            "💦🌧️💧🌊",
            "🌊💦🌧️💧",
            "💧💦🌊🌧️",
            "🌧️💦💧🌊",
            "💦🌊🌧️💧"
        ];

        let currentText = '🌧️ *Rain Started!*';
        const sentMessage = await conn.sendMessage(from, { text: currentText }, { quoted: mek });

        for (const frame of frames) {
            currentText = `🌧️ *Emoji Rain*\n\n${frame}`;
            await sleep(500);
            const protocolMsg = {
                key: sentMessage.key,
                type: 0xe,
                editedMessage: { conversation: currentText }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        currentText = "🌈 *Rain Stopped!*\n\n✨ Have a beautiful day! 😍";
        const finalMsg = {
            key: sentMessage.key,
            type: 0xe,
            editedMessage: { conversation: currentText }
        };
        await conn.relayMessage(from, { protocolMessage: finalMsg }, {});

    } catch (e) {
        console.log(e);
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 9. VIRUS COMMAND
// ============================================
cmd({
    pattern: "virus",
    alias: ["virusattack"],
    desc: "Fake virus attack animation",
    react: "🦠",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const steps = [
            "🦠 *VIRUS DETECTED!*",
            "📡 *Spreading through system...*",
            "💀 *Corrupting files...*",
            "⚠️ *System failure imminent!*",
            "🔄 *Restarting...*",
            "✅ *Just Kidding! Your device is safe!* 😂"
        ];

        const sentMsg = await conn.sendMessage(from, { text: steps[0] }, { quoted: mek });
        for (let i = 1; i < steps.length; i++) {
            await sleep(1000);
            const protocolMsg = {
                key: sentMsg.key,
                type: 0xe,
                editedMessage: { conversation: steps[i] }
            };
            await conn.relayMessage(from, { protocolMessage: protocolMsg }, {});
        }

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: "*🦠 Virus Scare Complete!*\n> _All in good fun!_"
        }, { quoted: mek });

    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ============================================
// 10. HACK MENU COMMAND - Show All Hack Commands
// ============================================
cmd({
    pattern: "hackmenu",
    alias: ["hacklist", "hacks"],
    desc: "Show all hack commands",
    react: "💀",
    category: "hack",
    filename: __filename
}, async (conn, mek, m, { from, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) {
            return await conn.sendMessage(from, {
                text: "*📛 This is an owner-only command.*"
            }, { quoted: mek });
        }

        const hackMenu = `
╭━━〔 💀 *HACK COMMANDS* 〕━━┈⊷
┃
┃ 📌 *Available Hack Commands:*
┃
┃ • .hack - General hack animation
┃ • .mobilehack - Phone hack animation
┃ • .ighack - Instagram hack animation
┃ • .fbhack - Facebook hack animation
┃ • .fbihack - FBI hack animation
┃ • .snaphack - Snapchat hack animation
┃ • .virus - Virus attack animation
┃ • .rain - Emoji rain animation
┃ • .happybirthday - Birthday celebration
┃ • .hackmenu - Show this menu
┃
┃━━━━━━━━━━━━━━━━━━
┃ ⚠️ *All commands are for fun only!*
┃
╰━━〔 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`;

        await conn.sendMessage(from, {
            audio: { url: "https://files.catbox.moe/hoi9ur.mp3" },
            mimetype: 'audio/mpeg',
            ptt: false
        }, { quoted: mek });

        await conn.sendMessage(from, {
            text: hackMenu
        }, { quoted: mek });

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
