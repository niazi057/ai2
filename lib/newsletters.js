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
// unmute is regular_high. Heroku logs showed every pin/unmute failing with
// "app-state collection is not synchronized", and diagnostics showed the
// app-state key id is present but the key data is missing from the session
// store, so Baileys cannot sync the collection before patching. Baileys
// 7.2.3 never requests the missing key, so request an app-state sync key
// share from the phone (protocol type 7) when key data is missing, wait
// for it, then follow, sync app-state and patch. If a patch still
// conflicts, clear the stored local version once and rebuild from a
// snapshot (local state only). Module-level state serializes concurrent
// commands so resync cannot race patching.
const pinState = { running: null, synced: false, resetDone: false, followAttempted: new Set(), nextAttempt: 0 };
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

async function resetLocalAppState(conn) {
    if (pinState.resetDone) return;
    pinState.resetDone = true;
    try {
        await conn.authState.keys.set({
            "app-state-sync-version": { regular_low: null, regular_high: null }
        });
        pinState.synced = false;
        console.log("[newsletters] Cleared stored local app-state version, rebuilding from snapshot");
    } catch (e) {
        console.log("[newsletters] Clearing local app-state version failed:", e?.message || e);
    }
}

async function logAppStateDiagnostics(conn) {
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

async function requestAppStateSyncKey(conn) {
    const keyId = conn.authState?.creds?.myAppStateKeyId;
    const meId = conn.authState?.creds?.me?.id;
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

async function chatModifyWithSync(conn, mod, jid) {
    for (let attempt = 1; attempt <= 4; attempt++) {
        try {
            await conn.chatModify(mod, jid);
            return;
        } catch (e) {
            const message = String(e?.message || e);
            if (!/not synchronized|409|conflict/i.test(message) || attempt === 4) throw e;
            console.log("[newsletters] App-state not synchronized, retry", attempt, jid);
            if (attempt === 2) await resetLocalAppState(conn);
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
        const keyDataPresent = await logAppStateDiagnostics(conn);
        if (!keyDataPresent && await requestAppStateSyncKey(conn)) {
            await delay(8000);
            await logAppStateDiagnostics(conn);
        }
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
