import { cmd } from '../command.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// Girl DP URLs object
const girlDpUrls = {
    url1: 'https://files.catbox.moe/yrv3t8.jpg',
    url2: 'https://files.catbox.moe/mgxcmh.jpg',
    url3: 'https://files.catbox.moe/57p7bs.jpg',
    url4: 'https://files.catbox.moe/ct3x5i.jpg',
    url5: 'https://files.catbox.moe/i32r8e.jpg',
    url6: 'https://files.catbox.moe/9vx3oh.jpg',
    url7: 'https://files.catbox.moe/tvy3fg.jpg',
    url8: 'https://files.catbox.moe/wt1017.jpg',
    url9: 'https://files.catbox.moe/3fklx4.jpg',
    url10: 'https://files.catbox.moe/blfy4i.jpg',
    url11: 'https://files.catbox.moe/kafz5k.jpg',
    url12: 'https://files.catbox.moe/rrb30k.jpg',
    url13: 'https://files.catbox.moe/5vb4n9.jpg',
    url14: 'https://files.catbox.moe/57p7bs.jpg',
    url15: 'https://files.catbox.moe/6f6qob.jpg',
    url16: 'https://files.catbox.moe/48itao.jpg',
    url17: 'https://files.catbox.moe/dsqk27.jpg',
    url18: 'https://files.catbox.moe/1uygix.jpg',
    url19: 'https://files.catbox.moe/80r3n0.jpg',
    url20: 'https://files.catbox.moe/ieyqak.jpg',
    url21: 'https://files.catbox.moe/c9bi22.webp',
    url22: 'https://files.catbox.moe/a0vrdt.jpg'
};

const caption = `*_ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ_*`;

// Helper to get mimetype
function getMime(url) {
    return url.endsWith('.webp') ? 'image/webp' : 'image/jpeg';
}

// Girl DP Command 1
cmd({
    pattern: "girldp1",
    desc: "Send girl DP 1",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url1 },
            mimetype: getMime(girlDpUrls.url1),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp1 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 2
cmd({
    pattern: "girldp2",
    desc: "Send girl DP 2",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url2 },
            mimetype: getMime(girlDpUrls.url2),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp2 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 3
cmd({
    pattern: "girldp3",
    desc: "Send girl DP 3",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url3 },
            mimetype: getMime(girlDpUrls.url3),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp3 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 4
cmd({
    pattern: "girldp4",
    desc: "Send girl DP 4",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url4 },
            mimetype: getMime(girlDpUrls.url4),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp4 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 5
cmd({
    pattern: "girldp5",
    desc: "Send girl DP 5",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url5 },
            mimetype: getMime(girlDpUrls.url5),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp5 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 6
cmd({
    pattern: "girldp6",
    desc: "Send girl DP 6",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url6 },
            mimetype: getMime(girlDpUrls.url6),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp6 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 7
cmd({
    pattern: "girldp7",
    desc: "Send girl DP 7",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url7 },
            mimetype: getMime(girlDpUrls.url7),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp7 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 8
cmd({
    pattern: "girldp8",
    desc: "Send girl DP 8",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url8 },
            mimetype: getMime(girlDpUrls.url8),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp8 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 9
cmd({
    pattern: "girldp9",
    desc: "Send girl DP 9",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url9 },
            mimetype: getMime(girlDpUrls.url9),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp9 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 10
cmd({
    pattern: "girldp10",
    desc: "Send girl DP 10",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url10 },
            mimetype: getMime(girlDpUrls.url10),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp10 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 11
cmd({
    pattern: "girldp11",
    desc: "Send girl DP 11",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url11 },
            mimetype: getMime(girlDpUrls.url11),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp11 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 12
cmd({
    pattern: "girldp12",
    desc: "Send girl DP 12",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url12 },
            mimetype: getMime(girlDpUrls.url12),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp12 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 13
cmd({
    pattern: "girldp13",
    desc: "Send girl DP 13",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url13 },
            mimetype: getMime(girlDpUrls.url13),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp13 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 14
cmd({
    pattern: "girldp14",
    desc: "Send girl DP 14",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url14 },
            mimetype: getMime(girlDpUrls.url14),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp14 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 15
cmd({
    pattern: "girldp15",
    desc: "Send girl DP 15",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url15 },
            mimetype: getMime(girlDpUrls.url15),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp15 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 16
cmd({
    pattern: "girldp16",
    desc: "Send girl DP 16",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url16 },
            mimetype: getMime(girlDpUrls.url16),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp16 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 17
cmd({
    pattern: "girldp17",
    desc: "Send girl DP 17",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url17 },
            mimetype: getMime(girlDpUrls.url17),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp17 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 18
cmd({
    pattern: "girldp18",
    desc: "Send girl DP 18",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url18 },
            mimetype: getMime(girlDpUrls.url18),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp18 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 19
cmd({
    pattern: "girldp19",
    desc: "Send girl DP 19",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url19 },
            mimetype: getMime(girlDpUrls.url19),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp19 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 20
cmd({
    pattern: "girldp20",
    desc: "Send girl DP 20",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url20 },
            mimetype: getMime(girlDpUrls.url20),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp20 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 21
cmd({
    pattern: "girldp21",
    desc: "Send girl DP 21",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url21 },
            mimetype: getMime(girlDpUrls.url21),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp21 command:", e);
        await reply("Failed to send image. Please try again.");
    }
});

// Girl DP Command 22
cmd({
    pattern: "girldp22",
    desc: "Send girl DP 22",
    category: "girldp",
    react: "🌸",
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        await conn.sendMessage(from, {
            image: { url: girlDpUrls.url22 },
            mimetype: getMime(girlDpUrls.url22),
            caption: caption
        }, { quoted: mek });
    } catch (e) {
        console.error("Error in girldp22 command:", e);
        await reply("Failed to send image. Please try again.");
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
