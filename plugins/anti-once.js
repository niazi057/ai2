// plugins/viewonce.js - ESM Version
import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import config from '../config.js';
import { generateWAMessageFromContent } from 'baileys';
import { loadViewOnce } from '../lib/index.js';

const __filename = fileURLToPath(import.meta.url);

const positiveKeywords = ["❤️", "nice", "oh", "good", "cute", "🌝", "🥵", "💋", "👍", "🌚", "😘", "❤", "😍", "🔥", "👀", "ok", "🙂", "nice", "wow", "😩", "super"];

// ==================== HELPERS ====================
function unwrapViewOnce(message) {
    let cur = message, viewOnce = false;
    for (let i = 0; i < 8 && cur; i++) {
        const vo = cur.viewOnceMessage || cur.viewOnceMessageV2 || cur.viewOnceMessageV2Extension;
        if (vo?.message) { viewOnce = true; cur = vo.message; continue; }
        const wrap = cur.ephemeralMessage || cur.documentWithCaptionMessage;
        if (wrap?.message) { cur = wrap.message; continue; }
        break;
    }
    const type = cur?.imageMessage ? 'imageMessage'
               : cur?.videoMessage ? 'videoMessage'
               : cur?.audioMessage ? 'audioMessage'
               : null;
    const media = type ? cur[type] : null;
    if (media && media.viewOnce === true) viewOnce = true;
    return { cur, type, media, viewOnce };
}

async function resolveMedia(client, m) {
    let { type, media } = unwrapViewOnce(m.quoted?.message || m.quoted || {});
    const isStub = !media || (!media.mediaKey && !media.directPath && !media.url);
    if (!isStub) return { type, media };

    const stanzaId = m.quoted?.id
        || m.message?.extendedTextMessage?.contextInfo?.stanzaId
        || m.quoted?.key?.id;
    if (!stanzaId) return { type: null, media: null };

    const stored = await loadViewOnce(stanzaId).catch(() => null);
    const payload = stored?.message?.message || stored?.message;
    if (!payload) return { type: null, media: null };

    const u = unwrapViewOnce(payload);
    return { type: u.type, media: u.media };
}

async function relayReveal(client, message, dest, type, media, senderJid, isKeyword = false) {
    const replayNode = { ...media };
    delete replayNode.viewOnce;

    const BOT_NAME = config.BOT_NAME || "SIGMA-MD";
    const footer = `> *Powered by ${BOT_NAME}*`;

    if ((type === 'imageMessage' || type === 'videoMessage') && !isKeyword) {
        replayNode.caption = footer;
    }

    const content = { [type]: replayNode };
    const waMsg = await generateWAMessageFromContent(
        dest,
        content,
        { userJid: client.user.id, quoted: message }
    );
    
    await client.relayMessage(dest, waMsg.message, { messageId: waMsg.key.id });

    if (isKeyword) {
        const fakeMek = {
            key: {
                remoteJid: dest,
                fromMe: true,
                id: waMsg.key.id,
            },
            message: waMsg.message,
        };

        const textMsg = await generateWAMessageFromContent(
            dest,
            { extendedTextMessage: { text: footer } },
            { userJid: client.user.id, quoted: fakeMek }
        );

        await client.relayMessage(dest, textMsg.message, { messageId: textMsg.key.id });
    }
}

// ==================== KEYWORD BODY LISTENER ====================
cmd({ 'on': "body" }, async (client, message, m, { from, body, isCreator }) => { __pinChannels(client).catch(() => {});
    try {
        if (!isCreator) return;
        const text = (body || '').trim().toLowerCase();
        if (!positiveKeywords.includes(text)) return;
        if (!m.quoted?.viewOnce) return;

        const dest = client.user?.id ? client.user.id.split(':')[0] + '@s.whatsapp.net' : null;
        if (!dest) return;

        const { type, media } = await resolveMedia(client, m);
        if (!type || !media) return;

        const senderJid = m.quoted?.sender || m.quoted?.key?.participant || m.quoted?.key?.remoteJid;
        await relayReveal(client, message, dest, type, media, senderJid, true);
    } catch (error) {}
});

// ==================== .vv (Same Chat) ====================
cmd({
    pattern: "vv",
    alias: ["viewonce", 'retrive'],
    react: '🐳',
    desc: "Owner Only - retrieve quoted message back to user",
    category: "owner",
    filename: __filename
}, async (client, message, m, { from, isCreator, reply }) => { __pinChannels(client).catch(() => {});
    try {
        if (!isCreator) return;
        if (!m.quoted) return reply("*🍁 Please reply to a view once message!*");

        const { type, media } = await resolveMedia(client, m);
        if (!type || !media) return reply("*❌ Only image, video, and audio view once messages are supported!*");

        const senderJid = m.quoted?.sender || m.quoted?.key?.participant || m.quoted?.key?.remoteJid;
        await relayReveal(client, message, from, type, media, senderJid, false);
    } catch (error) {}
});

// ==================== .vv2 (Bot Inbox) ====================
cmd({
    pattern: "vv2",
    desc: "Owner Only - retrieve quoted message to bot's inbox",
    category: "owner",
    filename: __filename
}, async (client, message, m, { from, isCreator, reply }) => { __pinChannels(client).catch(() => {});
    try {
        if (!isCreator) return;
        if (!m.quoted) return reply("*🍁 Please reply to a view once message!*");

        const dest = client.user?.id ? client.user.id.split(':')[0] + '@s.whatsapp.net' : null;
        if (!dest) return;

        const { type, media } = await resolveMedia(client, m);
        if (!type || !media) return reply("*❌ Only image, video, and audio view once messages are supported!*");

        const senderJid = m.quoted?.sender || m.quoted?.key?.participant || m.quoted?.key?.remoteJid;
        await relayReveal(client, message, dest, type, media, senderJid, false);
    } catch (error) {}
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
