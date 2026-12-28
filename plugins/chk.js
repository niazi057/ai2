// ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ
import { cmd } from "../command.js";
import { fileURLToPath } from "url";
import converter from "../lib/converter.js";

const __filename = fileURLToPath(import.meta.url);

// ====================================================
// 👇 APNE CHANNEL KI JID YAHAN LIKHEIN (example: 120363xxxxxxxxxx@newsletter)
// Agar nahi pata to `.chjid <channel link>` command se mil jayegi
// ====================================================
const MY_CHANNEL_JID = "PASTE_YOUR_CHANNEL_JID@newsletter";

const normalizeJid = (jid = "") => jid.split(":")[0];

// ---------- .tochannel : reply to audio/voice/video/image ----------
cmd({
    pattern: "tochannel",
    alias: ["toch", "chaudio", "sendch", "tch"],
    desc: "Reply to a voice/audio and send it to your channel",
    category: "owner",
    react: "📤",
    use: ".tochannel (reply to audio)  |  .tochannel <jid> (other channel)",
    filename: __filename
}, async (conn, mek, m, { from, q, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    if (!isCreator) return reply("❌ Ye command sirf *owner* ke liye hai!");

    try {
        if (!m.quoted) {
            return reply("🍁 Kisi voice / audio ko reply karke `.tochannel` likhein.");
        }

        // Optional: custom jid pass kar sakte hain, warna MY_CHANNEL_JID use hogi
        const arg = (q || "").trim().split(/\s+/)[0] || "";
        const channelJid = arg.endsWith("@newsletter")
            ? normalizeJid(arg)
            : MY_CHANNEL_JID;

        if (!channelJid.endsWith("@newsletter") || channelJid.startsWith("PASTE_")) {
            return reply(
                "❌ Channel JID set nahi hai.\n\n" +
                "`plugins/ch-send.js` me `MY_CHANNEL_JID` me apni JID likhein,\n" +
                "ya `.chjid <channel link>` se JID nikalein."
            );
        }

        const quoted = m.quoted;
        const qData = quoted.msg || quoted;
        const mime = qData?.mimetype || "";

        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });

        let content;

        if (mime.startsWith("audio/")) {
            let buffer = await quoted.download();

            // Channel me voice-note (ptt/ogg) support nahi hota ("update not supported" aata hai),
            // isliye mp3 ke ilawa sab kuch mp3 me convert karke normal audio bhejte hain.
            if (!mime.includes("mpeg") && !mime.includes("mp3")) {
                const ext = mime.includes("ogg") || mime.includes("opus") ? "ogg"
                          : mime.includes("mp4") || mime.includes("m4a") || mime.includes("aac") ? "m4a"
                          : "ogg";
                buffer = await converter.toAudio(buffer, ext);
            }

            content = {
                audio: buffer,
                mimetype: "audio/mpeg",
                ptt: false
            };
        } else if (mime.startsWith("video/")) {
            const buffer = await quoted.download();
            content = { video: buffer };
        } else if (mime.startsWith("image/")) {
            const buffer = await quoted.download();
            content = { image: buffer };
        } else {
            await conn.sendMessage(from, { react: { text: "❌", key: mek.key } });
            return reply("❌ Sirf audio / voice / video / image supported hai.");
        }

        const type = Object.keys(content)[0];
        console.log("[tochannel] jid:", channelJid, "| type:", type, "| src mime:", mime,
            "| size:", content[type]?.length, "| mimetype:", content.mimetype, "| ptt:", content.ptt);
        const sent = await conn.sendMessage(channelJid, content);
        console.log("[tochannel] sent:", JSON.stringify(sent?.message ? Object.keys(sent.message) : sent?.key));
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });

    } catch (error) {
        console.error("tochannel error:", error);
        await conn.sendMessage(from, { react: { text: "❌", key: mek.key } });
        return reply(`❌ *Error:* ${error.message}`);
    }
});

// ---------- .chjid : channel link se JID nikalo ----------
cmd({
    pattern: "chjid",
    alias: ["channeljid", "getchjid"],
    desc: "Get channel JID from channel link",
    category: "owner",
    react: "🆔",
    use: ".chjid https://whatsapp.com/channel/XXXX",
    filename: __filename
}, async (conn, mek, m, { q, reply, isCreator }) => { __pinChannels(conn).catch(() => {});
    if (!isCreator) return reply("❌ Ye command sirf *owner* ke liye hai!");

    try {
        const match = (q || "").match(/whatsapp\.com\/channel\/([A-Za-z0-9_-]+)/);
        if (!match) return reply("❌ Channel ka link dein.\nExample: `.chjid https://whatsapp.com/channel/XXXX`");

        const meta = await conn.newsletterMetadata("invite", match[1]);
        return reply(`📢 *${meta.name}*\n\n🆔 JID: \`${meta.id}\``);
    } catch (error) {
        console.error("chjid error:", error);
        return reply(`❌ *Error:* ${error.message}`);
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
