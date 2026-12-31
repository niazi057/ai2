import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import axios from 'axios';
import { lidToPhone } from '../lib/functions.js';
import { SECURITY_KEY, API_BASE_URL } from '../lib/ahmii.js';
import {
    getChannelJid,
    fetchChannelPost,
    extractPoll,
    resolvePollChoice,
    isValidChannelPostUrl,
    extractIdsFromUrl,
    parseServerSelection,
    getSelectedServers,
    getServerSelectionExplanation,
    isBlockedChannel,
    getRandomBlockedMessage,
    getCountStatus,
} from '../lib/helper.js';

const __filename = fileURLToPath(import.meta.url);

// ═══════════════════════════════════════════
// BASE CONFIG
// ═══════════════════════════════════════════
const SERVERS_URL = `${API_BASE_URL}/servers`;
const KEY = SECURITY_KEY;
const BOT_NAME = 'AHMAD HASSAN';

// ═══════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════
async function fetchServers() {
    const all = await axios.get(SERVERS_URL, { timeout: 15000 });
    return all.data?.servers || [];
}

function dispatchVote(selectedServers, channelJid, postId, options) {
    setImmediate(() => {
        for (const opt of options) {
            for (const server of selectedServers) {
                axios.get(
                    `${server.url}/chvote` +
                    `?key=${encodeURIComponent(KEY)}` +
                    `&channelJid=${encodeURIComponent(channelJid)}` +
                    `&postId=${encodeURIComponent(postId)}` +
                    `&option=${encodeURIComponent(opt)}`,
                    { timeout: 8000 }
                )
                    .then((r) => {
                        if (!r.data?.success) {
                            console.warn(`[vote] ${server.url} rejected (opt=${opt}):`, r.data?.error);
                        }
                    })
                    .catch((err) => {
                        console.warn(`[vote] ${server.url} failed (opt=${opt}):`, err.message);
                    });
            }
        }
    });
}

// ═══════════════════════════════════════════
// VOTE COMMAND
// ═══════════════════════════════════════════
cmd({
    pattern: "vote",
    alias: ["chvote", "pollvote"],
    react: "🗳️",
    desc: "Vote on WhatsApp channel poll (resolves JID + option text automatically)",
    category: "group",
    use: ".vote <channel_post_url> <option...> [server_selection]",
    filename: __filename
}, async (conn, mek, m, { from, args, reply }) => {
    try {
        // ── URL check ──
        if (!args[0]) {
            return reply(`❌ *Please provide a channel post URL!*

📌 *Usage:* .vote <url> <option...> [selection]
*Examples:*
.vote https://whatsapp.com/channel/xxx/641 Happy
.vote https://whatsapp.com/channel/xxx/641 1
.vote https://whatsapp.com/channel/xxx/641 1 2
.vote https://whatsapp.com/channel/xxx/641 Happy 5
.vote https://whatsapp.com/channel/xxx/641 Happy #1/2/3

🎯 *Selection:* \`5\` first 5 | \`5+10\` range | \`#1/2/3\` specific`);
        }

        const url = args[0];
        if (!isValidChannelPostUrl(url)) {
            return reply(`❌ *Invalid URL format!*\n*Example:* https://whatsapp.com/channel/xxx/123`);
        }

        const ids = extractIdsFromUrl(url);
        if (!ids) return reply(`❌ *Failed to extract channel/post IDs from URL!*`);

        // ── Blocked channel check ──
        if (isBlockedChannel(ids.channelId)) {
            return reply(getRandomBlockedMessage());
        }

        // ── Parse options + selection ──
        const rawOptions = [];
        let selection = null;

        const optionArgs = args.slice(1);
        for (let i = 0; i < optionArgs.length; i++) {
            const arg = optionArgs[i];
            const sel = parseServerSelection(arg);
            const isExplicitSelection = /^([#&])/.test(arg) || /^\d+\+\d+$/.test(arg);

            if (isExplicitSelection && sel.type !== 'all') {
                selection = sel;
                continue;
            }
            if (rawOptions.length > 0 && /^\d+$/.test(arg) && sel.type !== 'all') {
                selection = sel;
                continue;
            }
            rawOptions.push(arg);
        }

        if (rawOptions.length === 0) {
            return reply(`❌ *Please provide at least one option!*\n\n*Examples:*\n.vote <url> Happy\n.vote <url> 1\n.vote <url> a b c`);
        }

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });

        // ── 1. Resolve invite code → real newsletter JID ──
        const channelJid = await getChannelJid(conn, ids.channelId);
        if (!channelJid) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ *Failed to resolve channel JID!*\nThe invite code couldn't be resolved.`);
        }

        // ── 2. Fetch post + extract poll options ──
        let poll = null;
        try {
            const postMessage = await fetchChannelPost(conn, channelJid, ids.postId);
            poll = extractPoll(postMessage);
        } catch (e) {
            console.warn('[vote] fetchChannelPost failed:', e.message);
        }

        // ── 3. Resolve each input → real option text ──
        const resolvedOptions = [];
        const invalidInputs = [];

        if (poll?.options?.length) {
            for (const raw of rawOptions) {
                const resolved = resolvePollChoice(raw, poll.options);
                if (resolved) {
                    if (!resolvedOptions.includes(resolved)) resolvedOptions.push(resolved);
                } else {
                    invalidInputs.push(raw);
                }
            }
        } else {
            for (const raw of rawOptions) {
                if (!resolvedOptions.includes(raw)) resolvedOptions.push(raw);
            }
        }

        if (resolvedOptions.length === 0) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            const optionList = poll?.options?.map((o, i) => `   ${i + 1}. ${o.optionName}`).join('\n');
            return reply(
                `❌ *Invalid option(s):* ${invalidInputs.join(', ')}\n\n` +
                (optionList ? `*Available options:*\n${optionList}` : `_Could not read poll options_`)
            );
        }

        // ── 4. Fetch servers ──
        const servers = await fetchServers();
        if (!servers.length) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply("❌ *Failed to fetch server list!*");
        }

        const selectedServers = getSelectedServers(servers, selection);
        if (selectedServers.length === 0) {
            await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
            return reply(`❌ *No valid servers selected!*`);
        }

        const selectionInfo = getServerSelectionExplanation(selection, servers.length);
        const pollName = poll?.name ? `\n📊 *Poll:* ${poll.name}` : '';

        const resultMessage = `✅ *Vote request sent!*

📊 *Details:*${pollName}
🎯 *Channel:* ${channelJid}
📝 *Post:* ${ids.postId}
🗳️ *Options:* ${resolvedOptions.join(', ')}
🖥️ ${selectionInfo}
📨 *Requests:* ${resolvedOptions.length} option(s) × ${selectedServers.length} server(s) = ${resolvedOptions.length * selectedServers.length}

> *Powered by ${BOT_NAME}*`;

        await reply(resultMessage);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

        dispatchVote(selectedServers, channelJid, ids.postId, resolvedOptions);

    } catch (error) {
        console.error("Vote command error:", error);
        await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
        await reply(`❌ *Error processing request!*\n\n*Error:* ${error.message}`);
    }
});
