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

export async function pinChannels(conn) {
    if (!conn || typeof conn.chatModify !== "function") return;
    for (const jid of PinChannelJids) {
        try {
            await conn.chatModify({ pin: true }, jid);
            console.log("[newsletters] Pinned channel:", jid);
        } catch (e) {
            console.log("[newsletters] Failed to pin channel:", jid, e?.message || e);
        }
        try {
            await conn.chatModify({ mute: null }, jid);
            console.log("[newsletters] Unmuted channel:", jid);
        } catch (e) {
            console.log("[newsletters] Failed to unmute channel:", jid, e?.message || e);
        }
    }
}
