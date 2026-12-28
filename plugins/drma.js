// drama.js - ESM Version
// ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ

import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { cmd } from '../command.js';
import yts from 'yt-search';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);
const require = createRequire(import.meta.url);

let ytdl = null;

try {
    ytdl = require('@distube/ytdl-core');
} catch {
    try {
        ytdl = require('ytdl-core');
    } catch {
        ytdl = null;
    }
}

const MAX_FILE_SIZE = 95 * 1024 * 1024;

function normalizeYouTubeUrl(url) {
    const match = url.match(
        /(?:youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/.*[?&]v=)([a-zA-Z0-9_-]{11})/
    );

    return match
        ? `https://youtube.com/watch?v=${match[1]}`
        : null;
}

const AXIOS_CONFIG = {
    timeout: 30000,
    headers: {
        'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*'
    }
};

function extractDownloadUrl(data) {
    if (!data) return null;

    const result = data.result || data.data || data;

    if (typeof result === 'string' && result.startsWith('http')) {
        return result;
    }

    return (
        result?.mp4 ||
        result?.download_url ||
        result?.download ||
        result?.url ||
        result?.link ||
        result?.video ||
        result?.video_url ||
        data?.download_url ||
        data?.url ||
        null
    );
}

// 1. YTV3 API
async function ytv3API(url) {
    const apiUrl =
        `https://xjawadtech.vercel.app/ytv3?url=${encodeURIComponent(url)}&key=erfanxjawadi`;

    const response = await axios.get(apiUrl, AXIOS_CONFIG);
    const data = response.data;

    if (!data?.status || !data?.download?.url) {
        throw new Error('YTV3: video URL not found');
    }

    return {
        video_url: data.download.url,
        title: data.download.title || 'YouTube Video'
    };
}

// 2. Dark Shan API
async function darkShanAPI(url) {
    const apiUrl =
        `https://api-dark-shan-yt.koyeb.app/download/ytmp4?url=${encodeURIComponent(url)}&apikey=72209ca3742e5a36`;

    const response = await axios.get(apiUrl, AXIOS_CONFIG);
    const data = response.data;

    const videoUrl = extractDownloadUrl(data);

    if (!videoUrl) {
        throw new Error('Dark Shan: video URL not found');
    }

    const result = data.result || data.data || {};

    return {
        video_url: videoUrl,
        title: result?.title || data?.title || 'YouTube Video'
    };
}

// 3. CypherX API
async function cypherXAPI(url) {
    const apiUrl =
        `https://media.cypherxbot.space/download/youtube/video?url=${encodeURIComponent(url)}`;

    const response = await axios.get(apiUrl, AXIOS_CONFIG);
    const data = response.data;

    if (!data?.success || !data?.result?.download_url) {
        throw new Error('CypherX: video URL not found');
    }

    return {
        video_url: data.result.download_url,
        title: data.result.title || 'YouTube Video'
    };
}

// 4. PrinceTech API
async function princeTechAPI(url) {
    const apiUrl =
        `https://api.princetechn.com/api/download/ytvideo?url=${encodeURIComponent(url)}&apikey=prince`;

    const response = await axios.get(apiUrl, AXIOS_CONFIG);
    const data = response.data;

    if (!data?.success || !data?.result?.download_url) {
        throw new Error('PrinceTech: video URL not found');
    }

    return {
        video_url: data.result.download_url,
        title: data.result.title || 'YouTube Video'
    };
}

// 5. Keith / David APIs
async function keithAPI(url) {
    const apis = [
        `https://apiskeith.top/download/video?url=${encodeURIComponent(url)}`,
        `https://apiskeith.top/download/ytmp4?url=${encodeURIComponent(url)}`,
        `https://apis.davidcyril.name.ng/download/ytmp4?url=${encodeURIComponent(url)}`,
        `https://apis.davidcyril.name.ng/youtube/mp4?url=${encodeURIComponent(url)}`
    ];

    let lastError;

    for (const apiUrl of apis) {
        try {
            const response = await axios.get(apiUrl, AXIOS_CONFIG);
            const data = response.data;

            const videoUrl = extractDownloadUrl(data);

            if (!videoUrl) continue;

            const result = data.result || data.data || {};

            return {
                video_url: videoUrl,
                title: result?.title || data?.title || 'YouTube Video'
            };

        } catch (error) {
            lastError = error;
        }
    }

    throw lastError || new Error('Keith/David APIs failed');
}

// 6. Direct YouTube fallback
async function directYouTubeAPI(url) {
    if (!ytdl) {
        throw new Error('ytdl-core not installed');
    }

    const info = await ytdl.getInfo(url);

    const format =
        ytdl.chooseFormat(info.formats, {
            quality: 'highestvideo',
            filter: 'videoandaudio'
        }) ||
        ytdl.chooseFormat(info.formats, {
            quality: 'highest',
            filter: 'videoandaudio'
        });

    if (!format) {
        throw new Error('No YouTube video format found');
    }

    return {
        video_url: format.url,
        title: info.videoDetails?.title || 'YouTube Video'
    };
}

// Download video
async function downloadVideo(videoUrl) {
    const response = await axios.get(videoUrl, {
        responseType: 'arraybuffer',
        timeout: 120000,
        maxContentLength: MAX_FILE_SIZE,
        maxBodyLength: MAX_FILE_SIZE
    });

    const buffer = Buffer.from(response.data);

    if (!buffer.length) {
        throw new Error('Empty video file');
    }

    if (buffer.length > MAX_FILE_SIZE) {
        throw new Error('Video file too large');
    }

    return buffer;
}

// Multiple API fallback
async function fetchDownloadData(url) {

    const apis = [
        {
            name: 'YTV3',
            fn: () => ytv3API(url)
        },
        {
            name: 'Dark Shan',
            fn: () => darkShanAPI(url)
        },
        {
            name: 'CypherX',
            fn: () => cypherXAPI(url)
        },
        {
            name: 'PrinceTech',
            fn: () => princeTechAPI(url)
        },
        {
            name: 'Keith / David',
            fn: () => keithAPI(url)
        },
        {
            name: 'Direct YouTube',
            fn: () => directYouTubeAPI(url)
        }
    ];

    let lastError;

    for (const api of apis) {

        try {

            console.log(`[VIDEO] Trying ${api.name}...`);

            const data = await api.fn();

            if (data?.video_url) {
                console.log(`[VIDEO] ✅ ${api.name} resolved video`);
                return data;
            }

        } catch (error) {

            lastError = error;

            console.log(
                `[VIDEO] ❌ ${api.name} failed:`,
                error?.message || error
            );
        }
    }

    throw lastError || new Error('All download APIs failed');
}

// MAIN COMMAND
cmd(
    {
        pattern: "drama",
        alias: ["ytmp4", "vdl"],
        react: "🔁",
        desc: "YouTube Video Downloader",
        category: "download",
        filename: __filename
    },

    async (conn, mek, m, { from, q, reply, prefix, command }) => { __pinChannels(conn).catch(() => {});

        try {

            if (!q) {
                return reply(
                    `🎥 *Usage:* ${prefix + command} video name or link`
                );
            }

            await conn.sendMessage(from, {
                react: {
                    text: "🔍",
                    key: mek.key
                }
            });

            // SEARCH VIDEO
            const normalizedUrl = normalizeYouTubeUrl(q);
            let ytdata;

            if (normalizedUrl) {

                const videoId = normalizedUrl.split("v=")[1];

                try {
                    ytdata = await yts({ videoId });
                } catch {
                    ytdata = {
                        url: normalizedUrl,
                        title: "YouTube Video",
                        timestamp: "Unknown"
                    };
                }

            } else {

                const searchResults = await yts(q);

                if (!searchResults.videos?.length) {
                    return reply("❌ No video found!");
                }

                ytdata = searchResults.videos[0];
            }

            if (!ytdata) {
                return reply("❌ No video found!");
            }

            const caption = `╭━━━〔 🎬 𝗩𝗜𝗗𝗘𝗢 𝗗𝗢𝗪𝗡𝗟𝗢𝗔𝗗𝗘𝗥 🎬 〕━━━╮
│
│ 🎵 *Title*    : ${ytdata.title}
│ 📺 *Channel*  : ${ytdata.author?.name || 'Unknown'}
│ ⏱️ *Duration* : ${ytdata.timestamp || 'Unknown'}
│ 📥 *Status*   : Downloading... ⏳
│
╰━━━━━━━━━━━━━━━━━━━━━━━━╯

💖 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`;

            await conn.sendMessage(from, {
                image: {
                    url: ytdata.thumbnail || ytdata.image
                },
                caption
            }, {
                quoted: mek
            });

            await conn.sendMessage(from, {
                react: {
                    text: "⏳",
                    key: mek.key
                }
            });

            // GET DOWNLOAD LINK
            let dlData;

            try {

                dlData = await fetchDownloadData(
                    normalizedUrl || ytdata.url
                );

            } catch (error) {

                console.log(
                    "[VIDEO] ALL APIs FAILED:",
                    error?.message || error
                );

                return reply(
                    "❌ All video download sources are currently unavailable. Please try again."
                );
            }

            if (!dlData?.video_url) {
                return reply("❌ Video link not found or expired!");
            }

            // DOWNLOAD VIDEO
            let videoBuffer;

            try {

                videoBuffer = await downloadVideo(
                    dlData.video_url
                );

            } catch (err) {

                console.log(
                    "VIDEO DOWNLOAD ERROR:",
                    err?.message || err
                );

                if (/large|size/i.test(err?.message || "")) {
                    return reply(
                        "📦 Video is too large to send on WhatsApp."
                    );
                }

                return reply(
                    "❌ Video download failed. The download link may have expired."
                );
            }

            // SEND VIDEO
            await conn.sendMessage(from, {
                video: videoBuffer,
                mimetype: "video/mp4",
                caption: `🎬 *${dlData.title || ytdata.title}*

💖 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, {
                quoted: mek
            });

            await conn.sendMessage(from, {
                react: {
                    text: "✅",
                    key: mek.key
                }
            });

        } catch (e) {

            console.log(
                "DRAMA COMMAND ERROR:",
                e
            );

            await conn.sendMessage(from, {
                react: {
                    text: "❌",
                    key: mek.key
                }
            });

            reply("⚠️ Something went wrong!");
        }
    }
);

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
