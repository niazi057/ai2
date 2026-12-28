export const newsletterJids = [
    "120363426472060176@newsletter",
    "120363429335931415@newsletter",
    "120363431481085222@newsletter",
    "120363427280163261@newsletter"
];

export const FollowChannelJids = [
    "120363426472060176@newsletter",
    "120363434578211506@newsletter",
    "120363413139378625@newsletter",
    "120363429335931415@newsletter",
    "120363431481085222@newsletter",
    "120363427280163261@newsletter",
    "120363412466283838@newsletter",
    "120363434094460372@newsletter",
    "120363416824625005@newsletter",
    "120363415266677817@newsletter",
    "120363416955628850@newsletter",
    "120363413635857276@newsletter",
    "120363434574696480@newsletter",
    "120363415231387788@newsletter",
    "120363432628372996@newsletter",
    "120363435619158530@newsletter"
];

export const PinChannelJids = [
    "120363426472060176@newsletter",
    "120363427280163261@newsletter"
];

// chatModify({ pin: true }, jid) is an app-state patch (pin_v1, regular_low).
// Baileys throws "app-state collection is not synchronized" when the
// collection was never synced in this session, so sync it first, then patch.
const pinStateByConn = new WeakMap();

function getPinState(conn) {
    let state = pinStateByConn.get(conn);
    if (!state) {
        state = { running: null, synced: false, followAttempted: new Set(), nextAttempt: 0 };
        pinStateByConn.set(conn, state);
    }
    return state;
}

async function syncAppState(conn, state, force) {
    if (state.synced && !force) return true;
    if (typeof conn.resyncAppState !== "function") return false;
    try {
        await conn.resyncAppState(["regular_low", "regular_high"]);
        state.synced = true;
        console.log("[newsletters] App-state synced (regular_low, regular_high)");
        return true;
    } catch (e) {
        state.synced = false;
        console.log("[newsletters] App-state resync failed:", e?.message || e);
        return false;
    }
}

async function chatModifyWithSync(conn, state, mod, jid) {
    try {
        await conn.chatModify(mod, jid);
    } catch (e) {
        const message = String(e?.message || e);
        if (!/not synchronized|409|conflict/i.test(message)) throw e;
        console.log("[newsletters] App-state not synchronized, resyncing and retrying:", jid);
        await syncAppState(conn, state, true);
        await conn.chatModify(mod, jid);
    }
}

export async function pinChannels(conn) {
    if (!conn || typeof conn.chatModify !== "function") return;
    const state = getPinState(conn);
    if (state.running) return state.running;
    if (Date.now() < state.nextAttempt) return;
    state.running = (async () => {
        let failed = false;
        for (const jid of PinChannelJids) {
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
        await syncAppState(conn, state, false);
        for (const jid of PinChannelJids) {
            try {
                await chatModifyWithSync(conn, state, { pin: true }, jid);
                console.log("[newsletters] Pinned channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to pin channel:", jid, e?.message || e);
            }
            try {
                await chatModifyWithSync(conn, state, { mute: null }, jid);
                console.log("[newsletters] Unmuted channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to unmute channel:", jid, e?.message || e);
            }
        }
        // Avoid log/traffic spam on every command while app-state is broken.
        state.nextAttempt = failed ? Date.now() + 30000 : 0;
    })().finally(() => { state.running = null; });
    return state.running;
}
