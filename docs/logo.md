# Logos (OnlyMen)

OnlyMen uses three marks. They were cut from the original sticker photo, not
redrawn.

| Mark | Looks like | Used for |
| --- | --- | --- |
| Crest | Shield with lions, crown and ribbon | Loading screen, welcome screen |
| Crowned OM | Gold "OM" with a crown | Small logo inside the app (top bar, side menu, sign-in, etc.) |
| Wine tile | Crowned OM on a wine square | Phone app icon, browser tab icon |

The word "OnlyMen" next to the logo is typed text, not a picture (see
[The "OnlyMen" word](#the-onlymen-word)).

## Where each file lives

Think of each file as a photo in a frame. To change a picture, swap the photo
and keep the same file name. The app picks it up without any code change.

### Inside the app

| File | Size now | What it is | Shows up |
| --- | --- | --- | --- |
| `assets/crest.png` | 700 x 640 | Crest, see-through background | Welcome screen (web and phone), phone loading screen, "Join the conversation" card in the web side menu (phones keep the small OM there) |
| `public/crest.png` | 700 x 640 | Same crest, a second copy | Web loading screen (the first thing the browser shows) |
| `assets/om.png` | 516 x 612 | Crowned OM, see-through background | Everywhere the small logo appears |
| `assets/favicon.png` | 192 x 192 | Wine tile, see-through corners | Browser tab icon |
| `assets/logo.png` | 500 x 500 | Wine tile | Middle of the QR codes for starter packs |
| `assets/default-avatar.png` | 400 x 400 | Wine app icon | Spare default picture |

**Keep both crest copies the same.** The web loading screen can't use files
from `assets`, so it has its own copy in `public`.

### Phone app icons and loading screens

These only matter for phone builds (EAS).

| File | Size | What it is |
| --- | --- | --- |
| `assets/app-icons/ios_icon_default_next.png` | 1024 x 1024 | Main app icon: wine square, no see-through parts (Apple rejects them) |
| `assets/app-icons/android_icon_default_next.png` | 1024 x 1024 | Same, for Android |
| `assets/app-icons/ios_icon_default.icon/` | folder | The newer iPhone icon style. `Assets/iOS transparent.png` is the crowned OM on see-through; the wine color is set in `icon.json` |
| `assets/app-icons/ios_icon_testflight.icon/` | folder | Same, with a "TestFlight" badge, for test builds |
| `assets/icon-android-foreground.png` | 1024 x 1024 | Crowned OM on see-through, kept inside the middle 55%. Android crops the edges into a circle or other shape |
| `assets/icon-android-monochrome.png` | 1024 x 1024 | White silhouette of the same, for Android's one-color icon theme |
| `assets/icon-android-notification.png` | 96 x 96 | Small white silhouette, for notifications |
| `assets/splash/splash.png`, `splash-dark.png` | 1170 x 2529 | Plain noir background behind the iPhone loading screen (the crest is drawn on top by the app) |
| `assets/splash/android-splash-logo-white.png` | 306 x 280 | Crest on Android's loading screen |

The Android icon background color is in `app.config.js`, under `adaptiveIcon`
(`backgroundColor: '#50141A'`, the wine).

### App icon choices in Settings

Settings > Appearance > App Icon offers two icons:

| Name in the app | Files |
| --- | --- |
| Light | `assets/app-icons/ios_icon_legacy_light.png`, `android_icon_legacy_light.png` (wine tile) |
| Dark | `assets/app-icons/ios_icon_legacy_dark.png`, `android_icon_legacy_dark.png` (crowned OM on black) |

Bluesky's other butterfly icons were removed. To add a choice later, it goes in
two places: the `@bsky.app/expo-dynamic-app-icon` list in `app.config.js`, and
`src/screens/Settings/AppIconSettings/useAppIconSets.ts`.

## Swap in a sharper version

The current marks came from a photo, so they look soft when shown big (like
the App Store icon). When you have sharper files:

1. Export the mark at the same shape, ideally twice as big or more, as a PNG.
   Crest and crowned OM need a see-through background. The main app icons
   must have no see-through parts.
2. Save it over the old file with the **exact same name** (for the crest, both
   copies).
3. If the new file has a different shape (not just bigger), update the size
   numbers in the code:
   - Crest: `width`/`height` in `src/Splash.web.tsx`, `public/index.html`
     (`#splash img`), and the `640 / 700` in `src/Splash.tsx`.
   - Crowned OM: `516 / 612` in `src/view/icons/Logo.tsx`.
4. Check it on your laptop (below).

## The "OnlyMen" word

The word is typed in the app's font (Inter Bold). It lives in
`src/view/icons/Logotype.tsx`.

- **Change the font:** change `a.font_bold` to another weight, or set a
  `fontFamily`. A brand-new font has to be added to the app first (ask for help
  with that step).
- **Use drawn word art instead:** save it as a PNG in `assets` and make
  `Logotype.tsx` show that picture, like `Logo.tsx` does for `om.png`.

## Check your change

In PowerShell:

```powershell
cd C:\OnlyMen\app
pnpm web
```

Open the address it prints (usually http://localhost:8081). Look at:

- the loading screen (reload the page)
- the welcome screen (when signed out)
- the logo at the bottom or top of the page
- the browser tab icon (the browser may need a hard refresh: Ctrl + Shift + R)

Phone icons and phone loading screens only change in a new phone build.

## Not done yet

- `assets/kawaii.png` and `kawaii_smol.png` (Bluesky fan art for a hidden
  "kawaii" mode) are still there. They'll be handled with the other
  Bluesky-only artwork.
- The website server (`bskyweb`) and post embeds (`bskyembed`) have their own
  icons. Those get swapped when we host the app.
