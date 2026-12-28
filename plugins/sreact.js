import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import fs from 'fs-extra';
import path from 'path';
import {
    downloadContentFromMessage,
    jidNormalizedUser,
    generateWAMessageFromContent,
    generateMessageIDV2
} from '@whiskeysockets/baileys';

const __filename = fileURLToPath(import.meta.url);

const STICKERS_DIR = path.join(process.cwd(), 'data', 'saved_stickers');
const STORE_FILE = path.join(process.cwd(), 'data', 'saved_stickers.json');
const MAX_STICKER_BYTES = 1 * 1024 * 1024;
const RS_COOLDOWN_MS = 5 * 60 * 1000;

fs.ensureDirSync(STICKERS_DIR);

function loadSavedStickers() {
    try {
        if (fs.existsSync(STORE_FILE)) {
            return JSON.parse(fs.readFileSync(STORE_FILE, 'utf8')) || { sticker: null };
        }
    } catch (_) {}
    return { sticker: null };
}

function persistStickers(store) {
    try {
        fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2));
    } catch (_) {}
}

function removeStickerFile(sticker) {
    if (sticker?.localFile) {
        try { fs.removeSync(path.join(STICKERS_DIR, sticker.localFile)); } catch (_) {}
    }
}

function streamToBuffer(stream) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        stream.on('data', (c) => chunks.push(c));
        stream.on('end', () => resolve(Buffer.concat(chunks)));
        stream.on('error', reject);
    });
}

function toBase64(data) {
    if (!data) return '';
    if (Buffer.isBuffer(data)) return data.toString('base64');
    if (data instanceof Uint8Array) return Buffer.from(data).toString('base64');
    return '';
}

function ensureBuffer(data) {
    if (!data) return Buffer.alloc(0);
    if (Buffer.isBuffer(data)) return data;
    if (typeof data === 'string') {
        try { return Buffer.from(data, 'base64'); } catch (_) { return Buffer.alloc(0); }
    }
    if (data instanceof Uint8Array) return Buffer.from(data);
    return Buffer.alloc(0);
}

function formatCooldown(ms) {
    const totalSec = Math.ceil(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

cmd({
    pattern: "sts",
    alias: ["savesticker", "ss"],
    desc: "Save a sticker (max 1 MB)",
    category: "utility",
    react: "💾",
    filename: __filename
}, async (sock, msg, m, { from, reply, isCreator }) => { __pinChannels(sock).catch(() => {});
    if (!isCreator) return reply("*📛 ᴛʜɪs ɪs ᴀʜᴍᴀᴅ ʜᴀssᴀɴ's ᴄᴏᴍᴍᴀɴᴅ.*");

    try {
        const store = loadSavedStickers();

        let quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        if (quoted?.ephemeralMessage?.message) quoted = quoted.ephemeralMessage.message;
        if (quoted?.viewOnceMessage?.message) quoted = quoted.viewOnceMessage.message;
        if (quoted?.viewOnceMessageV2?.message) quoted = quoted.viewOnceMessageV2.message;

        const targetSticker = quoted?.stickerMessage || msg.message?.stickerMessage;

        if (!targetSticker) {
            return await sock.sendMessage(from, {
                text: `💾 *sᴀᴠᴇ sᴛɪᴄᴋᴇʀ*\n\n📌 ʀᴇᴘʟʏ ᴛᴏ ᴀɴʏ sᴛɪᴄᴋᴇʀ\n💾 ᴛʏᴘᴇ: *.sts*\n📦 ᴍᴀx: 1 ᴍʙ\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        const declaredSize = targetSticker.fileLength ? Number(targetSticker.fileLength) : 0;

        await sock.sendMessage(from, { react: { text: '⏳', key: msg.key } }).catch(() => {});

        let stickerBuffer = null;
        try {
            const stream = await downloadContentFromMessage(targetSticker, 'sticker');
            stickerBuffer = await streamToBuffer(stream);
        } catch (dlErr) {
            console.warn('[StickerDownload Warning]:', dlErr.message);
            return await sock.sendMessage(from, { react: { text: '❌', key: msg.key } }).catch(() => {});
        }

        const actualSize = stickerBuffer?.length || declaredSize;

        if (actualSize > MAX_STICKER_BYTES) {
            return await sock.sendMessage(from, {
                text: `❌ *sᴛɪᴄᴋᴇʀ ᴛᴏᴏ ʙɪɢ*\n\n📦 sɪᴢᴇ: ${(actualSize / 1024 / 1024).toFixed(2)} ᴍʙ\n📏 ᴍᴀx: 1 ᴍʙ\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        if (store.sticker) {
            removeStickerFile(store.sticker);
            store.sticker = null;
        }

        const localFileName = `stk_${Date.now()}.webp`;
        const localFilePath = path.join(STICKERS_DIR, localFileName);

        try { await fs.writeFile(localFilePath, stickerBuffer); } catch (_) {}

        store.sticker = {
            url: targetSticker.url || '',
            fileSha256: toBase64(targetSticker.fileSha256),
            fileEncSha256: toBase64(targetSticker.fileEncSha256),
            mediaKey: toBase64(targetSticker.mediaKey),
            fileLength: actualSize,
            height: 512,
            width: 512,
            mimetype: targetSticker.mimetype || 'image/webp',
            directPath: targetSticker.directPath || '',
            isAnimated: !!targetSticker.isAnimated,
            isAvatar: !!targetSticker.isAvatar,
            isLottie: !!targetSticker.isLottie,
            savedAt: Date.now(),
            lastUsedAt: 0,
            localFile: localFileName,
            savedByPushName: msg.pushName || ''
        };

        persistStickers(store);

        await sock.sendMessage(from, { react: { text: '✅', key: msg.key } }).catch(() => {});

        return await sock.sendMessage(from, {
            text: `✅ *sᴛɪᴄᴋᴇʀ sᴀᴠᴇᴅ*\n\n📦 sɪᴢᴇ: ${(actualSize / 1024).toFixed(1)} ᴋʙ\n\n⚡ *ʜᴏᴡ ᴛᴏ ᴜsᴇ .rs*\n📌 ʀᴇᴘʟʏ ᴛᴏ ᴀɴʏ ᴍᴇssᴀɢᴇ, ᴛʜᴇɴ:\n\n• *.rs* → 20 ʀᴇᴀᴄᴛɪᴏɴs (ᴅᴇꜰᴀᴜʟᴛ)\n• *.rs 10* → 10 ʀᴇᴀᴄᴛɪᴏɴs\n• *.rs 1* → 1 ʀᴇᴀᴄᴛɪᴏɴ\n\n📏 ʀᴀɴɢᴇ: 1 – 20\n⏳ ᴄᴏᴏʟᴅᴏᴡɴ: 5 ᴍɪɴ ʙᴇᴛᴡᴇᴇɴ ᴜsᴇs\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
        }, { quoted: msg });

    } catch (e) {
        console.error('[saveStickerCommand Error]:', e);
        return await sock.sendMessage(from, {
            text: `❌ *ᴇʀʀᴏʀ*\n\n${e.message || 'ᴜɴᴋɴᴏᴡɴ ᴇʀʀᴏʀ'}\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
        }, { quoted: msg });
    }
});

cmd({
    pattern: "rs",
    alias: ["sreact", "stickerreaction"],
    desc: "React with saved sticker",
    category: "utility",
    react: "⚡",
    filename: __filename
}, async (sock, msg, m, { from, args, reply, isCreator }) => { __pinChannels(sock).catch(() => {});
    if (!isCreator) return reply("*📛 ᴛʜɪs ɪs ᴀʜᴍᴀᴅ ʜᴀssᴀɴ's ᴄᴏᴍᴍᴀɴᴅ.*");

    try {
        const rawArgs = (args || []).map(a => String(a).trim()).filter(Boolean);
        const contextInfo = msg.message?.extendedTextMessage?.contextInfo;
        const stanzaId = contextInfo?.stanzaId;
        const participant = contextInfo?.participant;
        const quotedMsgContent = contextInfo?.quotedMessage;

        if (!stanzaId) {
            return await sock.sendMessage(from, {
                text: `⚡ *sᴛɪᴄᴋᴇʀ ʀᴇᴀᴄᴛɪᴏɴ*\n\n⚠️ ʀᴇᴘʟʏ ᴛᴏ ᴀ ᴍᴇssᴀɢᴇ ꜰɪʀsᴛ\n⚡ ᴅᴇꜰᴀᴜʟᴛ: *.rs* → 20x\n⚡ ᴄᴜsᴛᴏᴍ: *.rs 1* → 1x\n⚡ ʀᴀɴɢᴇ: 1 – 20\n⏳ ᴄᴏᴏʟᴅᴏᴡɴ: 5 ᴍɪɴ\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        if (quotedMsgContent?.stickerMessage) {
            return await sock.sendMessage(from, {
                text: `⚠️ *ɪɴᴠᴀʟɪᴅ ᴛᴀʀɢᴇᴛ*\n\n📌 ʏᴏᴜ ʀᴇᴘʟɪᴇᴅ ᴛᴏ ᴀ sᴛɪᴄᴋᴇʀ.\n💡 ʀᴇᴘʟʏ ᴛᴏ ᴀ *ɴᴏʀᴍᴀʟ ᴍᴇssᴀɢᴇ* ɪɴsᴛᴇᴀᴅ.\n\n⚡ ᴜsᴀɢᴇ: *.rs* / *.rs 10* / *.rs 1*\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        let count = 20;

        for (const arg of rawArgs) {
            const num = parseInt(arg, 10);
            if (!isNaN(num) && num > 0) count = num;
        }

        if (count < 1) count = 1;
        if (count > 20) count = 20;

        const isGroup = from.endsWith('@g.us');
        const myJid = sock.user?.id ? jidNormalizedUser(sock.user.id) : '';
        const myLid = sock.user?.lid ? jidNormalizedUser(sock.user.lid) : '';
        const quotedNorm = participant ? jidNormalizedUser(participant) : '';

        let isFromMe = false;
        if (quotedNorm) {
            if (quotedNorm === myJid || quotedNorm === myLid) isFromMe = true;
        } else if (!isGroup && msg.key.fromMe) {
            isFromMe = true;
        }

        const store = loadSavedStickers();
        const s = store.sticker;
        if (!s) {
            return await sock.sendMessage(from, {
                text: `⚠️ *ɴᴏ sᴛɪᴄᴋᴇʀ sᴀᴠᴇᴅ*\n\n📭 ᴇᴍᴘᴛʏ\n💾 ʀᴇᴘʟʏ sᴛɪᴄᴋᴇʀ ᴡɪᴛʜ *.sts*\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        const lastUsedAt = s.lastUsedAt || 0;
        const elapsed = Date.now() - lastUsedAt;

        if (lastUsedAt > 0 && elapsed < RS_COOLDOWN_MS) {
            const remaining = RS_COOLDOWN_MS - elapsed;
            return await sock.sendMessage(from, {
                text: `⏳ *ᴄᴏᴏʟᴅᴏᴡɴ ᴀᴄᴛɪᴠᴇ*\n\nᴡᴀɪᴛ *${formatCooldown(remaining)}* ʙᴇꜰᴏʀᴇ ᴜsɪɴɢ *.rs* ᴀɢᴀɪɴ.\n\n📌 ᴄᴏᴏʟᴅᴏᴡɴ: 5 ᴍɪɴᴜᴛᴇs ʙᴇᴛᴡᴇᴇɴ ʀᴇᴀᴄᴛɪᴏɴs\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
            }, { quoted: msg });
        }

        const poolPayload = {
            url: s.url || '',
            fileSha256: ensureBuffer(s.fileSha256),
            fileEncSha256: ensureBuffer(s.fileEncSha256),
            mediaKey: ensureBuffer(s.mediaKey),
            fileLength: s.fileLength || 134248,
            height: 512,
            width: 512,
            mimetype: s.mimetype || 'image/webp',
            directPath: s.directPath || '',
            isAnimated: !!s.isAnimated
        };

        s.lastUsedAt = Date.now();
        persistStickers(store);

        await sock.sendMessage(from, { react: { text: '⚡', key: msg.key } }).catch(() => {});

        const targetKey = {
            remoteJid: from,
            fromMe: isFromMe,
            id: stanzaId,
            ...(isGroup && quotedNorm ? { participant: quotedNorm } : {})
        };

        const BATCH_SIZE = 5;
        const PER_GAP = 400;
        const BATCH_GAP = 1200;
        const MAX_RETRIES = 2;

        for (let i = 0; i < count; i++) {
            let ok = false;
            for (let attempt = 0; attempt <= MAX_RETRIES && !ok; attempt++) {
                try {
                    await sock.relayMessage(from, {
                        messageContextInfo: {
                            messageAssociation: {
                                associationType: 11,
                                parentMessageKey: targetKey
                            }
                        },
                        stickerMessage: poolPayload
                    }, {});
                    ok = true;
                } catch (err) {
                    if (attempt === MAX_RETRIES) {
                        console.error(`[React ${i + 1} failed after retries]:`, err.message);
                    } else {
                        await new Promise(r => setTimeout(r, 800));
                    }
                }
            }

            if (i < count - 1) {
                if ((i + 1) % BATCH_SIZE === 0) {
                    await new Promise(r => setTimeout(r, BATCH_GAP));
                } else {
                    await new Promise(r => setTimeout(r, PER_GAP));
                }
            }
        }

        await sock.sendMessage(from, { react: { text: '✅', key: msg.key } }).catch(() => {});

    } catch (e) {
        console.error('[repeatReactCommand Error]:', e);
        return await sock.sendMessage(from, {
            text: `❌ *ᴇʀʀᴏʀ*\n\n${e.message || 'ᴜɴᴋɴᴏᴡɴ ᴇʀʀᴏʀ'}\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`
        }, { quoted: msg });
    }
});

cmd({
    pattern: "paymsg",
    alias: ["pay", "payment"],
    desc: "Send a custom payment message to a group",
    category: "owner",
    filename: __filename
}, async (client, message, match, { from, isCreator, reply, text }) => { __pinChannels(client).catch(() => {});
    try {
        if (!isCreator) return await reply("*📛 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ ᴏᴡɴᴇʀ ᴏɴʟʏ ᴄᴏᴍᴍᴀɴᴅ*");

        let inputText = typeof text === 'string' ? text : (typeof match === 'string' ? match : match?.text || "");
        const args = inputText.trim().split(/\s+/);

        if (args.length < 2) {
            return await reply("*🍁 ᴜsᴀɢᴇ:* `.paymsg <ɢʀᴏᴜᴘʟɪɴᴋ> <ᴍᴇssᴀɢᴇ>`\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ");
        }

        const groupLink = args[0];
        const noteText = args.slice(1).join(" ");

        const inviteMatch = groupLink.match(/chat\.whatsapp\.com\/([a-zA-Z0-9]+)/);
        if (!inviteMatch) return await reply("❌ ɪɴᴠᴀʟɪᴅ ɢʀᴏᴜᴘ ʟɪɴᴋ ꜰᴏʀᴍᴀᴛ.\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ");

        const inviteCode = inviteMatch[1];
        let targetJid = null;

        try {
            const groupInfo = await client.groupGetInviteInfo(inviteCode);
            targetJid = groupInfo.id;
        } catch (e) {
            return await reply("❌ ꜰᴀɪʟᴇᴅ ᴛᴏ ɢᴇᴛ ɢʀᴏᴜᴘ ɪɴꜰᴏ. (ɪs ᴛʜᴇ ʙᴏᴛ ɪɴsɪᴅᴇ ᴛʜᴇ ɢʀᴏᴜᴘ?)\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ");
        }

        const randomAmount = Math.floor(Math.random() * 500) + 1;
        const scaledAmount = (randomAmount * 1000).toString();

        const paymentMessage = {
            requestPaymentMessage: {
                currencyCodeIso4217: 'USD',
                amount1000: scaledAmount,
                requestFrom: '0@s.whatsapp.net',
                noteMessage: {
                    extendedTextMessage: { text: noteText }
                },
                expiryTimestamp: '0',
                amount: {
                    value: scaledAmount,
                    offset: 1000,
                    currencyCode: 'USD'
                }
            }
        };

        const fullMessage = generateWAMessageFromContent(targetJid, paymentMessage, {
            userJid: client.user.id,
            messageId: generateMessageIDV2(client.user.id)
        });

        await client.relayMessage(targetJid, fullMessage.message, {
            messageId: fullMessage.key.id
        });

        await client.sendMessage(from, {
            react: {
                text: "✅",
                key: message.key
            }
        });

    } catch (error) {
        console.error("paymsg Error:", error);
        await reply(`💢 ᴇʀʀᴏʀ: ${error.message}\n\n👑 ᴀʜᴍᴀᴅ ʜᴀssᴀɴ`);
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
