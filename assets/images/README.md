# App images (OnlyMen)

Every Bluesky picture in this folder has been replaced with OnlyMen artwork.
The only exception is `share_instagram.png`, which is Instagram's own logo for
the share button. It stays as it is.

Dakota Alexander made this artwork with Google Gemini's image generator. The
master copies live on the laptop in `C:\OnlyMen\brand\images`, sorted into
folders by where they show up. The table below uses those folder names.

## How to swap a picture

Think of each file as a photo in a frame. To change a picture, swap the photo
and keep the frame:

1. Make the new picture the **same size** (in pixels) as the one it replaces.
2. Save it in the **same format** (`.webp`, `.png` or `.jpg`).
3. Give it the **exact same file name**, and put it in the same place here.
4. Run the app (`pnpm web`) and check the screen it appears on.

No code changes are needed. If the size changes, the picture may get cropped
or squashed.

## What's here

| File | Size | Brand folder | Shows up |
| --- | --- | --- | --- |
| `welcome-modal-bg.jpg` | 1432 x 1025 | welcome | Background of the welcome popup |
| `onboarding/value_prop_1_light.webp` (and `_dark`, `_dim`) | 786 x 786 | signup | End of sign-up, picture 1 (one per theme) |
| `onboarding/value_prop_1_light_borderless.webp` (and `_dark`, `_dim`) | 786 x 786 | signup | End of sign-up, picture 1 on the web |
| `onboarding/value_prop_2_*.webp`, `value_prop_3_*.webp` | 786 x 786 | signup | End of sign-up, pictures 2 and 3 |
| `bookmarks_announcement_nux.webp` | 668 x 209 | popups | "What's new": bookmarks |
| `initial_verification_announcement_1.png` | 706 x 320 | popups | "What's new": verified badge, first picture |
| `initial_verification_announcement_2.png` | 706 x 392 | popups | "What's new": verified badge, OnlyMen ID card |
| `drafts_announcement_nux.webp` | 1572 x 904 | popups | "What's new": drafts |
| `groupchats_announcement_light.webp` (and `_dark`, `_dim`) | 1435 x 962 | popups | "What's new": group chats (one per theme) |
| `activity_notifications_announcement.webp` | 786 x 536 | popups | "What's new": activity notifications |
| `live_now_beta.webp` | 652 x 211 | popups | "What's new": Live Now |
| `invite_friends_announcement_nux.webp` | 754 x 440 | popups | "What's new": invite friends |
| `invite_friends_promo_banner.webp` | 573 x 286 | friends | Invite friends banner on your followers list |
| `find_friends_illustration.webp` | 1278 x 661 | friends | Find friends screen and popup |
| `find_friends_illustration_small.webp` | 573 x 286 | friends | Small find friends banner on your following list |
| `chat-invite-friends.webp` | 706 x 418 | chat | Chat invite link popup |
| `chat-mobile-bg-light.webp` (and `_dark`, `_dim`) | 393 x 814 | chat | Behind a chat join request on phones |
| `chat-desktop-bg-light.webp` (and `_dark`, `_dim`) | 1156 x 1080 | chat | Behind a chat join request on computers |
| `story_clouds.webp` | 1200 x 1200 | share | Background of the picture made when you share a post as a story |

"Light", "dark" and "dim" match the app's three themes. Where one picture
works in every theme, the three files are simply copies of each other.

## Elsewhere

- Welcome screen art: see [`../illustrations/README.md`](../illustrations/README.md).
- `../kawaii.png` (1920 x 1080) and `../kawaii_smol.png` (246 x 138), brand
  folder **fun-logo**: the OM marquee. The app shows it in place of the logo
  when the hidden "kawaii" fun mode is on. It also appears on test screens.
- Logos (crest, crowned OM, app icon): see [`docs/logo.md`](../../docs/logo.md).
