import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import axios from 'axios';
import { lidToPhone } from '../lib/functions.js';
import { SECURITY_KEY, API_BASE_URL } from '../lib/ahmii.js';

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
function getCountStatus(count) {
    if (count === 50) return '🔴';
    if (count >= 40) return '🟣';
    if (count >= 30) return '🟡';
    if (count >= 20) return '🟠';
    if (count >= 10) return '🔵';
    return '🟢';
}

function parseEmojis(input) {
    let emojis = [];
    const parts = input.split(',').map(p => p.trim()).filter(p => p);
    for (const part of parts) {
        const emojiRegex = /[\p{Emoji}\u200d]/u;
        if (emojiRegex.test(part)) emojis.push(part);
    }
    return emojis;
}

function validateEmojis(emojis) {
    if (!emojis || emojis.length === 0) {
        return { valid: false, error: '❌ *No valid emojis found!*\n*Example:* .chreact https://whatsapp.com/channel/ID/123 😂,❤️,🔥' };
    }
    const consecutiveEmojisRegex = /[\p{Emoji}\u200d]{2,}/u;
    const hasConsecutive = emojis.some(e => consecutiveEmojisRegex.test(e));
    if (hasConsecutive) {
        return { valid: false, error: '❌ *Invalid format! Please separate all emojis with commas*\n*Example:* .chreact link 😂,❤️,🔥,👏,😮' };
    }
    return { valid: true, emojis };
}

// ═══════════════════════════════════════════
// SERVER SELECTION
//   5       → first 5 servers
//   5+10    → servers 5 to 10
//   #1/2/3  → specific servers
//   &5      → legacy first 5
//   &5+10   → legacy range 5-10
// ═══════════════════════════════════════════
function matchServerSelection(input) {
    if (!input) return null;
    const arg = input.trim();

    const specificMatch = arg.match(/^#([\d\/]+)$/);
    if (specificMatch) {
        const numbers = specificMatch[1].split('/').map(n => parseInt(n)).filter(n => !isNaN(n) && n > 0);
        if (numbers.length > 0) return { type: 'specific', servers: numbers };
        return null;
    }

    const firstMatch = arg.match(/^&(\d+)$/);
    if (firstMatch) {
        const count = parseInt(firstMatch[1]);
        if (count > 0) return { type: 'first', count: count };
        return null;
    }

    const legacyRangeMatch = arg.match(/^&(\d+)\+(\d+)$/);
    if (legacyRangeMatch) {
        const start = parseInt(legacyRangeMatch[1]);
        const end = parseInt(legacyRangeMatch[2]);
        if (start > 0 && end > 0 && start <= end) return { type: 'range', start: start, end: end };
        return null;
    }

    const rangeMatch = arg.match(/^(\d+)\+(\d+)$/);
    if (rangeMatch) {
        const start = parseInt(rangeMatch[1]);
        const end = parseInt(rangeMatch[2]);
        if (start > 0 && end > 0 && start <= end) return { type: 'range', start: start, end: end };
        return null;
    }

    const plainMatch = arg.match(/^(\d+)$/);
    if (plainMatch) {
        const count = parseInt(plainMatch[1]);
        if (count > 0) return { type: 'first', count: count };
    }

    return null;
}

function getSelectedServers(servers, selection) {
    if (!selection || selection.type === 'all') return servers;
    if (selection.type === 'specific') {
        const selected = [];
        for (const num of selection.servers) {
            if (num <= servers.length) selected.push(servers[num - 1]);
        }
        return selected;
    }
    if (selection.type === 'first') return servers.slice(0, selection.count);
    if (selection.type === 'range') {
        const start = Math.max(0, selection.start - 1);
        const end = Math.min(servers.length, selection.end);
        return servers.slice(start, end);
    }
    return servers;
}

function getServerSelectionExplanation(selection, totalServers) {
    if (!selection || selection.type === 'all') return `🌐 *All ${totalServers} servers*`;
    if (selection.type === 'specific') return `🎯 *Specific servers:* #${selection.servers.join('/')}`;
    if (selection.type === 'first') return `🎯 *First ${selection.count} servers*`;
    if (selection.type === 'range') return `🎯 *Servers ${selection.start} to ${selection.end}*`;
    return `🌐 *All ${totalServers} servers*`;
}

async function fetchServers() {
    const all = await axios.get(SERVERS_URL, { timeout: 15000 });
    return all.data?.servers || [];
}

// ═══════════════════════════════════════════
// VOTE OPTION NORMALIZER
//   ✅ Accepts ANY text option (e.g. "Yes", "Hi", "Option A")
//   ✅ Letters a-j → 1-10 for numeric polls
//   ✅ Preserves original case (server hashes exact text)
// ═══════════════════════════════════════════
const LETTER_TO_OPTION = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9, j: 10 };

function normalizeVoteOption(raw) {
    const trimmed = raw.toString().trim();
    if (!trimmed) return null;

    const lower = trimmed.toLowerCase();

    // Numeric option 1-10
    if (/^(10|[1-9])$/.test(lower)) return lower;

    // Letter a-j → 1-10 (for numeric polls)
    if (Object.prototype.hasOwnProperty.call(LETTER_TO_OPTION, lower)) {
        return String(LETTER_TO_OPTION[lower]);
    }

    // ✅ Text option (e.g. "Yes", "Hi", "Option A") — pass through as-is
    // Reject patterns that look like server selections
    if (/^[#&]/.test(trimmed)) return null;
    if (/^\d+\+\d+$/.test(trimmed)) return null;
    if (trimmed.length > 100) return null;

    return trimmed; // preserve exact case & spacing
}

function isValidChannelPostUrl(url) {
    const pattern = /^https?:\/\/(?:www\.)?whatsapp\.com\/channel\/[a-zA-Z0-9]+\/\d+$/;
    return pattern.test(url);
}

function extractIdsFromUrl(url) {
    const match = url.match(/\/channel\/([a-zA-Z0-9]+)\/(\d+)/);
    if (match) {
        return { channelId: match[1], postId: match[2] };
    }
    return null;
}

// ═══════════════════════════════════════════
// BACKGROUND DISPATCH
// ═══════════════════════════════════════════
function dispatchChreact(selectedServers, url, emojisString) {
    setImmediate(() => {
        for (const server of selectedServers) {
            axios.get(
                `${server.url}/chreact?key=${encodeURIComponent(KEY)}&url=${encodeURIComponent(url)}&emojis=${encodeURIComponent(emojisString)}`,
                { timeout: 8000 }
            )
                .then((r) => {
                    if (!r.data?.success) console.warn(`[chreact] ${server.url} rejected:`, r.data?.error);
                })
                .catch((err) => console.warn(`[chreact] ${server.url} failed:`, err.message));
        }
    });
}

function dispatchVote(selectedServers, channelJid, postId, options) {
    setImmediate(() => {
        for (const opt of options) {
            for (const server of selectedServers) {
                axios.get(
                    `${server.url}/chvote?key=${encodeURIComponent(KEY)}&channelJid=${encodeURIComponent(channelJid)}&postId=${encodeURIComponent(postId)}&option=${encodeURIComponent(opt)}`,
                    { timeout: 8000 }
                )
                    .then((r) => {
                        if (!r.data?.success) console.warn(`[vote] ${server.url} rejected (opt=${opt}):`, r.data?.error);
                    })
                    .catch((err) => console.warn(`[vote] ${server.url} failed (opt=${opt}):`, err.message));
            }
        }
    });
}

// ═══════════════════════════════════════════
// STATUS COMMAND
// ═══════════════════════════════════════════
cmd({
    pattern: "status",
    alias: ["serverstatus", "stats", "servers"],
    react: "📊",
    desc: "Check server status and active users",
    category: "owner",
    use: ".status",
    filename: __filename
}, async (conn, mek, m, { from, reply, react }) => {
    try {
        await react('⏳');
        const servers = await fetchServers();
        if (!servers.length) {
            await react('❌');
            return reply("❌ Failed to fetch server list.");
        }
        let serverStatus = [];
        let totalActive = 0, totalLimit = 0, onlineServers = 0, offlineServers = 0;

        for (const server of servers) {
            try {
                const statusResponse = await axios.get(`${server.url}/active`, { timeout: 8000 });
                if (statusResponse.data && !statusResponse.data.error) {
                    const count = statusResponse.data.count || 0;
                    const limit = statusResponse.data.limit || 50;
                    const statusEmoji = getCountStatus(count);
                    serverStatus.push({ server: server.id, name: server.name, count, limit, status: `${statusEmoji} ONLINE` });
                    totalActive += count; totalLimit += limit; onlineServers++;
                } else {
                    serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🟡 NO DATA' });
                    offlineServers++;
                }
            } catch (error) {
                serverStatus.push({ server: server.id, name: server.name, count: 0, limit: 50, status: '🔴 OFFLINE' });
                offlineServers++;
            }
        }

        await react('✅');
        let statusMessage = `╭──「 *SERVER STATUS* 」\n│\n│ *📊 Overview*\n│ Total: ${servers.length}\n│ Online: ${onlineServers} | Offline: ${offlineServers}\n│ Active: ${totalActive}/${totalLimit}\n│\n│━━━━━━━━━━━━━━━━━━━━\n`;
        serverStatus.forEach((s) => {
            let statusIcon = s.status.split(' ')[0];
            let statusText = s.status.split(' ')[1];
            statusMessage += `│ ${s.name.padEnd(8)}: ${s.count.toString().padStart(2)}/${s.limit} ${statusIcon} ${statusText}\n`;
        });
        statusMessage += `╰─────────────────\n\n> *Powered by ${BOT_NAME}*`;
        await reply(statusMessage);
    } catch (error) {
        console.error("Status command error:", error);
        await react('❌');
        await reply(`❌ Error checking server status.\n\n> *Powered by ${BOT_NAME}*`);
    }
});

// ═══════════════════════════════════════════
// CHREACT COMMAND
// ═══════════════════════════════════════════
cmd({
    pattern: "chreact",
    alias: ["channelreact", "react", "rp"],
    react: "🎯",
    desc: "React to WhatsApp channel post with server selection",
    category: "group",
    use: ".chreact <channel_post_url> [emojis] [server_selection]",
    filename: __filename
}, async (conn, mek, m, { from, args, reply }) => {
    try {
        if (!args[0]) return reply(`❌ *Please provide a channel post URL!*\n\n📌 *Usage:* .chreact <url> [emojis] [selection]\n\n🎯 *Selection:*\n• \`5\` → first 5 servers\n• \`5+10\` → servers 5 to 10\n• \`#1/2/3\` → specific servers`);

        const url = args[0];
        if (!isValidChannelPostUrl(url)) return reply(`❌ *Invalid URL format!*`);

        const ids = extractIdsFromUrl(url);
        if (!ids) return reply(`❌ *Failed to extract channel/post IDs from URL!*`);

        let emojis = [], emojisString = '', selection = null;
        const remainingArgs = args.slice(1);
        let emojiArgs = [];

        for (const arg of remainingArgs) {
            const parsed = matchServerSelection(arg);
            if (parsed) selection = parsed;
            else emojiArgs.push(arg);
        }

        if (emojiArgs.length > 0) {
            const emojiText = emojiArgs.join(' ');
            emojis = parseEmojis(emojiText);
            emojisString = emojis.join(',');
        }

        if (!emojisString) {
            emojis = ['❤️', '👍', '🔥'];
            emojisString = emojis.join(',');
        }

        const validation = validateEmojis(emojis);
        if (!validation.valid) return reply(validation.error);

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });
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

        const resultMessage = `✅ *Reactions sent!*\n\n📊 *Details:*\n🎯 *Channel:* ${ids.channelId}\n📝 *Post:* ${ids.postId}\n😊 *Emojis:* ${validation.emojis.join(' ')}\n🖥️ ${selectionInfo}\n📨 *Sent to:* ${selectedServers.length} servers\n\n> *Powered by ${BOT_NAME}*`;
        await reply(resultMessage);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

        dispatchChreact(selectedServers, url, emojisString);

    } catch (error) {
        console.error("React post error:", error);
        await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
        await reply(`❌ *Error processing request!*\n\n*Error:* ${error.message}`);
    }
});

// ═══════════════════════════════════════════
// PAIR COMMAND
// ═══════════════════════════════════════════
cmd({
    pattern: "pair",
    alias: ["getpair", "clonebot"],
    react: "✅",
    desc: "Get pairing code for bot",
    category: "owner",
    use: ".pair 923427582XXX",
    filename: __filename
}, async (conn, mek, m, { from, args, q, sender, senderNumber, reply, react }) => {
    try {
        await react('⏳');
        let phoneNumber;
        if (args[0]) {
            phoneNumber = args[0].trim().replace(/[^0-9]/g, '');
        } else {
            if (sender.includes('@lid')) {
                try {
                    const convertedNumber = await lidToPhone(conn, sender);
                    phoneNumber = convertedNumber ? convertedNumber.replace(/[^0-9]/g, '') : senderNumber;
                } catch (e) {
                    phoneNumber = senderNumber;
                }
            } else {
                phoneNumber = senderNumber;
            }
        }

        if (!phoneNumber || phoneNumber.length < 10 || phoneNumber.length > 15) {
            await react('❌');
            return reply(`❌ Please provide a valid phone number without +\n\n📌 *Usage:* .pair 923427582XXX\n\n> *Powered by ${BOT_NAME}*`);
        }

        const servers = await fetchServers();
        if (!servers.length) {
            await react('❌');
            return reply(`❌ *Failed to fetch server list!*\n\n> *Powered by ${BOT_NAME}*`);
        }

        const shuffledServers = [...servers];
        for (let i = shuffledServers.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledServers[i], shuffledServers[j]] = [shuffledServers[j], shuffledServers[i]];
        }

        let pairingCode = null;
        let lastError = null;

        for (const selectedServer of shuffledServers) {
            try {
                const response = await axios.get(`${selectedServer.url}/code`, {
                    params: { number: phoneNumber },
                    timeout: 20000
                });

                if (response.data && response.data.code) {
                    pairingCode = response.data.code;
                    break;
                }
                lastError = response.data?.error || 'No code returned';
            } catch (err) {
                lastError = err.message;
                continue;
            }
        }

        if (!pairingCode) {
            await react('❌');
            return reply(`❌ Failed to retrieve pairing code. Please try again later.\n\n_${lastError || 'All servers failed'}_\n\n> *Powered by ${BOT_NAME}*`);
        }

        await react('✅');
        await reply(`> *PAIRING CODE*\n\n*Your pairing code is:* ${pairingCode}\n\n> *Powered by ${BOT_NAME}*`);
        await reply(pairingCode);

    } catch (error) {
        console.error("Pair command error:", error);
        await react('❌');
        let errorMessage = "❌ An error occurred while getting pairing code. Please try again later.";
        if (error.response) errorMessage = `❌ Server error: ${error.response.status}`;
        else if (error.request) errorMessage = "❌ No response from server. Server might be offline.";
        await reply(`${errorMessage}\n\n> *Powered by ${BOT_NAME}*`);
    }
});

// ═══════════════════════════════════════════
// VOTE COMMAND
// ═══════════════════════════════════════════
cmd({
    pattern: "vote",
    alias: ["chvote", "pollvote"],
    react: "🗳️",
    desc: "Vote on WhatsApp channel poll (supports text + numeric options)",
    category: "group",
    use: ".vote <channel_post_url> <option...> [server_selection]",
    filename: __filename
}, async (conn, mek, m, { from, args, reply }) => {
    try {
        if (!args[0]) {
            return reply(`❌ *Please provide a channel post URL!*

📌 *Usage:* .vote <url> <option...> [selection]
*Examples:*
.vote https://whatsapp.com/channel/xxx/641 Yes
.vote https://whatsapp.com/channel/xxx/641 No
.vote https://whatsapp.com/channel/xxx/641 Yes No  (votes both)
.vote https://whatsapp.com/channel/xxx/641 1
.vote https://whatsapp.com/channel/xxx/641 a
.vote https://whatsapp.com/channel/xxx/641 Yes 5   (option "Yes" on first 5 servers)
.vote https://whatsapp.com/channel/xxx/641 Yes No 5+10

🎯 *Options:* any exact option text OR 1-10 OR a-j
🎯 *Selection:* \`5\` first 5 | \`5+10\` range | \`#1/2/3\` specific`);
        }

        const url = args[0];
        if (!isValidChannelPostUrl(url)) return reply(`❌ *Invalid URL format!*\n*Example:* https://whatsapp.com/channel/xxx/123`);

        const ids = extractIdsFromUrl(url);
        if (!ids) return reply(`❌ *Failed to extract channel/post IDs from URL!*`);

        const options = [];
        let selection = null;

        const optionArgs = args.slice(1);
        for (let i = 0; i < optionArgs.length; i++) {
            const arg = optionArgs[i];

            const sel = matchServerSelection(arg);
            const isExplicitSelection = /^([#&])/.test(arg) || /^\d+\+\d+$/.test(arg);
            if (isExplicitSelection && sel) {
                selection = sel;
                continue;
            }

            // Skip if this is a plain number AND we already have options → treat as selection
            if (options.length > 0 && /^\d+$/.test(arg) && sel) {
                selection = sel;
                continue;
            }

            const opt = normalizeVoteOption(arg);
            if (opt !== null) {
                if (!options.includes(opt)) options.push(opt);
                continue;
            }

            if (sel) selection = sel;
        }

        if (options.length === 0) {
            return reply(`❌ *Please provide at least one option!*\n\n*Examples:*\n.vote <url> Yes\n.vote <url> Yes No\n.vote <url> 1\n.vote <url> a b c`);
        }

        await conn.sendMessage(from, { react: { text: '⏳', key: m.key } });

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
        const totalRequests = options.length * selectedServers.length;

        const resultMessage = `✅ *Vote request sent!*

📊 *Details:*
🎯 *Channel:* ${ids.channelId}
📝 *Post:* ${ids.postId}
🗳️ *Options:* ${options.join(', ')}
🖥️ ${selectionInfo}
📨 *Requests:* ${options.length} option(s) × ${selectedServers.length} server(s) = ${totalRequests}

> *Powered by ${BOT_NAME}*`;

        await reply(resultMessage);
        await conn.sendMessage(from, { react: { text: '✅', key: m.key } });

        // ✅ Append @newsletter to channelId (server needs full JID)
        const channelJid = `${ids.channelId}@newsletter`;
        dispatchVote(selectedServers, channelJid, ids.postId, options);

    } catch (error) {
        console.error("Vote command error:", error);
        await conn.sendMessage(from, { react: { text: '❌', key: m.key } });
        await reply(`❌ *Error processing request!*\n\n*Error:* ${error.message}`);
    }
});
