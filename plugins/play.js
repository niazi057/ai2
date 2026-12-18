// AHMAD MD
import { fileURLToPath } from 'url';
import { cmd } from '../command.js';
import axios from 'axios';

const __filename = fileURLToPath(import.meta.url);

const AUDIO_API_BASE = "https://erfan-api.onrender.com/api/ytmp3";
const YTS_API_BASE = "https://erfan-api.onrender.com/api/yts";
const YTS_API_TIMEOUT = 15000;

function getVideoId(url) {
    if (!url || typeof url !== 'string') return null;

    const patterns = [
        /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
        /(?:m\.youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/watch\/)([a-zA-Z0-9_-]{11})/,
        /(?:music\.youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) return match[1];
    }

    return null;
}

// ============================================
// YOUTUBE SEARCH — PEHLE API, FAIL HO TO PACKAGE BACKUP
// - Pehle erfan-api yts API se search:
//   GET https://erfan-api.onrender.com/api/yts?q=<query>
//   Jawab: { ok, title, thumbnail, author, duration,
//            download (watch URL), durationSeconds, videoId, views }
// - Agar API fail ho (ok:false / no download / timeout) to
//   backup mein yt-search package use karo. Package aaj
//   kharab hai to kal fix ho jaye ga — is liye backup mein hai.
// - Dono ka jawab ek hi `vid` shape mein milta hai:
//   { title, url, thumbnail, timestamp, views, author:{name}, videoId }
//   taake neeche wale commands ko koi farq na pare.
// ============================================

// API ka jawab (ek result) ko bot ke `vid` shape mein badlo.
function apiToVid(data) {
    if (!data || data.ok !== true || !data.download) return null;
    return {
        title: data.title || null,
        url: data.download,
        thumbnail: data.thumbnail || null,
        timestamp: data.duration || null,
        durationSeconds: data.durationSeconds || null,
        views: data.views ?? null,
        author: data.author ? { name: data.author } : null,
        videoId: data.videoId || null,
    };
}

// Naam se search: pehle API, fail ho to yt-search package.
async function searchYouTube(query) {
    try {
        const { data } = await axios.get(YTS_API_BASE + '?q=' + encodeURIComponent(query), { timeout: YTS_API_TIMEOUT });
        const vid = apiToVid(data);
        if (vid) return vid;
    } catch (_) { /* API fail -> package backup */ }
    try {
        const { default: yts } = await import('yt-search');
        const search = await yts(query);
        const v = search && search.videos && search.videos[0];
        return v || null;
    } catch (_) {
        return null;
    }
}

// Link se video: pehle API (?url=), fail ho to yt-search package.
// NOTE: API link par sirf link + thumbnail deta hai, title nahi —
// is liye agar API se title na mile to package se poori detail
// (title/author/duration) li jati hai. Dono fail ho jayein to
// API wala aadha vid bhi chalega (link + thumbnail to hai).
async function getVideoByUrl(url, videoId) {
    let apiVid = null;
    try {
        const { data } = await axios.get(YTS_API_BASE + '?url=' + encodeURIComponent(url), { timeout: YTS_API_TIMEOUT });
        apiVid = apiToVid(data);
        if (apiVid && apiVid.title) return apiVid;
    } catch (_) { /* API fail -> package backup */ }
    try {
        const { default: yts } = await import('yt-search');
        const v = await yts({ videoId });
        if (v) return v;
    } catch (_) { /* package bhi fail */ }
    return apiVid;
}

// ============================================
// AUDIO API
// ============================================

const getAudioAPIs = (url) => [
    {
        url: `${AUDIO_API_BASE}?url=${encodeURIComponent(url)}`,
        timeout: 30000
    }
];

// ============================================
// COMMAND: PLAY (AUDIO)
// ============================================

cmd({
    pattern: "play",
    alias: ["song", "music", "audio"],
    desc: "Download YouTube audio",
    category: "download",
    react: "🎧",
    filename: __filename
}, async (conn, mek, m, { from, text, reply }) => {
    try {
        if (!text) {
            return reply("❌ Please provide song name\nExample: .play Shape of You");
        }

        let url = text;
        let vid = null;

        if (text.startsWith('http://') || text.startsWith('https://')) {
            if (!text.includes("youtube.com") && !text.includes("youtu.be")) {
                return reply("❌ Please provide a valid YouTube URL!");
            }

            const videoId = getVideoId(text);
            if (!videoId) return reply("❌ Invalid YouTube URL!");

            vid = await getVideoByUrl(text, videoId);
            url = text;
        } else {
            vid = await searchYouTube(text);

            if (!vid) {
                return reply("❌ No song found!");
            }

            url = vid.url;
        }

        if (!vid) return reply("❌ No results found!");

        await conn.sendMessage(from, {
            image: { url: vid.thumbnail },
            caption: `- *AUDIO DOWNLOADER 🎧*
╭━━❐━⪼
┇๏ *Title* - ${vid.title}
┇๏ *Duration* - ${vid.timestamp}
┇๏ *Views* - ${vid.views?.toLocaleString() || 'N/A'}
┇๏ *Author* - ${vid.author?.name || 'Unknown'}
┇๏ *Status* - Downloading...
╰━━❑━⪼
> Powered by AHMAD MD`
        }, { quoted: mek });

        let success = false;
        const audioAPIs = getAudioAPIs(url);

        for (const api of audioAPIs) {
            if (success) break;

            try {
                const response = await axios.get(api.url, {
                    timeout: api.timeout
                });

                const audioUrl =
                    response.data?.ok === true && response.data?.download
                        ? response.data.download
                        : null;

                if (!audioUrl) continue;

                try {
                    await conn.sendMessage(from, {
                        audio: { url: audioUrl },
                        mimetype: "audio/mpeg",
                        fileName: `${vid.title}.mp3`,
                        ptt: false
                    }, { quoted: mek });

                    success = true;
                    break;
                } catch (sendErr) {
                    console.error(`⚠️ Audio send failed:`, sendErr.message);
                }
            } catch (e) {
                console.error(`⚠️ Audio API failed:`, e.message);
            }
        }

        if (!success) {
            return reply("❌ Audio download failed! Try again later.");
        }

        await conn.sendMessage(from, {
            react: { text: '✅', key: m.key }
        });

    } catch (err) {
        console.error("❌ PLAY ERROR:", err);
        
        reply("❌ Error occurred! Please try again later!");

        await conn.sendMessage(from, {
            react: { text: '❌', key: m.key }
        });
    }
});
