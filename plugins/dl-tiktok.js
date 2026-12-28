import axios from "axios";
import { cmd } from "../command.js";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// 🔑 TWO APIs — Ahmad (primary) + Ahmad (fallback)
const QADEER_API = 'https://qadeer-xtech-apis.vercel.app/download/tiktok/video';
const JAWAD_API  = 'https://jawad-tech.vercel.app/download/tiktok';
const TIMEOUT    = 60000;

// ============ GENERIC HELPERS (Ahmad — unchanged) ============
async function fetchTikTok(url) {
    const apiUrl = `${JAWAD_API}?url=${encodeURIComponent(url)}`;
    const { data } = await axios.get(apiUrl, {
        timeout: TIMEOUT,
        validateStatus: () => true,
        headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    return data;
}

function pickVideoUrl(data) {
    if (!data) return null;
    if (typeof data === 'string' && data.startsWith('http')) return data;

    const flatKeys = [
        'downloadUrl', 'videoUrl', 'video', 'url', 'play', 'hd', 'sd',
        'nowm', 'wm', 'noWatermark', 'watermark'
    ];
    for (const k of flatKeys) {
        if (typeof data[k] === 'string' && data[k].startsWith('http')) return data[k];
    }

    const nested = [data.result, data.data, data.video, data.videos];
    for (const obj of nested) {
        if (!obj) continue;
        if (typeof obj === 'string' && obj.startsWith('http')) return obj;

        for (const k of flatKeys) {
            if (typeof obj[k] === 'string' && obj[k].startsWith('http')) return obj[k];
        }

        const arr = obj.urls || obj.links || obj.downloads || (Array.isArray(obj) ? obj : null);
        if (Array.isArray(arr) && arr.length) {
            const first = arr.find(v => typeof v === 'string' && v.startsWith('http'))
                || arr.find(v => v && typeof v.url === 'string');
            if (typeof first === 'string') return first;
            if (first?.url) return first.url;
        }
    }
    return null;
}

function pickMeta(data) {
    const m =
        data?.metadata ||
        data?.result?.metadata ||
        data?.data?.metadata ||
        data?.info ||
        data?.result?.info ||
        {};
    return {
        title: m.title || data?.title || 'TikTok Video',
        author:
            m.author?.nickname ||
            (typeof m.author === 'string' ? m.author : null) ||
            m.author?.name ||
            m.author ||
            data?.author ||
            'Unknown',
        username:
            (m.author?.username || m.username || data?.username || 'unknown')
                .toString()
                .replace(/^@/, ''),
        region: m.region || data?.region || 'Unknown',
        duration: m.duration || data?.duration || null,
        stats: m.stats || m.statistics || data?.stats || null,
        music: m.music || data?.music || null,
        published: m.published || m.create_time || data?.published || null
    };
}

// ============ NEW: Ahmad API helper ============
async function fetchQadeer(url) {
    const { data } = await axios.get(QADEER_API, {
        params: { url },
        timeout: TIMEOUT,
        validateStatus: () => true,
        headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    return data;
}

// Normalize Ahmad response → same shape as pickMeta expects
function normalizeQadeer(data) {
    if (!data?.status || !data?.result) return null;
    const r = data.result;
    return {
        title: r.title || 'TikTok Video',
        author: r.author?.nickname || r.author?.username || 'Unknown',
        username: (r.author?.username || 'unknown').replace(/^@/, ''),
        region: 'Unknown',
        duration: r.duration || null,
        stats: r.stats || null,
        music: r.music_info
            ? { title: r.music_info.title, author: r.music_info.author }
            : null,
        published: null,
        _videoUrl: r.no_watermark || r.hd || r.watermark,
        _hdUrl: r.hd || r.no_watermark || r.watermark
    };
}

// ============ DUAL-FETCH: Ahmad first → Ahmad fallback ============
// Returns { meta, videoUrl, hdUrl, source }
async function fetchDual(url, preferHd = false) {
    // 1️⃣ Try Ahmad
    try {
        const q = await fetchQadeer(url);
        const norm = normalizeQadeer(q);
        if (norm) {
            const vurl = preferHd ? norm._hdUrl : norm._videoUrl;
            if (vurl) {
                console.log('✅ TikTok via Ahmad');
                return {
                    meta: norm,
                    videoUrl: vurl,
                    hdUrl: norm._hdUrl,
                    source: 'Ahmad'
                };
            }
        }
        console.log('⚠️ Ahmad returned no video URL — falling back to Ahmad');
    } catch (e) {
        console.log('⚠️ Ahmad failed:', e.message, '— falling back to Ahmad');
    }

    // 2️⃣ Fallback: Ahmad (original)
    const j = await fetchTikTok(url);
    if (j?.status === false) {
        throw new Error(j?.error || j?.message || 'Both APIs failed');
    }
    const vurl = pickVideoUrl(j);
    if (!vurl) throw new Error('Both APIs returned no video URL');

    console.log('✅ TikTok via Ahmad (fallback)');
    return {
        meta: pickMeta(j),
        videoUrl: vurl,
        hdUrl: vurl,
        source: 'Ahmad'
    };
}

// ============ SHARED SENDER (buffer → URL fallback) ============
async function sendVideo(conn, from, mek, videoUrl, username, caption) {
    let sent = false;
    try {
        const file = await axios.get(videoUrl, {
            responseType: 'arraybuffer',
            timeout: 120000,
            maxContentLength: 200 * 1024 * 1024,
            headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': '*/*' }
        });
        const buffer = Buffer.from(file.data);
        if (buffer.length > 1000) {
            await conn.sendMessage(from, {
                video: buffer,
                mimetype: 'video/mp4',
                fileName: `tiktok_${username}.mp4`,
                caption
            }, { quoted: mek });
            sent = true;
        }
    } catch (_) {}

    if (!sent) {
        await conn.sendMessage(from, {
            video: { url: videoUrl },
            mimetype: 'video/mp4',
            caption
        }, { quoted: mek });
    }
}

// ============ MAIN TIKTOK COMMAND (dual API) ============
cmd({
    pattern: "tiktok",
    alias: ["tt", "ttdl"],
    desc: "Download TikTok video (Ahmad → Ahmad fallback)",
    category: "download",
    react: "🎵",
    filename: __filename
}, async (conn, mek, m, { from, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!q) return await reply("🎯 Please provide a valid TikTok link!\n\nExample:\n.tt https://vm.tiktok.com/xxxx");

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });

        let result;
        try {
            result = await fetchDual(q.trim(), false);
        } catch (err) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ API error: ${err?.message || err}`);
        }

        const { meta, videoUrl, source } = result;

        const caption =
`🎵 *${meta.title}*

👤 *Author:* ${meta.author}
📱 *Username:* @${meta.username}
🌍 *Region:* ${meta.region}
🕒 *Duration:* ${meta.duration ? meta.duration + 's' : 'N/A'}
🔗 *Source:* ${source}

> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`;

        await sendVideo(conn, from, mek, videoUrl, meta.username, caption);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

    } catch (e) {
        console.error("Error in .tiktok:", e);
        try { await conn.sendMessage(from, { react: { text: '❌', key: m.key } }); } catch (_) {}
        await reply(`❌ Error: ${e?.message || e}`);
    }
});

// ============ TIKTOK2 (dual API + HD prefer + detailed) ============
cmd({
    pattern: "tiktok2",
    alias: ["tt2", "ttdl2"],
    desc: "Download TikTok video HD with detailed info (dual API)",
    category: "download",
    react: "🎬",
    filename: __filename
}, async (conn, mek, m, { from, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!q) return await reply("🎯 Please provide a valid TikTok link!\n\nExample:\n.tt2 https://vm.tiktok.com/xxxx");

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });

        let result;
        try {
            result = await fetchDual(q.trim(), true); // prefer HD
        } catch (err) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ API error: ${err?.message || err}`);
        }

        const { meta, videoUrl, source } = result;
        const s = meta.stats || {};

        const caption =
`🎵 *${meta.title}*

👤 *Author:* ${meta.author}
📱 *Username:* @${meta.username}
🌍 *Region:* ${meta.region}
🕒 *Duration:* ${meta.duration ? meta.duration + 's' : 'N/A'}
🎵 *Music:* ${meta.music?.title || 'N/A'}
💿 *By:* ${meta.music?.author || 'N/A'}

${s.plays || s.views || s.likes || s.shares || s.comments ? `📊 *Stats:*
   • Plays     : ${(s.plays ?? s.views)?.toLocaleString?.() ?? (s.plays ?? s.views ?? '—')}
   • Likes     : ${s.likes?.toLocaleString?.() ?? (s.likes ?? '—')}
   • Shares    : ${s.shares?.toLocaleString?.() ?? (s.shares ?? '—')}
   • Comments  : ${s.comments?.toLocaleString?.() ?? (s.comments ?? '—')}
   • Downloads : ${s.downloads?.toLocaleString?.() ?? (s.downloads ?? '—')}
` : ''}
🔗 *Source:* ${source}

✨ *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`;

        await sendVideo(conn, from, mek, videoUrl, meta.username, caption);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

    } catch (e) {
        console.error("Error in .tiktok2:", e);
        try { await conn.sendMessage(from, { react: { text: '❌', key: m.key } }); } catch (_) {}
        await reply(`❌ Error: ${e?.message || e}`);
    }
});

// ============ TIKTOK HD (tt3) — UNCHANGED (Ahmad only) ============
cmd({
    pattern: "tiktok3",
    alias: ["tt3", "ttdl3"],
    desc: "Download HD TikTok video (Ahmad only)",
    category: "download",
    react: "🎬",
    filename: __filename
}, async (conn, mek, m, { from, q, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!q) return await reply("🎯 Please provide a valid TikTok link!\n\nExample:\n.tt3 https://vm.tiktok.com/xxxx");

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });

        let data;
        try {
            data = await fetchTikTok(q.trim());
        } catch (err) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ API error: ${err?.message || err}`);
        }

        if (data?.status === false) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ ${data?.error || data?.message || 'API returned error'}`);
        }

        const videoUrl = pickVideoUrl(data);
        if (!videoUrl) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ No video URL in API response.`);
        }

        const meta = pickMeta(data);
        const s = meta.stats || {};

        const caption = `
🎬 *${meta.title}*

👤 *Author:* ${meta.author}
📱 *Username:* @${meta.username}
🎵 *Music:* ${meta.music?.title || 'N/A'}
💿 *By:* ${meta.music?.author || 'N/A'}

📊 *Stats:*
   • Views: ${s.views ?? '—'}
   • Likes: ${s.likes ?? '—'}
   • Shares: ${s.shares ?? '—'}
   • Comments: ${s.comments ?? '—'}
   • Downloads: ${s.downloads ?? '—'}

🌍 *Region:* ${meta.region}
🕒 *Duration:* ${meta.duration ? meta.duration + 's' : 'N/A'}
📅 *Published:* ${meta.published || 'N/A'}

✨ *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*
        `.trim();

        await sendVideo(conn, from, mek, videoUrl, meta.username, caption);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

    } catch (e) {
        console.error("Error in .tiktok3:", e);
        try { await conn.sendMessage(from, { react: { text: '❌', key: m.key } }); } catch (_) {}
        await reply(`❌ Error: ${e?.message || e}`);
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
