import axios from "axios";
import { cmd } from "../command.js";

// Ahmad MD YouTube play / video
// Backend: Qadeer XTech APIs (search + play/video race engines)
const API = "https://qadeerxd-apis.vercel.app";

async function searchFirst(query) {
    const res = await axios.get(`${API}/search/youtube`, {
        params: { q: query },
        timeout: 30000
    });
    const first = res.data?.results?.[0];
    if (!first) throw new Error("No results found");
    return first;
}

// Primary downloader: /downloader/ytmp3
async function getAudioByDownloader(url) {
    const res = await axios.get(`${API}/downloader/ytmp3`, {
        params: { url },
        timeout: 120000
    });
    const r = res.data?.result;
    const downloadUrl = r?.downloadUrl || r?.download_url;
    if (!res.data?.status || !downloadUrl) throw new Error("downloader/ytmp3 failed");
    return {
        downloadUrl,
        title: r.title,
        channel: r.channel,
        durationLabel: r.durationLabel,
        thumbnail: r.thumbnail
    };
}

// Fallback downloader: /media/play
async function getAudioByMediaPlay(query) {
    const res = await axios.get(`${API}/media/play`, {
        params: { query },
        timeout: 120000
    });
    const downloadUrl = res.data?.downloadUrl;
    if (!res.data?.status || !downloadUrl) throw new Error("media/play failed");
    return { downloadUrl };
}

// Race: pehle ytmp3, fail ho to media/play
async function getAudio(url, query) {
    try {
        return await getAudioByDownloader(url);
    } catch (e1) {
        console.error("ytmp3 failed, trying media/play:", e1.message);
        return await getAudioByMediaPlay(query);
    }
}

function card(kind, meta) {
    return [
        `╭─❖ ᴀʜᴍᴀᴅ ᴍᴅ ❖─╮`,
        ``,
        `🎧 *${kind}*`,
        ``,
        `🎵 *Title:* ${meta.title || "Unknown"}`,
        `⏱️ *Duration:* ${meta.duration || meta.durationLabel || "Unknown"}`,
        meta.views != null ? `👀 *Views:* ${Number(meta.views).toLocaleString("en-US")}` : null,
        (meta.author || meta.channel) ? `📺 *Author:* ${meta.author || meta.channel}` : null,
        `📥 *Status:* Downloading...`,
        ``,
        `© ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀꜱꜱᴀɴ`
    ].filter(Boolean).join("\n");
}

cmd({
    pattern: "play",
    alias: ["yts", "song", "ytmp3", "music"],
    use: ".play <song name>",
    desc: "Search and download song audio from YouTube.",
    category: "download",
    react: "🎵",
    filename: import.meta.filename || __filename
}, async (conn, mek, m, { from, q, reply }) => {
    try {
        if (!q) return reply("🎵 Song ka naam do!\nExample: .play awara");
        const meta = await searchFirst(q);
        if (meta.thumbnail) {
            await conn.sendMessage(from, {
                image: { url: meta.thumbnail },
                caption: card("PLAY", meta)
            }, { quoted: mek });
        } else {
            await reply(card("PLAY", meta));
        }
        const audio = await getAudio(meta.url || q, meta.url || q);
        await conn.sendMessage(from, {
            audio: { url: audio.downloadUrl },
            mimetype: "audio/mpeg",
            ptt: false,
            fileName: `${(audio.title || meta.title || "ahmad-md").slice(0, 60)}.mp3`
        }, { quoted: mek });
    } catch (e) {
        console.error("AHMAD PLAY ERROR:", e.message);
        reply(`❌ Error: ${e.message}`);
    }
});

cmd({
    pattern: "video",
    alias: ["ytmp4", "ytv", "ytvideo"],
    use: ".video <video name>",
    desc: "Search and download video from YouTube.",
    category: "download",
    react: "🎬",
    filename: import.meta.filename || __filename
}, async (conn, mek, m, { from, q, reply }) => {
    try {
        if (!q) return reply("🎬 Video ka naam do!\nExample: .video awara");
        const meta = await searchFirst(q);
        if (meta.thumbnail) {
            await conn.sendMessage(from, {
                image: { url: meta.thumbnail },
                caption: card("VIDEO", meta)
            }, { quoted: mek });
        } else {
            await reply(card("VIDEO", meta));
        }
        const res = await axios.get(`${API}/media/video`, {
            params: { query: meta.url || q },
            timeout: 120000
        });
        const downloadUrl = res.data?.downloadUrl;
        if (!res.data?.status || !downloadUrl) {
            return reply("❌ Video download nahi ho saka, dobara try karo.");
        }
        await conn.sendMessage(from, {
            video: { url: downloadUrl },
            mimetype: "video/mp4",
            caption: `🎬 *${meta.title || "Video"}*\n\n© ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀꜱꜱᴀɴ`
        }, { quoted: mek });
    } catch (e) {
        console.error("AHMAD VIDEO ERROR:", e.message);
        reply(`❌ Error: ${e.message}`);
    }
});
