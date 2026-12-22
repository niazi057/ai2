// AHMAD-MD
import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
const __filename = fileURLToPath(import.meta.url);

const MEX_METADATA_QUERY_ID = '6563316087068696';

async function resolveChannelJid(conn, inviteId) {
    // 1) Pehle Baileys ka apna function
    try {
        const meta = await conn.newsletterMetadata('invite', inviteId);
        if (meta?.id) return meta.id;
    } catch (e) {
        console.log('[cid] newsletterMetadata fail:', e.message);
    }

    // 2) Fail ho to raw mex query
    try {
        const variables = {
            fetch_creation_time: true,
            fetch_full_image: true,
            fetch_viewer_metadata: true,
            input: { key: inviteId, type: 'INVITE' }
        };
        const result = await conn.query({
            tag: 'iq',
            attrs: { id: conn.generateMessageTag(), type: 'get', to: '@s.whatsapp.net', xmlns: 'w:mex' },
            content: [{ tag: 'query', attrs: { query_id: MEX_METADATA_QUERY_ID }, content: Buffer.from(JSON.stringify({ variables })) }]
        });

        const child = Array.isArray(result?.content) ? result.content.find(c => c?.tag === 'result') : null;
        if (!child?.content) {
            console.log('[cid] result nahi mila:', result);
            return null;
        }

        const raw = Buffer.from(child.content).toString('utf-8');
        console.log('[cid] raw:', raw);

        const m = raw.match(/120363\d{10,}/);
        return m ? `${m[0]}@newsletter` : null;
    } catch (e) {
        console.error('[cid] mex query fail:', e);
        return null;
    }
}

cmd({
    pattern: "cid",
    alias: ["newsletter", "channelid"],
    react: "📡",
    desc: "Get WhatsApp Channel ID from link",
    category: "whatsapp",
    filename: __filename
}, async (conn, mek, m, { q, reply }) => {
    try {
        if (!q) return reply("❎ Channel link do.\n\n*Example:* .cid https://whatsapp.com/channel/xxxxxxxx");

        const match = q.match(/whatsapp\.com\/channel\/([\w-]+)/i);
        if (!match) return reply("⚠️ Invalid channel link.");

        const jid = await resolveChannelJid(conn, match[1]);
        return reply(jid || "❌ Channel ID nahi mili.");
    } catch (error) {
        console.error("❌ Error in .cid plugin:", error);
        reply("⚠️ An unexpected error occurred.");
    }
});
