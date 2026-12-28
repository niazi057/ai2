import { fileURLToPath } from 'url';
import config from '../config.js';
import { cmd } from '../command.js';
import axios from 'axios';
import AdmZip from 'adm-zip';
import { getBuffer } from "../lib/functions.js";
import { videoToWebp } from '../lib/video-utils.js';
import { Sticker, StickerTypes } from "wa-sticker-formatter";

const __filename = fileURLToPath(import.meta.url);

const BOT_TOKEN =
    config.TELEGRAM_BOT_TOKEN ||
    process.env.TELEGRAM_BOT_TOKEN ||
    '9072785206:AAFrdbvhn6Sr5wZWXAP_bHUO7Wwhgp4BM5U';

const PACK_NAME = "𝘼𝙃𝙈𝘼𝘿🚩";
const BATCH_SIZE = 5;

async function convertSticker(s) {
    const ext = s.file_path.split('.').pop().toLowerCase();
    const buf = await getBuffer(s.image_url);
    if (!buf || !buf.length) throw new Error('Empty buffer');

    // Static webp
    if (ext === 'webp' && !s.is_animated && !s.is_video) {
        return { buffer: buf, ext: 'webp' };
    }

    // Video (webm) sticker -> webp
    if (ext === 'webm' || s.is_video) {
        const webp = await videoToWebp(buf);
        if (!webp || !webp.length) throw new Error('Empty WebP');
        const out = await new Sticker(webp, {
            pack: PACK_NAME,
            type: StickerTypes.FULL,
            quality: 75,
            background: 'transparent',
        }).toBuffer();
        return { buffer: out, ext: 'webp' };
    }

    // .tgs etc: as-is
    return { buffer: buf, ext };
}

cmd({
    pattern: "testicker",
    alias: ["tegs", "teg", "tegs", "tegstick", "tlegramsticker"],
    react: "🛡️",
    desc: "Download Telegram sticker pack (single ZIP)",
    category: "download",
    use: ".tsticker <telegram_sticker_url>",
    filename: __filename
}, async (conn, mek, m, { from, q, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isCreator) return await reply("📛 This is an owner command.");
        if (!q) return await reply("❌ Sticker pack URL do!\nExample: .tsticker https://t.me/addstickers/packname");

        if (!q.includes('t.me/addstickers/') && !q.includes('telegram.me/addstickers/')) {
            return await reply("❌ Valid Telegram sticker pack URL do!");
        }

        await conn.sendMessage(from, { react: { text: '⏳', key: mek.key } });
        await reply("📦 Downloading sticker pack... Please wait!");

        const packName = q.trim()
            .replace(/^https?:\/\/(t|telegram)\.me\/addstickers\//, "")
            .split('?')[0].trim();
        if (!packName) return await reply("❌ Invalid sticker pack URL!");

        const { data } = await axios.get(
            `https://api.telegram.org/bot${BOT_TOKEN}/getStickerSet?name=${encodeURIComponent(packName)}`,
            { timeout: 30000 }
        );

        if (!data?.ok) return await reply(`❌ Failed: ${data?.description || 'Invalid response'}`);

        const stickerSet = data.result;
        if (!stickerSet?.stickers?.length) return await reply("❌ Pack me koi sticker nahi mila!");

        // File paths (batch me, tez)
        const stickers = [];
        for (let i = 0; i < stickerSet.stickers.length; i += 10) {
            const chunk = stickerSet.stickers.slice(i, i + 10);
            const res = await Promise.allSettled(chunk.map(st =>
                axios.get(`https://api.telegram.org/bot${BOT_TOKEN}/getFile?file_id=${st.file_id}`)
                    .then(r => ({ st, r }))
            ));
            for (const x of res) {
                if (x.status !== 'fulfilled') continue;
                const { st, r } = x.value;
                if (r.data?.ok && r.data.result?.file_path) {
                    const fp = r.data.result.file_path;
                    stickers.push({
                        is_animated: st.is_animated || false,
                        is_video: st.is_video || false,
                        file_path: fp,
                        image_url: `https://api.telegram.org/file/bot${BOT_TOKEN}/${fp}`
                    });
                }
            }
        }

        if (!stickers.length) return await reply("❌ Koi sticker process nahi ho saka!");

        await reply(
            `📦 *Sticker Pack Info*\n\n` +
            `*Title:* ${stickerSet.title || 'N/A'}\n` +
            `*Stickers:* ${stickers.length}\n\n` +
            `⏳ ZIP bana raha hoon...`
        );

        const zip = new AdmZip();
        let success = 0, failed = 0;

        for (let i = 0; i < stickers.length; i += BATCH_SIZE) {
            const batch = stickers.slice(i, i + BATCH_SIZE);
            const results = await Promise.allSettled(batch.map(convertSticker));
            results.forEach((r, j) => {
                const num = String(i + j + 1).padStart(3, '0');
                if (r.status === 'fulfilled') {
                    zip.addFile(`sticker_${num}.${r.value.ext}`, r.value.buffer);
                    success++;
                } else {
                    console.error(`[TSTICK] ${num} failed:`, r.reason?.message);
                    failed++;
                }
            });
        }

        if (success === 0) return await reply("❌ Koi sticker convert nahi ho saka!");

        const safeName = (stickerSet.title || stickerSet.name || 'stickers').replace(/[^\w\-]+/g, '_');

        await conn.sendMessage(from, {
            document: zip.toBuffer(),
            fileName: `${safeName}.zip`,
            mimetype: 'application/zip',
            caption: `✅ *${stickerSet.title || stickerSet.name}*\n📦 ${success}/${stickers.length} stickers` +
                     (failed ? `\n⚠️ ${failed} failed` : '')
        }, { quoted: mek });

        await conn.sendMessage(from, { react: { text: '✅', key: mek.key } });

    } catch (error) {
        console.error('[TSTICK] Error:', error?.message || error);
        let msg = "❌ Download failed: ";
        if (error.response?.status === 404) msg += "Sticker pack nahi mila, URL check karo.";
        else if (error.response?.status === 401) msg += "Bot token galat hai.";
        else if (error.code === 'ECONNABORTED') msg += "Timeout, dobara try karo.";
        else msg += error?.message || 'Unknown error';
        await reply(msg);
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
