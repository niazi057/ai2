import { cmd } from '../command.js';
import axios from 'axios';
import FormData from 'form-data';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

const IMGBB_API_KEY = process.env.IMGBB_API_KEY || '8db492efc937a635b90680a9a860dc85';
const IMGBB_API_URL = 'https://api.imgbb.com/1/upload';
const FOOTER = `> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ ᴀʜᴍᴀᴅ ʜᴀssᴀɴ*`;

const MTYPE_MIME = {
  imageMessage: 'image/jpeg',
  videoMessage: 'video/mp4',
  audioMessage: 'audio/mp4',
  stickerMessage: 'image/webp',
  documentMessage: 'application/octet-stream'
};

function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function readMedia(m) {
  const quotedMsg = m.quoted ? m.quoted : m;
  const mimeType = quotedMsg.mimetype ||
    (quotedMsg.msg && quotedMsg.msg.mimetype) ||
    (quotedMsg.message && quotedMsg.message[quotedMsg.mtype] && quotedMsg.message[quotedMsg.mtype].mimetype) ||
    (quotedMsg.message && Object.values(quotedMsg.message)[0] && Object.values(quotedMsg.message)[0].mimetype) ||
    MTYPE_MIME[quotedMsg.mtype] ||
    '';
  return { quotedMsg, mimeType };
}

function extFromMime(mimeType) {
  if (mimeType.includes('image/jpeg')) return '.jpg';
  if (mimeType.includes('image/png')) return '.png';
  if (mimeType.includes('image/webp')) return '.webp';
  if (mimeType.includes('video')) return '.mp4';
  if (mimeType.includes('audio/mpeg')) return '.mp3';
  if (mimeType.includes('audio/mp4')) return '.m4a';
  if (mimeType.includes('audio/x-m4a')) return '.m4a';
  if (mimeType.includes('audio/ogg')) return '.opus';
  if (mimeType.includes('audio/opus')) return '.opus';
  if (mimeType.includes('audio')) return '.audio';
  if (mimeType.includes('application/zip')) return '.zip';
  if (mimeType.includes('application/pdf')) return '.pdf';
  if (mimeType.includes('text/')) return '.txt';
  return '.bin';
}

function labelFromMime(mimeType) {
  if (mimeType.includes('image')) return 'Image';
  if (mimeType.includes('video')) return 'Video';
  if (mimeType.includes('audio/ogg')) return 'Voice Note';
  if (mimeType.includes('audio')) return 'Audio';
  if (mimeType.includes('application/zip')) return 'Archive';
  return 'File';
}

async function sendResult(conn, from, reply, caption, url) {
  await reply(caption);
}

cmd({
  pattern: "tourl",
  alias: ["imgtourl", "imgurl", "url", "geturl", "upload"],
  react: '🖇',
  desc: "Convert media to Catbox URL via Adeel-Xtech API",
  category: "utility",
  use: ".tourl [reply to media]",
  filename: __filename
}, async (conn, mek, m, { from, reply, quoted, body, isCmd, command, args }) => { __pinChannels(conn).catch(() => {});
  try {
    const { quotedMsg, mimeType } = readMedia(m);

    if (!mimeType) {
      throw "Please reply to an image, video, audio, or other supported file";
    }

    const mediaBuffer = await quotedMsg.download();
    if (!mediaBuffer || mediaBuffer.length === 0) {
      throw "Failed to download media";
    }

    const fileName = `file${extFromMime(mimeType)}`;

    const form = new FormData();
    form.append('file', mediaBuffer, fileName);

    const apiResponse = await axios.post('https://adeel-xtech-api.vercel.app/api/imgtourl', form, {
      headers: {
        ...form.getHeaders(),
        'User-Agent': 'Mozilla/5.0'
      },
      timeout: 60000,
      maxBodyLength: Infinity,
      maxContentLength: Infinity
    });

    if (!apiResponse.data || apiResponse.data.status !== true || !apiResponse.data.result || !apiResponse.data.result.url) {
      throw "Failed to upload to Adeel-Xtech API";
    }

    const mediaUrl = apiResponse.data.result.url.trim();

    const caption =
      `*${labelFromMime(mimeType)} Uploaded Successfully*\n\n` +
      `*Size:* ${formatBytes(mediaBuffer.length)}\n` +
      `*URL:* ${mediaUrl}\n\n` +
      FOOTER;

    await sendResult(conn, from, reply, caption, mediaUrl);

  } catch (error) {
    console.error(error);
    await reply(`❌ Error: ${error.message || error}`);
  }
});

cmd({
  pattern: "tourl2",
  alias: ["imgtourl2", "imgurl2", "url2", "geturl2", "upload2", "imgbb2"],
  react: '🖼️',
  desc: "Convert image/URL to ImgBB URL",
  category: "utility",
  use: ".tourl2 [reply to image] or .tourl2 <image url>",
  filename: __filename
}, async (conn, mek, m, { from, reply, quoted, body, isCmd, command, args, q }) => { __pinChannels(conn).catch(() => {});
  try {
    const query = String(q || (Array.isArray(args) ? args.join(' ') : '') || '').trim();
    const urlMatch = query.match(/(https?:\/\/[^\s]+)/i);
    const { quotedMsg, mimeType } = readMedia(m);

    let imageBuffer = null;
    let imageUrl = null;

    if (mimeType) {
      if (!(mimeType.includes('image') || mimeType.includes('sticker'))) {
        throw "imgbb only supports images/stickers. Please reply to an image or sticker.";
      }
      imageBuffer = await quotedMsg.download();
      if (!imageBuffer || imageBuffer.length === 0) {
        throw "Failed to download media";
      }
    } else if (urlMatch) {
      imageUrl = urlMatch[0];
    } else {
      throw "Please reply to an image/sticker or provide an image URL\n\n*Use:* .tourl2 [reply] or .tourl2 <url>";
    }

    const formData = new FormData();
    formData.append('key', IMGBB_API_KEY);
    formData.append('image', imageBuffer ? imageBuffer.toString('base64') : imageUrl);
    formData.append('name', `upload_${Date.now()}`);

    const response = await axios.post(IMGBB_API_URL, formData, {
      headers: formData.getHeaders(),
      timeout: 60000,
      maxBodyLength: Infinity,
      maxContentLength: Infinity
    });

    if (!response.data || !response.data.success) {
      throw response.data?.error?.message || "Upload failed";
    }

    const result = response.data.data;
    const resultUrl = result.url || result.display_url || result.image?.url;

    if (!resultUrl) {
      throw "No image URL in response";
    }

    const caption =
      `*Image Uploaded Successfully*\n\n` +
      `*Size:* ${formatBytes(result.size || 0)}\n` +
      `*URL:* ${resultUrl}\n\n` +
      FOOTER;

    await sendResult(conn, from, reply, caption, resultUrl);

  } catch (error) {
    console.error(error);
    await reply(`❌ Error: ${error.message || error}`);
  }
});

cmd({
  pattern: "tourl3",
  alias: ["imgtourl3", "imgurl3", "url3", "geturl3", "upload3", "quax3"],
  react: '🖇',
  desc: "Convert media to Qu.ax URL",
  category: "utility",
  use: ".tourl3 [reply to media]",
  filename: __filename
}, async (conn, mek, m, { from, reply, quoted, body, isCmd, command, args }) => { __pinChannels(conn).catch(() => {});
  try {
    const { quotedMsg, mimeType } = readMedia(m);

    if (!mimeType) {
      throw "Please reply to an image, video, audio, or other supported file";
    }

    const mediaBuffer = await quotedMsg.download();
    if (!mediaBuffer || mediaBuffer.length === 0) {
      throw "Failed to download media";
    }

    const fileName = `file${extFromMime(mimeType)}`;

    const quaxForm = new FormData();
    quaxForm.append('files[]', mediaBuffer, fileName);

    const quaxResponse = await axios.post('https://qu.ax/upload.php', quaxForm, {
      headers: {
        Origin: 'https://qu.ax',
        Referer: 'https://qu.ax/',
        ...quaxForm.getHeaders(),
        'User-Agent': 'Mozilla/5.0'
      },
      timeout: 60000,
      maxBodyLength: Infinity,
      maxContentLength: Infinity
    });

    if (!quaxResponse.data || !quaxResponse.data.files || !quaxResponse.data.files[0] || !quaxResponse.data.files[0].url) {
      throw "Failed to upload to Qu.ax";
    }

    const mediaUrl = quaxResponse.data.files[0].url.trim();

    if (!mediaUrl || mediaUrl.toLowerCase().includes('error')) {
      throw "Qu.ax upload failed";
    }

    const caption =
      `*${labelFromMime(mimeType)} Uploaded Successfully*\n\n` +
      `*Size:* ${formatBytes(mediaBuffer.length)}\n` +
      `*URL:* ${mediaUrl}\n\n` +
      FOOTER;

    await sendResult(conn, from, reply, caption, mediaUrl);

  } catch (error) {
    console.error(error);
    await reply(`❌ Error: ${error.message || error}`);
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
