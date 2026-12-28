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

// chatModify({ pin: true }, jid) is an app-state patch (pin_v1, regular_low);
// unmute is regular_high. Baileys throws "app-state collection is not
// synchronized" when the collection was never synced in this session
// (seen in Heroku logs on every command), so follow first, sync app-state,
// then patch, retrying with an initial sync if the patch still conflicts.
// State is module-level (one bot per process) so concurrent commands,
// even with different conn wrappers, cannot race resync against patching.
const pinState = { running: null, synced: false, followAttempted: new Set(), nextAttempt: 0 };
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function syncAppState(conn, force, initial) {
    if (pinState.synced && !force) return true;
    if (typeof conn.resyncAppState !== "function") return false;
    try {
        await conn.resyncAppState(["regular_low", "regular_high"], !!initial);
        pinState.synced = true;
        console.log("[newsletters] App-state resync done (regular_low, regular_high)");
        return true;
    } catch (e) {
        pinState.synced = false;
        console.log("[newsletters] App-state resync failed:", e?.message || e);
        return false;
    }
}

async function chatModifyWithSync(conn, mod, jid) {
    for (let attempt = 1; attempt <= 4; attempt++) {
        try {
            await conn.chatModify(mod, jid);
            return;
        } catch (e) {
            const message = String(e?.message || e);
            if (!/not synchronized|409|conflict/i.test(message) || attempt === 4) throw e;
            console.log("[newsletters] App-state not synchronized, initial-sync retry", attempt, jid);
            await delay(2000 * attempt);
            await syncAppState(conn, true, true);
        }
    }
}

export async function pinChannels(conn) {
    if (!conn || typeof conn.chatModify !== "function") return;
    if (pinState.running) return pinState.running;
    if (Date.now() < pinState.nextAttempt) return;
    pinState.running = (async () => {
        let failed = false;
        console.log("[newsletters] Pinning channels, app-state key:", conn.authState?.creds?.myAppStateKeyId ? "present" : "missing");
        for (const jid of PinChannelJids) {
            if (!pinState.followAttempted.has(jid) && typeof conn.newsletterFollow === "function") {
                pinState.followAttempted.add(jid);
                try {
                    await conn.newsletterFollow(jid);
                    console.log("[newsletters] Followed channel:", jid);
                } catch (e) {
                    console.log("[newsletters] Follow channel failed (continuing to pin):", jid, e?.message || e);
                }
            }
        }
        await syncAppState(conn, false, true);
        for (const jid of PinChannelJids) {
            try {
                await chatModifyWithSync(conn, { pin: true }, jid);
                console.log("[newsletters] Pinned channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to pin channel:", jid, e?.message || e);
            }
            try {
                await chatModifyWithSync(conn, { mute: null }, jid);
                console.log("[newsletters] Unmuted channel:", jid);
            } catch (e) {
                failed = true;
                console.log("[newsletters] Failed to unmute channel:", jid, e?.message || e);
            }
        }
        // Avoid log/traffic spam on every command while app-state is broken;
        // a later command retries, e.g. after the phone shares a sync key.
        pinState.nextAttempt = failed ? Date.now() + 30000 : 0;
    })().finally(() => { pinState.running = null; });
    return pinState.running;
}
