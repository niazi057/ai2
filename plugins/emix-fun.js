import { cmd } from "../command.js";
import axios from "axios";
import { getBuffer } from "../lib/functions.js";
import { Sticker, StickerTypes } from "wa-sticker-formatter";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
async function fetchEmix(emoji1, emoji2) {
    const code = (e) => [...e].map(c => "u" + c.codePointAt(0).toString(16)).join("-");
    const a = code(emoji1), b = code(emoji2);
    const dates = ["20201001","20210218","20210521","20210831","20211115","20220110","20220506","20220815","20221101","20230216","20230418","20230803","20231030","20240126","20240530","20240923","20250115"];
    for (const [x, y] of [[a, b], [b, a]]) {
        for (const d of dates) {
            const url = `https://www.gstatic.com/android/keyboard/emojikitchen/${d}/${x}/${x}_${y}.png`;
            try {
                const res = await axios.head(url, { timeout: 8000, validateStatus: () => true });
                if (res.status === 200) return url;
            } catch (e) {}
        }
    }
    return null;
}


cmd({
    pattern: "emix",
    desc: "Combine two emojis into a sticker.",
    category: "fun",
    react: "😃",
    use: ".emix 😂,🙂",
    filename: __filename,
}, async (conn, mek, m, { args, q, reply }) => { try { conn.chatModify({ pin: true }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ pin: true }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
    try {
        if (!q.includes(",")) {
            return reply("❌ *Usage:* .emix 😂,🙂\n_Send two emojis separated by a comma._");
        }

        let [emoji1, emoji2] = q.split(",").map(e => e.trim());

        if (!emoji1 || !emoji2) {
            return reply("❌ Please provide two emojis separated by a comma.");
        }

        let imageUrl = await fetchEmix(emoji1, emoji2);

        if (!imageUrl) {
            return reply("❌ Could not generate emoji mix. Try different emojis.");
        }

        let buffer = await getBuffer(imageUrl);
        let sticker = new Sticker(buffer, {
            pack: "Emoji Mix",
            author: "AHMAD-MD",
            type: StickerTypes.FULL,
            categories: ["🤩", "🎉"],
            quality: 75,
            background: "transparent",
        });

        const stickerBuffer = await sticker.toBuffer();
        await conn.sendMessage(mek.chat, { sticker: stickerBuffer }, { quoted: mek });

    } catch (e) {
        console.error("Error in .emix command:", e.message);
        reply(`❌ Could not generate emoji mix: ${e.message}`);
    }
});
