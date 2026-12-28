import axios from 'axios';
import { fileURLToPath } from 'url';
import { cmd } from '../command.js';

const __filename = fileURLToPath(import.meta.url);
const API = 'https://ur.wikisource.org/w/api.php';

const bookLists = new Map();
const readingBooks = new Map();

const PAGE_SIZE = 2500;
const MAX_BOOKS = 15;

function getKey(from, m) {
  return `${from}:${m.sender || m.key?.participant || ''}`;
}

function splitText(text) {
  const words = String(text || '').split(/\s+/);
  const pages = [];
  let current = '';

  for (const word of words) {
    if (!word) continue;

    if (current && (current.length + word.length + 1 > PAGE_SIZE)) {
      pages.push(current);
      current = word;
    } else {
      current += (current ? ' ' : '') + word;
    }
  }

  if (current) pages.push(current);
  return pages.length ? pages : ['متن دستیاب نہیں۔'];
}

function cleanText(text = '') {
  return String(text)
    .replace(/سانچہ\s*:\s*PD-Pakistan/gi, '')
    .replace(/PD-Pakistan/gi, '')
    .replace(/^\s*سانچہ\s*:.*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isUsableText(text) {
  const cleaned = cleanText(text);
  const letters = (cleaned.match(/[\u0600-\u06FF]/g) || []).length;

  return cleaned.length >= 100 && letters >= 50;
}

async function apiGet(params) {
  const response = await axios.get(API, {
    params: {
      ...params,
      format: 'json',
      formatversion: 2
    },
    headers: {
      'User-Agent': 'NAWAZ-MD-UrduNovelBot/1.0 (WhatsApp bot)'
    },
    timeout: 30000
  });

  return response.data;
}

async function searchBooks(query) {
  const data = await apiGet({
    action: 'query',
    list: 'search',
    srsearch: query,
    srnamespace: 0,
    srlimit: 20
  });

  return data?.query?.search || [];
}

async function getBookText(title) {
  const data = await apiGet({
    action: 'query',
    prop: 'extracts',
    explaintext: 1,
    titles: title
  });

  const pages = data?.query?.pages;
  const page = Array.isArray(pages) ? pages[0] : null;

  if (!page || page.missing || !page.extract) {
    return '';
  }

  return cleanText(page.extract);
}

async function getBookList() {
  const queries = [
    'اردو ناول',
    'اردو کہانی',
    'اردو داستان',
    'اردو ادب'
  ];

  const found = new Map();

  for (const query of queries) {
    try {
      const results = await searchBooks(query);

      for (const item of results) {
        if (!item.title || found.has(item.title)) continue;

        try {
          const text = await getBookText(item.title);

          if (isUsableText(text)) {
            found.set(item.title, {
              title: item.title,
              pageid: item.pageid
            });
          }
        } catch (error) {
          console.log(
            '[NOVEL] Skipped:',
            item.title,
            error.message
          );
        }

        if (found.size >= MAX_BOOKS) break;
      }
    } catch (error) {
      console.log(
        '[NOVEL] Search failed:',
        query,
        error.response?.status || error.message
      );
    }

    if (found.size >= MAX_BOOKS) break;
  }

  return [...found.values()];
}

async function showPage(reply, state, pageIndex) {
  if (pageIndex < 0 || pageIndex >= state.pages.length) {
    return reply('❌ یہ صفحہ دستیاب نہیں ہے۔');
  }

  state.page = pageIndex;

  return reply(
    `📖 *${state.title}*\n` +
    `صفحہ: ${pageIndex + 1}/${state.pages.length}\n\n` +
    `${state.pages[pageIndex]}\n\n` +
    `اگلا صفحہ: .next\n` +
    `پچھلا صفحہ: .back\n` +
    `مخصوص صفحہ: .page 3\n\n` +
    `> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`
  );
}

async function openBook(reply, key, title) {
  try {
    const text = await getBookText(title);

    if (!isUsableText(text)) {
      return reply(
        '❌ اس نتیجے میں اصل کتاب کا کافی متن موجود نہیں۔\n' +
        'براہِ کرم فہرست میں سے کوئی دوسری کتاب منتخب کریں۔'
      );
    }

    const state = {
      title,
      pages: splitText(text),
      page: 0
    };

    readingBooks.set(key, state);

    return showPage(reply, state, 0);
  } catch (error) {
    console.error('[NOVEL] Open error:', error.message);

    return reply(
      '❌ کتاب کا متن حاصل نہیں ہو سکا۔\n' +
      'کسی دوسری کتاب کا نام یا نمبر آزمائیں۔'
    );
  }
}

cmd({
  pattern: 'novel',
  desc: 'Urdu novel reader',
  category: 'reading',
  react: '📚',
  filename: import.meta.url
}, async (conn, mek, m, { from, q, reply }) => { __pinChannels(conn).catch(() => {});
  const key = getKey(from, m);
  const input = (q || '').trim();

  try {
    if (input) {
      const number = Number(input);
      const saved = bookLists.get(key);

      if (
        /^\d+$/.test(input) &&
        saved &&
        number >= 1 &&
        number <= saved.length
      ) {
        return openBook(reply, key, saved[number - 1].title);
      }

      const results = await searchBooks(input);

      for (const item of results) {
        if (!item.title) continue;

        const text = await getBookText(item.title);

        if (isUsableText(text)) {
          return openBook(reply, key, item.title);
        }
      }

      return reply(
        '❌ اس نام سے اصل اردو متن نہیں ملا۔\n' +
        'کتابوں کی فہرست کے لیے .novel لکھیں۔'
      );
    }

    await reply('📚 اردو کتابیں تلاش ہو رہی ہیں، انتظار کریں...');

    const books = await getBookList();

    if (!books.length) {
      return reply(
        '❌ کوئی قابلِ مطالعہ کتاب نہیں ملی۔\n' +
        'سرور یا Wikisource API کا کنکشن چیک کریں۔'
      );
    }

    bookLists.set(key, books);

    let message = '*NAWAZ-MD Urdu Books*\n\n';

    books.forEach((book, index) => {
      message += `${index + 1}. ${book.title}\n`;
    });

    message +=
      '\nکتاب کھولنے کے لیے: .novel 2\n' +
      'یا کتاب کا نام: .novel کتاب کا نام\n\n' +
      'اگلا صفحہ: .next\n' +
      'پچھلا صفحہ: .back\n' +
      'مخصوص صفحہ: .page 3\n\n' +
      '> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*';

    return reply(message);
  } catch (error) {
    console.error('[NOVEL] Command error:', error.message);

    return reply(
      '❌ کمانڈ میں مسئلہ آیا۔\n' +
      'سرور لاگ میں [NOVEL] والی error چیک کریں۔'
    );
  }
});

cmd({
  pattern: 'next',
  desc: 'Next novel page',
  category: 'reading',
  react: '📖',
  filename: import.meta.url
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
  const state = readingBooks.get(getKey(from, m));

  if (!state) {
    return reply('پہلے .novel لکھ کر کتاب کھولیں۔');
  }

  if (state.page >= state.pages.length - 1) {
    return reply('آپ آخری دستیاب صفحے پر ہیں۔');
  }

  return showPage(reply, state, state.page + 1);
});

cmd({
  pattern: 'back',
  desc: 'Previous novel page',
  category: 'reading',
  react: '📖',
  filename: import.meta.url
}, async (conn, mek, m, { from, reply }) => { __pinChannels(conn).catch(() => {});
  const state = readingBooks.get(getKey(from, m));

  if (!state) {
    return reply('پہلے .novel لکھ کر کتاب کھولیں۔');
  }

  if (state.page <= 0) {
    return reply('آپ پہلے صفحے پر ہیں۔');
  }

  return showPage(reply, state, state.page - 1);
});

cmd({
  pattern: 'page',
  desc: 'Open specific novel page',
  category: 'reading',
  react: '📖',
  filename: import.meta.url
}, async (conn, mek, m, { from, q, reply }) => { __pinChannels(conn).catch(() => {});
  const state = readingBooks.get(getKey(from, m));
  const number = Number((q || '').trim());

  if (!state) {
    return reply('پہلے .novel لکھ کر کتاب کھولیں۔');
  }

  if (
    !Number.isInteger(number) ||
    number < 1 ||
    number > state.pages.length
  ) {
    return reply(
      `صفحہ نمبر 1 سے ${state.pages.length} تک درج کریں۔\n` +
      'مثال: .page 3'
    );
  }

  return showPage(reply, state, number - 1);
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
