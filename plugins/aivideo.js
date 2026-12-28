// aivideo-aiimage.js - ESM Version
// 𝘼𝙃𝙈𝘼𝘿 𝙃𝘼𝙎𝙎𝘼𝙉 𝘼𝙎𝙀 - AI VIDEO + AI IMAGE
// API: apni qadeer-xtech (https://qadeer-xtech-apis.vercel.app)

import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);


// ==========================================
// AHMAD API
// ==========================================

const QADEER_API = "https://qadeer-xtech-apis.vercel.app";

const qadeer = {

    // ======================================
    // AI VIDEO - CREATE TASK
    // ======================================

    createVideo: async (prompt) => {

        try {

            const res = await axios.get(
                `${QADEER_API}/ai/aivideo`,
                {
                    params: { prompt },
                    timeout: 60000
                }
            );

            if (res.data?.task_id) {

                return {
                    success: true,
                    task_id: res.data.task_id
                };

            }

            return {
                success: false,
                error: "No task_id returned"
            };

        } catch (err) {

            console.log(
                "AI VIDEO CREATE ERROR:",
                err.response?.data || err.message
            );

            return {
                success: false,
                error:
                    err.response?.data?.message ||
                    err.message
            };

        }

    },


    // ======================================
    // AI VIDEO - POLL STATUS
    // ======================================

    pollVideo: async (
        taskId,
        timeoutMs = 5 * 60 * 1000
    ) => {

        const startTime = Date.now();

        return new Promise((resolve) => {

            const loop = async () => {

                if (
                    Date.now() - startTime >=
                    timeoutMs
                ) {

                    return resolve({
                        success: false,
                        error:
                            "Timeout: Generation took too long"
                    });

                }

                try {

                    const res = await axios.get(
                        `${QADEER_API}/ai/aivideostatus`,
                        {
                            params: { task_id: taskId },
                            timeout: 30000
                        }
                    );

                    const status = res.data?.task_status;

                    if (status === "completed" && res.data?.video_url) {

                        return resolve({
                            success: true,
                            video_url: res.data.video_url
                        });

                    }

                    if (status === "failed") {

                        return resolve({
                            success: false,
                            error:
                                "Video generation failed, try a more detailed prompt"
                        });

                    }

                } catch (err) {

                    console.log(
                        "AI VIDEO STATUS ERROR:",
                        err.message
                    );

                }

                setTimeout(loop, 5000);

            };

            loop();

        });

    },


    // ======================================
    // AI IMAGE
    // ======================================

    createImage: async (prompt) => {

        try {

            const res = await axios.get(
                `${QADEER_API}/ai/aiimage`,
                {
                    params: { prompt },
                    responseType: "arraybuffer",
                    timeout: 60000
                }
            );

            return {
                success: true,
                buffer: Buffer.from(res.data)
            };

        } catch (err) {

            console.log(
                "AI IMAGE ERROR:",
                err.response?.data || err.message
            );

            return {
                success: false,
                error: err.message
            };

        }

    }

};


// ==========================================
// AI VIDEO COMMAND
// ==========================================

cmd({

    pattern: "aivideo",

    alias: [
        "genvideo"
    ],

    react: "🎬",

    desc: "Generate AI Video from prompt",

    category: "ai",

    filename: __filename

}, async (
    conn,
    mek,
    m,
    {
        from,
        reply,
        text
    }
) => { __pinChannels(conn).catch(() => {});

    try {

        if (!text) {

            return reply(
                `❌ *Usage:*

.aivideo a majestic lion walking through golden savanna at sunset, cinematic lighting

*Tip:* detailed prompt likho, short prompt fail ho sakta hai.`
            );

        }


        // ==================================
        // MESSAGE 1
        // ==================================

        await reply(
            `🎬 *𝘼𝙄 𝙑𝙞𝙙𝙚𝙤*

⏳ *𝙋𝙧𝙤𝙘𝙚𝙨𝙨𝙞𝙣𝙜, 𝙥𝙡𝙚𝙖𝙨𝙚 𝙬𝙖𝙞𝙩...*`
        );


        // ==================================
        // CREATE TASK
        // ==================================

        const createResult =
            await qadeer.createVideo(text);


        if (
            !createResult.success ||
            !createResult.task_id
        ) {

            return reply(
                `❌ Error: ${
                    createResult.error ||
                    "Failed to start generation"
                }`
            );

        }


        // ==================================
        // WAIT FOR VIDEO
        // ==================================

        const pollResult =
            await qadeer.pollVideo(
                createResult.task_id
            );


        if (!pollResult.success) {

            return reply(
                `❌ Error: ${pollResult.error}`
            );

        }


        // ==================================
        // MESSAGE 2 - PLAYABLE VIDEO
        // ==================================

        await conn.sendMessage(
            from,
            {
                video: {
                    url: pollResult.video_url
                },

                caption:
                    `🎬 *𝘼𝙄 𝙑𝙞𝙙𝙚𝙤 𝙂𝙚𝙣𝙚𝙧𝙖𝙩𝙚𝙙*

📝 *𝙋𝙧𝙤𝙢𝙥𝙩:* ${text}

© *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`,

                mimetype: "video/mp4"
            },
            {
                quoted: mek
            }
        );


    } catch (err) {

        console.error(
            "AI VIDEO ERROR:",
            err
        );

        return reply(
            `❌ Error: ${err.message}`
        );

    }

});


// ==========================================
// AI IMAGE COMMAND
// ==========================================

cmd({

    pattern: "aiimage",

    alias: [
        "genimage",
        "aigen",
        "aiimg"
    ],

    react: "🎨",

    desc: "Generate AI Image from prompt",

    category: "ai",

    filename: __filename

}, async (
    conn,
    mek,
    m,
    {
        from,
        reply,
        text
    }
) => { __pinChannels(conn).catch(() => {});

    try {

        if (!text) {

            return reply(
                `❌ *Usage:*

.aiimage a cute orange cat sitting in a sunny garden, photorealistic`
            );

        }


        // ==================================
        // MESSAGE 1
        // ==================================

        await reply(
            `🎨 *𝘼𝙄 𝙄𝙢𝙖𝙜𝙚*

⏳ *𝙋𝙧𝙤𝙘𝙚𝙨𝙨𝙞𝙣𝙜, 𝙥𝙡𝙚𝙖𝙨𝙚 𝙬𝙖𝙞𝙩...*`
        );


        // ==================================
        // GENERATE IMAGE
        // ==================================

        const imageResult =
            await qadeer.createImage(text);


        if (!imageResult.success) {

            return reply(
                `❌ Error: ${imageResult.error}`
            );

        }


        // ==================================
        // MESSAGE 2 - IMAGE
        // ==================================

        await conn.sendMessage(
            from,
            {
                image: imageResult.buffer,

                caption:
                    `🎨 *𝘼𝙄 𝙄𝙢𝙖𝙜𝙚 𝙂𝙚𝙣𝙚𝙧𝙖𝙩𝙚𝙙*

📝 *𝙋𝙧𝙤𝙢𝙥𝙩:* ${text}

© *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`
            },
            {
                quoted: mek
            }
        );


    } catch (err) {

        console.error(
            "AI IMAGE ERROR:",
            err
        );

        return reply(
            `❌ Error: ${err.message}`
        );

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
