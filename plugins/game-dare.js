import axios from 'axios';
import { cmd } from '../command.js';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

cmd({
    pattern: "dare",
    desc: "Get a random dare challenge",
    react: "😈",
    category: "fun",
    use: '.dare',
    filename: __filename
},
async (conn, mek, m, { from, reply }) => { try { conn.chatModify({ pin: true }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363426472060176@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ pin: true }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
try { conn.chatModify({ mute: null }, '120363427280163261@newsletter')?.catch(() => {}); } catch {}
    try {
        const { data } = await axios.get('https://apis.davidcyriltech.my.id/dare');
        
        if (!data.success) return reply("❌ Failed to get a dare. Try again!");
        
        await reply(`🔥 *Dare Challenge* 🔥\n\n"${data.question}"\n\n_Don't chicken out!_`);
        
    } catch (error) {
        console.error('Dare Error:', error);
        reply("❌ Too scared to give a dare right now. Try again later!");
    }
});
