import { cmd } from '../command.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// Boy DP URLs
const boyDpUrls = {
    url1: 'https://files.catbox.moe/y1l7ed.jpg',
    url2: 'https://files.catbox.moe/4kujce.jpg',
    url3: 'https://files.catbox.moe/vrrn72.jpg',
    url4: 'https://files.catbox.moe/7w87wk.jpg',
    url5: 'https://files.catbox.moe/jf7cwz.jpg',
    url6: 'https://files.catbox.moe/gc3c1g.jpg',
    url7: 'https://files.catbox.moe/nufhim.jpg',
    url8: 'https://files.catbox.moe/yfce44.jpg',
    url9: 'https://files.catbox.moe/gdhv0h.jpg',
    url10: 'https://files.catbox.moe/ptwcm0.jpg',
    url11: 'https://files.catbox.moe/3upyka.jpg',
    url12: 'https://files.catbox.moe/erj2f8.jpg',
    url13: 'https://files.catbox.moe/g50vs5.jpg',
    url14: 'https://files.catbox.moe/1jta5y.jpg',
    url15: 'https://files.catbox.moe/siph10.jpg',
    url16: 'https://files.catbox.moe/mxlbfq.jpg',
    url17: 'https://files.catbox.moe/3aqy6x.jpg',
    url18: 'https://files.catbox.moe/0qvy21.jpg',
    url19: 'https://files.catbox.moe/szdoa0.jpg',
    url20: 'https://files.catbox.moe/3upyka.jpg',
    url21: 'https://files.catbox.moe/jadoal.jpg',
    url22: 'https://files.catbox.moe/yfce44.jpg'
};

const caption = `*_ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ_*`;

// Boy DP 1
cmd({ pattern: "boydp1", desc: "Send boy DP 1", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url1 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp1:", e); await reply("Failed to send image."); }
});

// Boy DP 2
cmd({ pattern: "boydp2", desc: "Send boy DP 2", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url2 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp2:", e); await reply("Failed to send image."); }
});

// Boy DP 3
cmd({ pattern: "boydp3", desc: "Send boy DP 3", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url3 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp3:", e); await reply("Failed to send image."); }
});

// Boy DP 4
cmd({ pattern: "boydp4", desc: "Send boy DP 4", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url4 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp4:", e); await reply("Failed to send image."); }
});

// Boy DP 5
cmd({ pattern: "boydp5", desc: "Send boy DP 5", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url5 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp5:", e); await reply("Failed to send image."); }
});

// Boy DP 6
cmd({ pattern: "boydp6", desc: "Send boy DP 6", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url6 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp6:", e); await reply("Failed to send image."); }
});

// Boy DP 7
cmd({ pattern: "boydp7", desc: "Send boy DP 7", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url7 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp7:", e); await reply("Failed to send image."); }
});

// Boy DP 8
cmd({ pattern: "boydp8", desc: "Send boy DP 8", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url8 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp8:", e); await reply("Failed to send image."); }
});

// Boy DP 9
cmd({ pattern: "boydp9", desc: "Send boy DP 9", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url9 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp9:", e); await reply("Failed to send image."); }
});

// Boy DP 10
cmd({ pattern: "boydp10", desc: "Send boy DP 10", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url10 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp10:", e); await reply("Failed to send image."); }
});

// Boy DP 11
cmd({ pattern: "boydp11", desc: "Send boy DP 11", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url11 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp11:", e); await reply("Failed to send image."); }
});

// Boy DP 12
cmd({ pattern: "boydp12", desc: "Send boy DP 12", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url12 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp12:", e); await reply("Failed to send image."); }
});

// Boy DP 13
cmd({ pattern: "boydp13", desc: "Send boy DP 13", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url13 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp13:", e); await reply("Failed to send image."); }
});

// Boy DP 14
cmd({ pattern: "boydp14", desc: "Send boy DP 14", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url14 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp14:", e); await reply("Failed to send image."); }
});

// Boy DP 15
cmd({ pattern: "boydp15", desc: "Send boy DP 15", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url15 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp15:", e); await reply("Failed to send image."); }
});

// Boy DP 16
cmd({ pattern: "boydp16", desc: "Send boy DP 16", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url16 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp16:", e); await reply("Failed to send image."); }
});

// Boy DP 17
cmd({ pattern: "boydp17", desc: "Send boy DP 17", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url17 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp17:", e); await reply("Failed to send image."); }
});

// Boy DP 18
cmd({ pattern: "boydp18", desc: "Send boy DP 18", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url18 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp18:", e); await reply("Failed to send image."); }
});

// Boy DP 19
cmd({ pattern: "boydp19", desc: "Send boy DP 19", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url19 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp19:", e); await reply("Failed to send image."); }
});

// Boy DP 20
cmd({ pattern: "boydp20", desc: "Send boy DP 20", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url20 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp20:", e); await reply("Failed to send image."); }
});

// Boy DP 21
cmd({ pattern: "boydp21", desc: "Send boy DP 21", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url21 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp21:", e); await reply("Failed to send image."); }
});

// Boy DP 22
cmd({ pattern: "boydp22", desc: "Send boy DP 22", category: "boydp", react: "👦", filename: __filename },
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, { image: { url: boyDpUrls.url22 }, mimetype: 'image/jpeg', caption }, { quoted: mek });
    } catch (e) { console.error("Error in boydp22:", e); await reply("Failed to send image."); }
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
