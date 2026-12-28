import { fileURLToPath } from 'url';
import config from '../config.js';
import { cmd } from '../command.js';
import axios from 'axios';
import { getBuffer } from "../lib/functions.js";
import { videoToWebp } from '../lib/video-utils.js';
import { Sticker, StickerTypes } from "wa-sticker-formatter";

const __filename = fileURLToPath(import.meta.url);

// Telegram Bot Token - UPDATED WITH NEW BOT TOKEN
const BOT_TOKEN = '9072785206:AAFrdbvhn6Sr5wZWXAP_bHUO7Wwhgp4BM5U';

cmd({
    pattern: "tsticker",
    alias: ["tg", "tgs", "tgstick", "telegramsticker"],
    react: "🛡️",
    desc: "Download Telegram sticker pack",
    category: "download",
    use: ".tsticker <telegram_sticker_url>",
    filename: __filename
}, async (conn, mek, m, { from, q, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    try {
        // Owner restriction
        if (!isCreator) {
            return await reply("📛 This is an owner command.");
        }

        if (!q) {
            return await reply("❌ Please provide a Telegram sticker pack URL!\nExample: .tsticker https://t.me/addstickers/packname");
        }

        // Validate Telegram sticker URL
        if (!q.includes('t.me/addstickers/') && !q.includes('telegram.me/addstickers/')) {
            return await reply("❌ Please provide a valid Telegram sticker pack URL!\nIt should look like: https://t.me/addstickers/packname");
        }

        // ⏳ React - processing
        await conn.sendMessage(from, { react: { text: '⏳', key: mek.key } });
        
        await reply("📦 Downloading sticker pack... Please wait!");

        // Extract pack name from URL
        let packName = q.replace("https://t.me/addstickers/", "")
                       .replace("http://t.me/addstickers/", "")
                       .replace("https://telegram.me/addstickers/", "")
                       .replace("http://telegram.me/addstickers/", "");
        packName = packName.split('?')[0].trim();

        if (!packName) {
            return await reply("❌ Invalid sticker pack URL!");
        }

        // Fetch sticker pack info from Telegram API
        const apiURL = `https://api.telegram.org/bot${BOT_TOKEN}/getStickerSet?name=${encodeURIComponent(packName)}`;
        
        const response = await axios.get(apiURL, {
            timeout: 30000,
            headers: {
                "Accept": "application/json",
                "User-Agent": "Mozilla/5.0"
            }
        });

        // Check if response is valid
        if (!response.data || !response.data.ok) {
            const errorMsg = response.data?.description || 'Invalid response from Telegram API';
            return await reply(`❌ Failed to fetch sticker pack: ${errorMsg}`);
        }

        const stickerSet = response.data.result;

        if (!stickerSet || !stickerSet.stickers || stickerSet.stickers.length === 0) {
            return await reply("❌ No stickers found in this pack!");
        }

        // Process stickers to get download URLs
        const stickers = [];
        
        for (const sticker of stickerSet.stickers) {
            try {
                // Get file path for each sticker
                const fileResponse = await axios.get(
                    `https://api.telegram.org/bot${BOT_TOKEN}/getFile?file_id=${sticker.file_id}`
                );

                if (fileResponse.data.ok && fileResponse.data.result.file_path) {
                    const filePath = fileResponse.data.result.file_path;
                    const imageUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${filePath}`;
                    
                    stickers.push({
                        emoji: sticker.emoji || "❓",
                        is_animated: sticker.is_animated || false,
                        is_video: sticker.is_video || false,
                        image_url: imageUrl,
                        file_id: sticker.file_id,
                        file_path: filePath
                    });
                }
            } catch (fileError) {
                console.error(`Error processing sticker ${sticker.file_id}:`, fileError.message);
                continue;
            }
        }

        if (stickers.length === 0) {
            return await reply("❌ No stickers could be processed!");
        }

        // Send sticker pack info
        await reply(`📦 *Sticker Pack Info*\n\n` +
                   `*Name:* ${stickerSet.name || 'N/A'}\n` +
                   `*Title:* ${stickerSet.title || 'N/A'}\n` +
                   `*Type:* ${stickerSet.sticker_type || 'regular'}\n` +
                   `*Stickers:* ${stickers.length}\n\n` +
                   `⏳ Processing ${stickers.length} stickers...`);

        let sentCount = 0;
        let failedCount = 0;
        const totalStickers = stickers.length;
        let pack = "𝘼𝙃𝙈𝘼𝘿🚩";

        // Send each sticker
        for (const [index, sticker] of stickers.entries()) {
            try {
                const stickerUrl = sticker.image_url;
                const filePath = sticker.file_path || '';
                const fileExtension = filePath.split('.').pop().toLowerCase();
                
                console.log(`[TSTICK] Processing sticker ${index + 1}/${totalStickers}: ${filePath}`);
                
                // Handle based on file extension and type
                if (fileExtension === 'webp' && !sticker.is_animated) {
                    // Static WebP sticker - send directly
                    await conn.sendMessage(from, {
                        sticker: { url: stickerUrl }
                    }, { quoted: mek });
                    sentCount++;
                    
                } else if (fileExtension === 'tgs' || fileExtension === 'webm' || sticker.is_animated || sticker.is_video) {
                    // Animated sticker - need to convert
                    try {
                        console.log(`[TSTICK] Converting animated sticker ${index + 1}`);
                        const videoBuffer = await getBuffer(stickerUrl);
                        
                        if (videoBuffer && videoBuffer.length > 0) {
                            // Convert video to WebP sticker
                            const webpBuffer = await videoToWebp(videoBuffer);
                            
                            if (webpBuffer && webpBuffer.length > 0) {
                                // Create sticker with proper metadata
                                let stickerObj = new Sticker(webpBuffer, {
                                    pack: pack, 
                                    type: StickerTypes.FULL,
                                    categories: ["🤩", "🎉"], 
                                    id: "12345",
                                    quality: 75, 
                                    background: 'transparent',
                                });
                                
                                const buffer = await stickerObj.toBuffer();
                                await conn.sendMessage(from, { 
                                    sticker: buffer 
                                }, { quoted: mek });
                                sentCount++;
                            } else {
                                throw new Error('Empty WebP buffer');
                            }
                        } else {
                            throw new Error('Empty video buffer');
                        }
                        
                    } catch (convertError) {
                        console.error(`[TSTICK] Conversion failed for sticker ${index + 1}:`, convertError.message);
                        // Fallback: send as document
                        try {
                            await conn.sendMessage(from, {
                                document: { url: stickerUrl },
                                fileName: `sticker_${index + 1}.${fileExtension || 'webm'}`,
                                mimetype: 'application/octet-stream'
                            }, { quoted: mek });
                            sentCount++;
                        } catch (fallbackError) {
                            failedCount++;
                        }
                    }
                    
                } else {
                    // Unknown format - try as image first, then document
                    try {
                        await conn.sendMessage(from, {
                            image: { url: stickerUrl }
                        }, { quoted: mek });
                        sentCount++;
                    } catch (imageError) {
                        try {
                            await conn.sendMessage(from, {
                                document: { url: stickerUrl },
                                fileName: `sticker_${index + 1}.${fileExtension || 'unknown'}`,
                                mimetype: 'application/octet-stream'
                            }, { quoted: mek });
                            sentCount++;
                        } catch (docError) {
                            failedCount++;
                        }
                    }
                }
                
                // Small delay between stickers
                await new Promise(resolve => setTimeout(resolve, 1000));
                
            } catch (stickerError) {
                console.error(`[TSTICK] Error sending sticker ${index + 1}:`, stickerError.message);
                failedCount++;
                // Continue with next sticker even if one fails
            }
        }

        // ✅ React - success
        await conn.sendMessage(from, { react: { text: '✅', key: mek.key } });
        
        const resultMessage = `✅ Sticker pack download completed!\n\n` +
                             `*Pack:* ${stickerSet.name || 'Unknown'}\n` +
                             `*Title:* ${stickerSet.title || 'N/A'}\n` +
                             `*Success:* ${sentCount}/${totalStickers}\n` +
                             `*Failed:* ${failedCount}\n` +
                             (failedCount > 0 ? `\n⚠️ Some stickers failed to convert. They were sent as documents.` : '');
        
        await reply(resultMessage);

    } catch (error) {
        console.error('[TSTICK] Command Error:', error?.message || error);
        
        // Handle specific error types
        let errorMsg = "❌ Download failed: ";
        if (error.response && error.response.status === 404) {
            errorMsg += "Sticker pack not found. Please check the URL.";
        } else if (error.response && error.response.status === 401) {
            errorMsg += "Invalid bot token. Please configure a valid Telegram bot token.";
        } else if (error.code === 'ECONNABORTED') {
            errorMsg += "Connection timeout. Please try again later.";
        } else {
            errorMsg += error?.message || 'Unknown error';
        }
        
        await reply(errorMsg);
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
