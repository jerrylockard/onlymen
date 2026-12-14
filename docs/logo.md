# Logos (OnlyMen)

OnlyMen uses three marks. The crest and the phone app icon were cut from the
original sticker photo, not redrawn. The small logo inside the app is Dakota's
own leather wine tile (`onlymen-tile.png`).

| Mark | Looks like | Used for |
| --- | --- | --- |
| Crest | Shield with lions, crown and ribbon | Loading screen, welcome screen |
| Leather wine tile | Gold crowned OM on a wine leather square with a gold edge | Small logo inside the app (top of the home feed, side menu, sign-in, etc.), browser tab icon, home-screen icon for the installable web app |
| Wine tile (from the sticker photo) | Crowned OM on a wine square | Phone app icon |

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
| `assets/onlymen-tile.png` | 256 x 256 | Leather wine tile, see-through corners. A smaller copy of Dakota's 1024 original so pages load fast | Everywhere the small logo appears |
| `assets/om.png` | 516 x 612 | Crowned OM, see-through background | Not used in the app any more (kept for now) |
| `assets/favicon.png` | 192 x 192 | Leather wine tile (from Dakota's sharp 1024 file), see-through corners | Browser tab icon when you run `pnpm web` |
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
   - Small in-app logo: `ratio` in `src/view/icons/Logo.tsx` (width divided
     by height; the square tile is `1`).
4. Check it on your laptop (below).

## Change the size of the logo at the top of the home feed

On a computer screen it is 48 x 48. Change the `48` in
`src/view/com/home/HomeHeaderLayout.web.tsx` (the `60` next to it is for a
hidden fun mode, leave it). On phones and narrow browser windows the size is
the `30` in `src/view/com/home/HomeHeaderLayoutMobile.tsx`.

## The "OnlyMen" word

The word is typed in the app's font (Inter Bold). It lives in
`src/view/icons/Logotype.tsx`.

- **Change the font:** change `a.font_bold` to another weight, or set a
  `fontFamily`. A brand-new font has to be added to the app first (ask for help
  with that step).
- **Use drawn word art instead:** save it as a PNG in `assets` and make
  `Logotype.tsx` show that picture, like `Logo.tsx` does for `onlymen-tile.png`.

## Loading screen and welcome popup (web)

Both are always noir and gold, even when someone uses the light theme.

**Loading screen** (the first thing the browser shows). It lives in two places
that must match, like two copies of the same poster:

- `public/index.html`, in the `#splash` styles and the `<div id="splash">` at
  the bottom
- `src/Splash.web.tsx`

What you can change in both:

| What | Where |
| --- | --- |
| Background | `#090908` (noir) with a wine glow in the middle: the `radial-gradient(...)` line |
| Crest size | `220` x `201` (keep the same shape: height = width x 640 / 700) |
| Gold glow around the crest | `drop-shadow(0 0 28px rgba(201, 166, 94, 0.28))`. The last number is how strong it is |
| Small website line at the bottom | `onlymen.gay` (in `Splash.web.tsx` it is `SITE`) |

**Welcome popup** (`src/components/WelcomeModal.tsx`). Shows on the home page
for signed-out visitors on the web.

- Background picture: `assets/images/welcome-modal-bg.jpg`. A dark fade on top
  keeps the text readable.
- Colors are at the top of the file: `GOLD`, `GOLD_LIGHT`, `CREAM`,
  `SOFT_TEXT`.
- The three big lines are the `<Trans>` lines under the crest.
- It only shows **once per browser**. To see it again, open the app in a
  private (InPrivate / Incognito) window.

**The crest was straightened.** The original photo had it tilted about 10
degrees. `assets/crest.png` and `public/crest.png` are now level, same size
(700 x 640), so nothing else needed to change.

## Check your change

In PowerShell:

```powershell
cd C:\OnlyMen\app
pnpm web
```

Open the address it prints (usually http://localhost:8081). Look at:

- the loading screen (reload the page)
- the welcome popup (when signed out, in a private window)
- the logo at the bottom or top of the page
- the browser tab icon (the browser may need a hard refresh: Ctrl + Shift + R)

Phone icons and phone loading screens only change in a new phone build.

## Not done yet

- The hidden "kawaii" mode art (`assets/kawaii.png`, `kawaii_smol.png`) is
  now Dakota's own art (see `ASSETS.md`), so the old "Logo by
  @sawaratsuki" credit was taken out of the side menus.
- Home-screen icons, website server icons and share pictures are covered in
  [pwa.md](./pwa.md).

## Other places the OnlyMen mark shows up

| Place | What it uses |
| --- | --- |
| Age-check block screen | The small tile plus the "OnlyMen" word (`LogomarkWithType`) |
| Little logo behind the share button on post pages (iPhone) | The small tile (`Logo`) |
| iPhone Trending widget | `modules/TrendingTopicsWidget/ios/WidgetAssets.xcassets/OnlyMenMark.imageset`: a white crowned-OM silhouette made from `assets/icon-android-monochrome.png`, tinted gold by the widget |
| Instagram Stories share card | The small tile, with a wine sky and gold links |
