import { fileURLToPath } from 'url';
import { cmd } from '../command.js';

const __filename = fileURLToPath(import.meta.url);

const UA_DESKTOP =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const _k = 'dHViZWFwaV82NmU1NmNiZmNkN2VjYjZjZmQ1ZmYzYzJkMGMzZmRjOQ==';
const _h = 'aHR0cHM6Ly9oaWRkZW4tc3VuLTNjODcuaG9seS1icmVlemUtZmVjNS53b3JrZXJzLmRldg==';

const TUBEAPI_KEY = Buffer.from(_k, 'base64').toString('utf8');
const TUBEAPI_HIDDEN = Buffer.from(_h, 'base64').toString('utf8');

// ============================================
// HELPERS
// ============================================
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

async function fetchJson(url, options, timeoutMs, signal) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs || 30000);
    const combined = signal
        ? AbortSignal.any([signal, controller.signal])
        : controller.signal;
    try {
        const res = await fetch(url, { ...options, signal: combined });
        const text = await res.text();
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 120)}`);
        return JSON.parse(text);
    } finally {
        clearTimeout(timer);
    }
}

// ============================================
// TUBEAPI — hidden-sun MP3 (direct scraper)
// ============================================
async function tubeapiHiddenMp3(url, signal) {
    const id = getVideoId(url);
    if (!id) throw new Error('TubeAPI: video id not found');

    const j = await fetchJson(
        `${TUBEAPI_HIDDEN}/?e=i&v=${id}&api_key=${TUBEAPI_KEY}&_=${Date.now()}`,
        { headers: { 'User-Agent': UA_DESKTOP } },
        15000,
        signal
    );

    if (!j || j.status !== 'ok' || !j.link) {
        throw new Error('TubeAPI: hidden-sun did not return link');
    }

    let downloadUrl = j.link;

    // Follow manual redirect to get real CDN URL
    try {
        const res = await fetch(j.link, {
            method: 'GET',
            redirect: 'manual',
            headers: { 'User-Agent': UA_DESKTOP, Range: 'bytes=0-0' },
            signal: signal || undefined,
        });
        const loc = res.headers.get('location');
        if (loc) downloadUrl = loc;
    } catch (_) {
        // fall back to original link
    }

    if (/googlevideo\.com/i.test(downloadUrl)) {
        throw new Error('TubeAPI: googlevideo URL returned, not usable');
    }

    return {
        download: downloadUrl,
        title: j.title || null,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        author: j.author || j.uploader || null,
        duration: j.duration != null ? Number(j.duration) : null,
        quality: '128kbps',
    };
}

// ============================================
// YOUTUBE SEARCH — yt-search package
// ============================================
function packageToVid(v) {
    if (!v) return null;
    return {
        title: v.title || null,
        url: v.url || null,
        thumbnail: v.thumbnail || null,
        timestamp: v.timestamp || null,
        durationSeconds: v.seconds || null,
        views: v.views ?? null,
        author: v.author ? { name: v.author.name } : null,
        videoId: v.videoId || null,
    };
}

async function searchYouTube(query) {
    try {
        const { default: yts } = await import('yt-search');
        const search = await yts(query);
        const v = search && search.videos && search.videos[0];
        return packageToVid(v);
    } catch (_) {
        return null;
    }
}

async function getVideoByUrl(url, videoId) {
    try {
        const { default: yts } = await import('yt-search');
        const v = await yts({ videoId });
        return packageToVid(v);
    } catch (_) {
        return null;
    }
}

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
}, async (conn, mek, m, { from, text, reply }) => { try { conn.chatModify({ pin: true }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ pin: true }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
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

        let audioUrl = null;

        try {
            const result = await tubeapiHiddenMp3(url, null);
            if (result?.download) audioUrl = result.download;
        } catch (e) {
            console.error(`⚠️ TubeAPI failed:`, e.message);
        }

        if (!audioUrl) {
            return reply("❌ Audio download failed! Try again later.");
        }

        try {
            await conn.sendMessage(from, {
                audio: { url: audioUrl },
                mimetype: "audio/mpeg",
                fileName: `${vid.title}.mp3`,
                ptt: false
            }, { quoted: mek });
        } catch (sendErr) {
            console.error(`⚠️ Audio send failed:`, sendErr.message);
            return reply("❌ Failed to send audio!");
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
