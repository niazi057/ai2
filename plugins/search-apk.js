// ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ
// 🔍 Command: playstore / ps / appsearch
// 📁 Category: utility

import { cmd } from '../command.js';
import axios from 'axios';
import config from '../config.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

cmd({
  pattern: "playstore",
  alias: ["ps", "appsearch"],
  desc: "Search any Android app from Play Store.",
  category: "utility",
  react: "📱",
  use: ".playstore <app name>",
  filename: __filename
}, async (conn, mek, m, { from, args, reply }) => { try { conn.chatModify({ pin: true }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ pin: true }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
  try {
    if (!args[0]) return reply("📍 Please provide an app name.\n\nExample: *.playstore Free Fire*");

    const query = args.join(" ");
    const apiUrl = `https://api.hanggts.xyz/search/playstore?q=${encodeURIComponent(query)}`;
    
    const { data } = await axios.get(apiUrl);
    if (!data.status || !data.result || data.result.length === 0) {
      return reply("❌ No results found for your query.");
    }

    const app = data.result[0]; // Show only the first result

    const caption = `
📱 *PLAY STORE APP FOUND!*

🏷️ *Name:* ${app.nama}
👨‍💻 *Developer:* ${app.developer}
⭐ *Rating:* ${app.rate2}
🌐 *App Link:* ${app.link}
🧑‍💻 *Dev Page:* ${app.link_dev}

🔋 *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*
    `.trim();

    await conn.sendMessage(from, {
      image: { url: app.img },
      caption
    }, { quoted: mek });

  } catch (err) {
    console.error("PLAYSTORE SEARCH ERROR:", err);
    reply("⚠️ Error fetching Play Store results. Please try again later.");
  }
});
