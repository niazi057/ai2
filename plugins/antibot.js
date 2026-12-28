// antibot.js - ESM Version (Working)
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { cmd } from '../command.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ==================== ANTIBOT SYSTEM ====================

let antibotEnabled = {}; // { groupId: true/false }
let antibotSettings = {}; // { groupId: { action: 'kick'|'warn'|'both' } }

// ─── MAIN ANTIBOT COMMAND ───
cmd({
    pattern: "antibot",
    alias: ["ab", "antibots"],
    desc: "Enable/Disable anti-bot protection in group",
    category: "group",
    react: "🤖",
    filename: __filename
}, async (conn, mek, m, {
    from,
    isGroup,
    isAdmins,
    isCreator,
    isBotAdmins,
    args,
    reply
}) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isGroup) return reply("⚠️ This command only works in groups.");
        if (!isBotAdmins) return reply("❌ I must be admin to use this command.");
        if (!isAdmins && !isCreator) return reply("🔐 Only admins can use this command.");

        const action = args[0]?.toLowerCase();
        const option = args[1]?.toLowerCase();

        if (!action || (action !== 'on' && action !== 'off' && action !== 'status')) {
            return reply(
                `🤖 *Anti-Bot Protection*\n\n` +
                `*Usage:*\n` +
                `• .antibot on        - Enable protection\n` +
                `• .antibot off       - Disable protection\n` +
                `• .antibot status    - Check status\n` +
                `• .antibot on kick   - Kick bots only\n` +
                `• .antibot on warn   - Warn bots only\n` +
                `• .antibot on both   - Warn & Kick bots\n\n` +
                `*Example:* .antibot on both`
            );
        }

        if (action === 'status') {
            const status = antibotEnabled[from] ? '✅ ENABLED' : '❌ DISABLED';
            const setting = antibotSettings[from]?.action || 'kick';
            
            let msg = `╭━━❰ 🤖 ANTI-BOT STATUS ❱━━⬣\n`;
            msg += `┃❖ Status: ${status}\n`;
            msg += `┃❖ Action: ${setting.toUpperCase()}\n`;
            msg += `╰━━━━━━━━━━━━━━⬣`;
            return reply(msg);
        }

        if (action === 'on') {
            antibotEnabled[from] = true;
            
            if (option === 'kick' || option === 'warn' || option === 'both') {
                antibotSettings[from] = { action: option };
            } else {
                antibotSettings[from] = { action: 'kick' };
            }
            
            return reply(
                `✅ *Anti-Bot Protection Enabled!*\n\n` +
                `• Action: ${antibotSettings[from].action.toUpperCase()}\n` +
                `• Any bot joining will be ${antibotSettings[from].action === 'warn' ? 'warned' : antibotSettings[from].action === 'both' ? 'warned & kicked' : 'kicked'}.`
            );
        } else if (action === 'off') {
            antibotEnabled[from] = false;
            delete antibotSettings[from];
            return reply("❌ *Anti-Bot Protection Disabled!*");
        }

    } catch (error) {
        console.error("Antibot error:", error);
        reply("❌ Failed to update anti-bot settings.");
    }
});

// ─── AUTO DETECT BOT ON JOIN ───
cmd({
    on: "group-participants-update"
}, async (conn, update, mek, m, { from }) => { __pinChannels(conn).catch(() => {});
    try {
        // Check if anti-bot is enabled for this group
        if (!antibotEnabled[from]) return;

        const participants = update.participants || [];
        const action = update.action || '';

        if (action !== 'add') return;

        for (const participant of participants) {
            // Check if participant is a bot
            const isBot = 
                participant.includes('@lid') || 
                participant.includes('@newsletter') ||
                participant.includes('bot') ||
                participant.includes('whatsapp');

            if (isBot) {
                const setting = antibotSettings[from]?.action || 'kick';
                const botName = participant.split('@')[0];

                // WARN
                if (setting === 'warn' || setting === 'both') {
                    await conn.sendMessage(from, {
                        text: `🤖 *⚠️ BOT DETECTED!*\n\n` +
                              `• Bot ID: ${botName}\n` +
                              `• Action: Warning issued.\n` +
                              `• Next offense will result in removal.`
                    });
                }

                // KICK
                if (setting === 'kick' || setting === 'both') {
                    try {
                        await conn.groupParticipantsUpdate(from, [participant], "remove");
                        await conn.sendMessage(from, {
                            text: `🤖 *✅ BOT REMOVED!*\n\n` +
                                  `• Bot ID: ${botName}\n` +
                                  `• Action: Bot was automatically removed.\n` +
                                  `• Reason: Anti-bot protection is active.`
                        });
                    } catch (kickError) {
                        console.error("Failed to kick bot:", kickError);
                    }
                }

                console.log(`🤖 Anti-bot: ${setting} bot ${participant} from ${from}`);
            }
        }

    } catch (error) {
        console.error("Anti-bot auto-kick error:", error);
    }
});

// ─── BOT LIST COMMAND ───
cmd({
    pattern: "botlist",
    alias: ["bots", "listbots"],
    desc: "List all bot accounts in the group",
    category: "group",
    react: "📋",
    filename: __filename
}, async (conn, mek, m, {
    from,
    isGroup,
    isAdmins,
    isCreator,
    reply
}) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isGroup) return reply("⚠️ This command only works in groups.");
        if (!isAdmins && !isCreator) return reply("🔐 Only admins can use this command.");

        const groupData = await conn.groupMetadata(from);
        const participants = groupData.participants || [];

        const bots = participants.filter(p => 
            p.id.includes('@lid') || 
            p.id.includes('@newsletter') ||
            p.id.includes('bot') ||
            p.id.includes('whatsapp')
        );

        if (bots.length === 0) {
            return reply("✅ No bot accounts found in this group.");
        }

        let msg = `╭━━❰ 🤖 BOT LIST ❱━━⬣\n`;
        bots.forEach((bot, i) => {
            msg += `┃❖ ${i+1}. ${bot.id.split('@')[0]}\n`;
        });
        msg += `╰━━━━━━━━━━━━━━⬣\n\n`;
        msg += `Total Bots: ${bots.length}`;

        await reply(msg);

    } catch (error) {
        console.error("Bot list error:", error);
        reply("❌ Failed to fetch bot list.");
    }
});

// ─── KICK BOT COMMAND ───
cmd({
    pattern: "kickbot",
    alias: ["kb", "removebot"],
    desc: "Kick a specific bot from the group",
    category: "group",
    react: "👢",
    filename: __filename
}, async (conn, mek, m, {
    from,
    isGroup,
    isAdmins,
    isCreator,
    isBotAdmins,
    args,
    reply,
    quoted
}) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isGroup) return reply("⚠️ This command only works in groups.");
        if (!isBotAdmins) return reply("❌ I must be admin to kick bots.");
        if (!isAdmins && !isCreator) return reply("🔐 Only admins can use this command.");

        let botJid = null;

        // Check quoted message
        if (m.quoted) {
            botJid = m.quoted.sender;
        } 
        // Check mentioned user
        else if (m.mentionedJid && m.mentionedJid.length > 0) {
            botJid = m.mentionedJid[0];
        }
        // Check argument
        else if (args[0]) {
            const num = args[0].replace(/[^0-9]/g, '');
            if (num.length >= 10) {
                botJid = num + '@s.whatsapp.net';
            }
        }

        if (!botJid) {
            return reply("❌ Please mention, reply, or provide a number to kick.");
        }

        // Check if it's a bot
        const isBot = botJid.includes('@lid') || 
                      botJid.includes('@newsletter') ||
                      botJid.includes('bot') ||
                      botJid.includes('whatsapp');

        if (!isBot) {
            return reply("❌ This user is not identified as a bot.");
        }

        await conn.groupParticipantsUpdate(from, [botJid], "remove");
        await reply(`✅ *Bot Removed!*\n\n• Bot ID: ${botJid.split('@')[0]}\n• Action: Bot was kicked from the group.`);

    } catch (error) {
        console.error("Kick bot error:", error);
        reply("❌ Failed to kick bot.");
    }
});

// ─── ANTIBOT HELP COMMAND ───
cmd({
    pattern: "antibothelp",
    alias: ["abhelp", "abguide"],
    desc: "Show anti-bot help guide",
    category: "group",
    react: "📖",
    filename: __filename
}, async (conn, mek, m, {
    isGroup,
    reply
}) => { __pinChannels(conn).catch(() => {});
    try {
        if (!isGroup) return reply("⚠️ This command only works in groups.");

        const help = `
╭━━❰ 🤖 ANTI-BOT GUIDE ❱━━⬣
┃❖ *Commands:*
┃❖ 
┃❖ .antibot on        - Enable
┃❖ .antibot off       - Disable
┃❖ .antibot status    - Check
┃❖ 
┃❖ *Options:*
┃❖ .antibot on kick   - Kick only
┃❖ .antibot on warn   - Warn only
┃❖ .antibot on both   - Warn + Kick
┃❖ 
┃❖ .botlist           - List bots
┃❖ .kickbot @user     - Kick specific bot
┃❖ .antibothelp       - This guide
╰━━━━━━━━━━━━━━⬣
        `;
        reply(help);

    } catch (error) {
        console.error("Antibot help error:", error);
        reply("❌ Failed to load help.");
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
