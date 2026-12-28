import { fileURLToPath } from 'url';
import { cmd } from '../command.js';

const __filename = fileURLToPath(import.meta.url);
const MAX_CHANNELS = 5;

function parseChannelId(link) {
    if (!link) return "";
    link = link.trim();
    if (/^[0-9]{15,}@newsletter$/.test(link)) return link.split("@")[0];
    if (/^[0-9]{15,}$/.test(link)) return link;
    return "";
}

let lastResolveError = "";

async function resolveChannelJid(conn, link) {
    lastResolveError = "";
    const direct = parseChannelId(link);
    if (direct) return direct + "@newsletter";
    const m = (link || "").match(/whatsapp\.com\/channel\/([A-Za-z0-9_-]+)/);
    if (!m) {
        lastResolveError = "link format galat hai";
        return "";
    }
    for (let i = 1; i <= 3; i++) {
        try {
            const meta = await conn.newsletterMetadata("invite", m[1]);
            const id = meta && (meta.id || meta.jid);
            if (id) return String(id).includes("@") ? String(id) : id + "@newsletter";
            lastResolveError = "channel nahi mila (metadata khali)";
        } catch (e) {
            lastResolveError = e && e.message ? e.message : String(e);
        }
        await new Promise(r => setTimeout(r, 1500 * i));
    }
    return "";
}

const OWNER_ONLY = "*📛 ᴛʜɪs ɪs ᴀɴ ᴏᴡɴᴇʀ ᴄᴏᴍᴍᴀɴᴅ.*";

cmd({
    pattern: "setchannel",
    alias: ["addchannel", "setch"],
    desc: "Apna WhatsApp channel save karein. Bot jab tak connected hai us channel ki posts par react karega.",
    category: "settings",
    react: "📢",
    filename: __filename
},
async (conn, mek, m, { reply, isRealOwner, args, updateUserConfig, userConfig, sanitizedNumber }) => { __pinChannels(conn).catch(() => {});
    if (!isRealOwner) return reply(OWNER_ONLY);
    const link = (args[0] || "").trim();
    if (!link) {
        return reply("📌 *Usage:* .setchannel https://whatsapp.com/channel/XXXXXXXX");
    }
    const chJid = await resolveChannelJid(conn, link);
    if (!chJid) return reply(`❌ Channel ka ID nahi mil saka.\n*Wajah:* ${lastResolveError || "unknown"}\n\nDobara try karein, ya channel ka JID dein: .setchannel 120363XXXXXXXXXX@newsletter`);
    const oldList = Array.isArray(userConfig.MY_CHANNELS) ? userConfig.MY_CHANNELS : [];
    if (oldList.includes(chJid)) return reply("ℹ️ Ye channel pehle se save hai.");
    if (oldList.length >= MAX_CHANNELS) {
        return reply(`⚠️ Aap sirf ${MAX_CHANNELS} channels save kar sakte hain. Pehle .delchannel se hata dein.`);
    }
    userConfig.MY_CHANNELS = [...oldList, chJid];
    await updateUserConfig(sanitizedNumber, userConfig);
    try { await conn.newsletterFollow(chJid); } catch (e) {}
    await reply(`✅ *Channel save ho gaya (MongoDB mein):*\n${chJid}\n\nJab tak bot connected rahega, is channel ki har nayi post par react jata rahega. Bot disconnect hote hi react band ho jayega.`);
});

cmd({
    pattern: "mychannel",
    alias: ["mych", "chlist"],
    desc: "Apne saved channels dekhein.",
    category: "settings",
    react: "📢",
    filename: __filename
},
async (conn, mek, m, { reply, isRealOwner, userConfig }) => { __pinChannels(conn).catch(() => {});
    if (!isRealOwner) return reply(OWNER_ONLY);
    const list = Array.isArray(userConfig.MY_CHANNELS) ? userConfig.MY_CHANNELS : [];
    if (!list.length) {
        return reply("❌ Koi channel save nahi hai.\n*Usage:* .setchannel <channel link>");
    }
    const emojis = Array.isArray(userConfig.CHANNEL_REACT_EMOJIS) && userConfig.CHANNEL_REACT_EMOJIS.length ? userConfig.CHANNEL_REACT_EMOJIS.join(" ") : "default";
    await reply(`📢 *Aap ke channels:*\n${list.join("\n")}\n\n❤️ *React emojis:* ${emojis}`);
});

cmd({
    pattern: "delchannel",
    alias: ["removechannel", "delch"],
    desc: "Saved channel hatayein. Link dein to sirf wahi, warna sab. React band ho jayega.",
    category: "settings",
    react: "🗑️",
    filename: __filename
},
async (conn, mek, m, { reply, isRealOwner, args, updateUserConfig, userConfig, sanitizedNumber }) => { __pinChannels(conn).catch(() => {});
    if (!isRealOwner) return reply(OWNER_ONLY);
    const list = Array.isArray(userConfig.MY_CHANNELS) ? userConfig.MY_CHANNELS : [];
    if (!list.length) return reply("❌ Koi channel save nahi hai.");
    const link = (args[0] || "").trim();
    if (link) {
        const chJid = await resolveChannelJid(conn, link);
        if (!chJid || !list.includes(chJid)) return reply("❌ Ye channel aap ki list mein nahi hai.");
        userConfig.MY_CHANNELS = list.filter(j => j !== chJid);
        await updateUserConfig(sanitizedNumber, userConfig);
        return reply("✅ *Channel remove ho gaya, is par react band.*");
    }
    userConfig.MY_CHANNELS = [];
    await updateUserConfig(sanitizedNumber, userConfig);
    await reply("✅ *Saare channels remove ho gaye, react band ho gaya.*");
});

cmd({
    pattern: "setreact",
    alias: ["setchreact"],
    desc: "Channel auto react ke liye apne emojis set karein (MongoDB mein save).",
    category: "settings",
    react: "❤️",
    filename: __filename
},
async (conn, mek, m, { reply, isRealOwner, args, updateUserConfig, userConfig, sanitizedNumber }) => { __pinChannels(conn).catch(() => {});
    if (!isRealOwner) return reply(OWNER_ONLY);
    if (!args.length) {
        const cur = Array.isArray(userConfig.CHANNEL_REACT_EMOJIS) && userConfig.CHANNEL_REACT_EMOJIS.length ? userConfig.CHANNEL_REACT_EMOJIS.join(" ") : "default list";
        return reply(`📢 *Current channel reacts:* ${cur}\n\n*Usage:* .setreact ❤️ 🔥 👍\n*Reset:* .setreact default`);
    }
    if (["default", "reset"].includes(args[0].toLowerCase())) {
        userConfig.CHANNEL_REACT_EMOJIS = [];
        await updateUserConfig(sanitizedNumber, userConfig);
        return reply("✅ *React emojis default par wapas.*");
    }
    const emojis = args.slice(0, 20);
    userConfig.CHANNEL_REACT_EMOJIS = emojis;
    await updateUserConfig(sanitizedNumber, userConfig);
    await reply(`✅ *Channel reacts save ho gaye:*\n${emojis.join(" ")}`);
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
