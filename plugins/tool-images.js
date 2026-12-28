// ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ
import { cmd } from "../command.js";
import axios from "axios";
import FormData from 'form-data';
import fs from 'fs';
import os from 'os';
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

// Helper function to upload to Catbox
async function uploadToCatbox(buffer, mimeType) {
    let extension = '';
    if (mimeType.includes('image/jpeg')) extension = '.jpg';
    else if (mimeType.includes('image/png')) extension = '.png';
    else extension = '.jpg';

    const tempFilePath = path.join(os.tmpdir(), `temp_${Date.now()}${extension}`);
    fs.writeFileSync(tempFilePath, buffer);

    const form = new FormData();
    form.append('fileToUpload', fs.createReadStream(tempFilePath), `image${extension}`);
    form.append('reqtype', 'fileupload');

    const uploadResponse = await axios.post("https://catbox.moe/user/api.php", form, {
      headers: form.getHeaders()
    });

    const imageUrl = uploadResponse.data;
    fs.unlinkSync(tempFilePath);

    if (!imageUrl) throw "Failed to upload image to Catbox";
    return imageUrl;
}

// ==================== UPSCALE COMMANDS (1-16) ====================

// Upscale 1
cmd({
    pattern: "upscale1",
    alias: ["hd1"],
    desc: "Upscale image with resolution 1",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=1`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 1)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 2
cmd({
    pattern: "upscale2",
    alias: ["hd2"],
    desc: "Upscale image with resolution 2",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=2`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 2)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 3
cmd({
    pattern: "upscale3",
    alias: ["hd3"],
    desc: "Upscale image with resolution 3",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=3`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 3)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 4
cmd({
    pattern: "upscale4",
    alias: ["hd4"],
    desc: "Upscale image with resolution 4",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=4`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 4)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 5
cmd({
    pattern: "upscale5",
    alias: ["hd5"],
    desc: "Upscale image with resolution 5",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=5`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 5)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 6
cmd({
    pattern: "upscale6",
    alias: ["hd6"],
    desc: "Upscale image with resolution 6",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=6`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 6)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 7
cmd({
    pattern: "upscale7",
    alias: ["hd7"],
    desc: "Upscale image with resolution 7",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=7`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 7)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 8
cmd({
    pattern: "upscale8",
    alias: ["hd8"],
    desc: "Upscale image with resolution 8",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=8`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 8)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 9
cmd({
    pattern: "upscale9",
    alias: ["hd9"],
    desc: "Upscale image with resolution 9",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=9`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 9)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 10
cmd({
    pattern: "upscale10",
    alias: ["hd10"],
    desc: "Upscale image with resolution 10",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=10`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 10)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 11
cmd({
    pattern: "upscale11",
    alias: ["hd11"],
    desc: "Upscale image with resolution 11",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=11`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 11)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 12
cmd({
    pattern: "upscale12",
    alias: ["hd12"],
    desc: "Upscale image with resolution 12",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=12`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 12)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 13
cmd({
    pattern: "upscale13",
    alias: ["hd13"],
    desc: "Upscale image with resolution 13",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=13`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 13)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 14
cmd({
    pattern: "upscale14",
    alias: ["hd14"],
    desc: "Upscale image with resolution 14",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=14`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 14)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 15
cmd({
    pattern: "upscale15",
    alias: ["hd15"],
    desc: "Upscale image with resolution 15",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=15`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 15)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Upscale 16
cmd({
    pattern: "upscale16",
    alias: ["hd16"],
    desc: "Upscale image with resolution 16",
    category: "tools",
    react: "🔼",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/upscale?url=${encodedUrl}&resolusi=16`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Upscaled (Resolution 16)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== UNBLUR COMMAND ====================

cmd({
    pattern: "unblur",
    alias: ["sharpen"],
    desc: "Remove blur from image",
    category: "tools",
    react: "✨",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/unblur?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Unblurred Successfully*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== BLUR COMMAND ====================

cmd({
    pattern: "blurface",
    alias: ["blur"],
    desc: "Apply blur effect to image",
    category: "tools",
    react: "🌫️",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/blurface?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Blur Effect Applied*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== REMOVE BG COMMANDS (2) ====================

// Remove BG v1
cmd({
    pattern: "removebg",
    alias: ["nobg1", "rmbg1"],
    desc: "Remove background from image (v1)",
    category: "tools",
    react: "🎨",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/removebg?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Background Removed (v1)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Remove BG v2
cmd({
    pattern: "removebg2",
    alias: ["nobg2", "rmbg2"],
    desc: "Remove background from image (v2)",
    category: "tools",
    react: "🎨",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/v1/removebg?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Background Removed (v2)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== REMINI COMMAND ====================

cmd({
    pattern: "remini",
    alias: ["enhance2", "hd2"],
    desc: "Enhance image quality using Remini",
    category: "tools",
    react: "🌟",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/remini?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Enhanced with Remini*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== ENHANCE COMMANDS (4) ====================

// Enhance 1
cmd({
    pattern: "enhance1",
    alias: ["enh1"],
    desc: "Enhance image with resolution 1",
    category: "tools",
    react: "🔆",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/enhancer?url=${encodedUrl}&resolusi=1`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Enhanced (Resolution 1)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Enhance 4
cmd({
    pattern: "enhance4",
    alias: ["enh4"],
    desc: "Enhance image with resolution 4",
    category: "tools",
    react: "🔆",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/enhancer?url=${encodedUrl}&resolusi=4`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Enhanced (Resolution 4)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Enhance 8
cmd({
    pattern: "enhance8",
    alias: ["enh8"],
    desc: "Enhance image with resolution 8",
    category: "tools",
    react: "🔆",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/enhancer?url=${encodedUrl}&resolusi=8`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Enhanced (Resolution 8)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// Enhance 16
cmd({
    pattern: "enhance16",
    alias: ["enh16"],
    desc: "Enhance image with resolution 16",
    category: "tools",
    react: "🔆",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/enhancer?url=${encodedUrl}&resolusi=16`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Enhanced (Resolution 16)*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
    }
});

// ==================== COLORIZE COMMAND ====================

cmd({
    pattern: "colorize",
    alias: ["color", "addcolor"],
    desc: "Add color to black and white images",
    category: "tools",
    react: "🌈",
    filename: __filename,
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!/image/.test(mime)) return reply("📸 Please reply to an image");
        
        await conn.sendMessage(from, { react: { text: "⏳", key: mek.key } });
        
        const mediaBuffer = await q.download();
        const imageUrl = await uploadToCatbox(mediaBuffer, mime);
        const encodedUrl = encodeURIComponent(imageUrl);
        
        const apiUrl = `https://api.nexray.web.id/tools/colorize?url=${encodedUrl}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });
        
        await conn.sendMessage(from, { 
            image: Buffer.from(response.data), 
            caption: "*✅ Image Colorized Successfully*\n> *🚀 ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*"
        }, { quoted: mek });
        
        await conn.sendMessage(from, { react: { text: "✅", key: mek.key } });
    } catch (e) {
        reply(`❌ Error: ${e.message}`);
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
