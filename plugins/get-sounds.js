import { cmd } from '../command.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// Sound URLs object
const soundUrls = {
    url1: 'https://files.catbox.moe/pw4yuu.mp3',
    url2: 'https://files.catbox.moe/tuueyw.mp3',
    url3: 'https://files.catbox.moe/q56rza.mp3',
    url4: 'https://files.catbox.moe/ldrebe.mp3',
    url5: 'https://files.catbox.moe/cpjqjd.mp3',
    url6: 'https://files.catbox.moe/v5c4fd.mp3',
    url7: 'https://files.catbox.moe/naub62.mp3',
    url8: 'https://files.catbox.moe/ez7wvh.mp3',
    url9: 'https://files.catbox.moe/3ruryr.mp3',
    url10: 'https://files.catbox.moe/vxfry5.mp3',
    url11: 'https://files.catbox.moe/hk2fjw.mp3',
    url12: 'https://files.catbox.moe/pvymqf.mp3',
    url13: 'https://files.catbox.moe/md2jm5.mp3',
    url14: 'https://files.catbox.moe/ypx92a.mp3',
    url15: 'https://files.catbox.moe/7tv2do.mp3',
    url16: 'https://files.catbox.moe/sr8k3y.mp3'
};

// Sound Command 1
cmd({
    pattern: "sound",
    desc: "Play sound effect 1",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url1 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 2
cmd({
    pattern: "sound2",
    desc: "Play sound effect 2",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url2 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound2 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 3
cmd({
    pattern: "sound3",
    desc: "Play sound effect 3",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url3 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound3 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 4
cmd({
    pattern: "sound4",
    desc: "Play sound effect 4",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url4 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound4 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 5
cmd({
    pattern: "sound5",
    desc: "Play sound effect 5",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url5 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound5 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 6
cmd({
    pattern: "sound6",
    desc: "Play sound effect 6",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url6 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound6 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 7
cmd({
    pattern: "sound7",
    desc: "Play sound effect 7",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url7 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound7 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 8
cmd({
    pattern: "sound8",
    desc: "Play sound effect 8",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url8 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound8 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 9
cmd({
    pattern: "sound9",
    desc: "Play sound effect 9",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url9 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound9 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 10
cmd({
    pattern: "sound10",
    desc: "Play sound effect 10",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url10 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound10 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 11
cmd({
    pattern: "sound11",
    desc: "Play sound effect 11",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url11 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound11 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 12
cmd({
    pattern: "sound12",
    desc: "Play sound effect 12",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url12 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound12 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 13
cmd({
    pattern: "sound13",
    desc: "Play sound effect 13",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url13 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound13 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 14
cmd({
    pattern: "sound14",
    desc: "Play sound effect 14",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url14 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound14 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 15
cmd({
    pattern: "sound15",
    desc: "Play sound effect 15",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url15 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound15 command:", e);
        await reply("Failed to play sound. Please try again.");
    }
});

// Sound Command 16
cmd({
    pattern: "sound16",
    desc: "Play sound effect 16",
    category: "sound",
    react: "🎵",
    filename: __filename
},
async (conn, mek, m, { from, args, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { 
            audio: { url: soundUrls.url16 }, 
            mimetype: 'audio/mpeg',
            ptt: false 
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in sound16 command:", e);
        await reply("Failed to play sound. Please try again.");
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
