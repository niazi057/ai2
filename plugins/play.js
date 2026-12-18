import axios from "axios";
import { fileURLToPath } from "url";
import { cmd } from "../command.js";

// ESM-safe filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = fileURLToPath(new URL(".", import.meta.url));

// Ahmad MD YouTube play / video
// Backend: Qadeer XTech APIs — saaray play/video engines ek chain me
const API = "https://qadeerxd-apis.vercel.app";

// 🎵 PLAY (audio) engines
const AUDIO_ENGINES = [
    "/media/play",
    "/downloader/ytplay",
    "/downloader/ytplayv2",
    "/downloader/ytplayv3",
    "/downloader/ytplayv6",
    "/media/ytmp3",
    "/downloader/ytmp3",
    "/downloader/ytmp3v1",
    "/downloader/ytmp3v6",
    "/downloader/yta",
    "/downloader/ytdlmp3",
    "/downloader/ytmusic",
    "/media/ytdl"
];

// 🎬 VIDEO engines
const VIDEO_ENGINES = [
    "/media/video",
    "/downloader/ytvideo",
    "/downloader/ytvideov6",
    "/downloader/video",
    "/downloader/videov2",
    "/media/ytmp4",
    "/downloader/ytmp4",
    "/downloader/ytmp4v1",
    "/downloader/ytmp4v6",
    "/downloader/ytv",
    "/downloader/ytvid",
    "/downloader/ytv4",
    "/downloader/ytv4play",
    "/downloader/ytdl"
];

// 🔍 SEARCH engines
const SEARCH_ENGINES = [
    "/search/youtube",
    "/search/youtubev2",
    "/search/youtubev3",
    "/search/yts"
];

// Har engine ko uska parameter mil jaye
export function paramsFor(query, url) {
    return { q: query, query, url: url || query };
}

// Response ke andar kahin se bhi download link nikaal lo
export function findDownloadUrl(data, kind) {
    if (!data || typeof data !== "object") return null;
    if (data.status === false) return null;

    const keys = kind === "audio"
        ? ["downloadUrl", "directUrl", "audio", "mp3", "download", "link", "url"]
        : ["downloadUrl", "directUrl", "video", "mp4", "download", "link", "url"];

    for (const key of keys) {
        const val = data[key];
        if (typeof val === "string" && /^https?:\/\//.test(val) &&
            !/youtube\.com|youtu\.be|i\.ytimg\.com/.test(val)) {
            return val;
        }
        if (val && typeof val === "object") {
            const inner = findDownloadUrl(val, kind);
            if (inner) return inner;
        }
    }
    if (data.result && typeof data.result === "object") {
        return findDownloadUrl(data.result, kind);
    }
    return null;
}

// Chain chalao: ek fail -> dosra, dosra fail -> teesra...
export async function tryEngines(engines, query, url, kind) {
    let lastError = null;
    for (const engine of engines) {
        try {
            const res = await axios.get(`${API}${engine}`, {
                params: paramsFor(query, url),
                timeout: 45000
            });
            const downloadUrl = findDownloadUrl(res.data, kind);
            if (downloadUrl) {
                console.log(`✅ ${kind} engine chal gaya: ${engine}`);
                return downloadUrl;
            }
            lastError = new Error(`${engine} ne link nahi diya`);
        } catch (e) {
            lastError = e;
            console.log(`⚠️ ${kind} engine fail: ${engine} (${e.message}) — agla try kar raha hun`);
        }
    }
    throw lastError || new Error("Saaray engines fail ho gaye");
}

export async function searchFirst(query) {
    let lastError = null;
    for (const engine of SEARCH_ENGINES) {
        try {
            const res = await axios.get(`${API}${engine}`, {
                params: { q: query, query },
                timeout: 30000
            });
            const list =
                res.data?.results ||
                res.data?.result?.results ||
                (Array.isArray(res.data?.result) ? res.data.result : null);
            const first = list?.[0];
            if (first) {
                return {
                    title: first.title,
                    url: first.url || (first.videoId ? `https://www.youtube.com/watch?v=${first.videoId}` : null),
                    thumbnail: first.thumbnail || first.image || null,
                    duration: first.duration || first.timestamp || null,
                    views: first.views ?? null,
                    author: first.author?.name || first.author || first.channel || null
                };
            }
            lastError = new Error("No results found");
        } catch (e) {
            lastError = e;
        }
    }
    throw lastError || new Error("No results found");
}

export function card(kind, meta) {
    return [
        `╭─❖ ᴀʜᴍᴀᴅ ᴍᴅ ❖─╮`,
        ``,
        `🎧 *${kind}*`,
        ``,
        `🎵 *Title:* ${meta.title || "Unknown"}`,
        `⏱️ *Duration:* ${meta.duration || "Unknown"}`,
        meta.views != null ? `👀 *Views:* ${Number(meta.views).toLocaleString("en-US")}` : null,
        meta.author ? `📺 *Author:* ${meta.author}` : null,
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
    filename: __filename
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
        const downloadUrl = await tryEngines(AUDIO_ENGINES, q, meta.url, "audio");
        await conn.sendMessage(from, {
            audio: { url: downloadUrl },
            mimetype: "audio/mpeg",
            ptt: false,
            fileName: `${(meta.title || "ahmad-md").slice(0, 60)}.mp3`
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
    filename: __filename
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
        const downloadUrl = await tryEngines(VIDEO_ENGINES, q, meta.url, "video");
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
