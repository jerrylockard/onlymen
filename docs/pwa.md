# Installable web app (PWA)

A PWA ("progressive web app") is the OnlyMen website that people can add to
their phone's or computer's home screen. It then opens in its own window with
the OnlyMen name and icon, like an app. It's free: no Apple or Google store.

Think of it like a business card the website hands to the phone: "my name is
OnlyMen, here's my icon, here are my colors."

## How someone installs it

- **iPhone (Safari):** Share button > **Add to Home Screen**.
- **Android (Chrome):** menu (three dots) > **Add to Home screen** or
  **Install app**.
- **Computer (Chrome or Edge):** the install icon at the right end of the
  address bar.

Installing only works on a real `https://` address (or `localhost` on your
laptop).

## The files

| File | What it is |
| --- | --- |
| `public/manifest.json` | The "business card": name, colors, icons |
| `public/logo192.png` | Home-screen icon, 192 x 192 |
| `public/logo512.png` | Home-screen icon, 512 x 512 (also used by Android when it crops icons into circles) |
| `public/apple-touch-icon.png` | iPhone home-screen icon, 180 x 180 |
| `assets/favicon.png` | Browser tab icon when you run `pnpm web` |

All the icons are Dakota's leather wine tile. The home-screen icons have no
see-through parts: the tile sits at 90% size on a leather-colored square
(`#3B1C1B`), so phones can round or crop the corners without cutting into the
gold border.

`public/index.html` links to these files (look for "Installable app (PWA)").

## Change the name, colors or tagline

In `public/manifest.json`:

| Line | What it does |
| --- | --- |
| `"name"` | Full name, shown while installing |
| `"short_name"` | Name under the home-screen icon (keep it short) |
| `"description"` | The tagline |
| `"background_color"` | Color shown while the app opens (`#090908`, noir) |
| `"theme_color"` | Color of the phone's top bar (`#090908`, noir) |

The tagline also appears in these places. Change them together:

- `public/index.html`: the `<meta name="description" ...>` line (Google
  results and link previews) and the text inside `<noscript>`
- `bskyweb/templates/home.html`: the same, for the live website server
- `src/view/com/auth/SplashScreen.web.tsx`: the line under the "OnlyMen" word
  on the web welcome screen

The iPhone name comes from `apple-mobile-web-app-title` in
`public/index.html`.

## Change the icons

Save a new picture over the old file with the **exact same name and size**.
Home-screen icons must have no see-through parts. Then hard-refresh the browser
(Ctrl + Shift + R). A phone keeps the old icon until you remove it from the
home screen and add it again.

## The live website server (bskyweb)

When OnlyMen is hosted, the website is served by the small server in
`bskyweb/`, which uses its own page template, `bskyweb/templates/base.html`,
instead of `public/index.html`.

- `pnpm build-web` copies every file in `public/` (except `index.html`) into
  `bskyweb/static/`, so the manifest, icons and crest only live in one place:
  `public/`. Those copies are ignored by git.
- `bskyweb/static/` also has its own tab icons (`favicon.png`,
  `favicon-16x16.png`, `favicon-32x32.png`), the share pictures used in link
  previews (`social-card-default.png`, `social-card-default-gradient.png`,
  1200 x 630), and `safari-pinned-tab.svg` (a one-color outline for old Safari).
  To change one, save over it with the same name and size.
- The loading screen styles in `base.html` must match `public/index.html` (see
  [logo.md](./logo.md)).

## Shared posts on other websites (bskyembed)

`bskyembed/` makes the post cards people can paste into other websites. Its
colors are in `bskyembed/tailwind.config.mjs` (copied from the app's gold
palette), and its logos are `bskyembed/assets/logo.svg` and
`logo_full_name.svg`.

## Check it on your laptop

In PowerShell:

```powershell
cd C:\OnlyMen\app
pnpm web
```

Open http://localhost:8081 in Chrome or Edge. You should see the install icon
in the address bar. To look at the app card itself: press F12, open the
**Application** tab, then **Manifest**.

## Not done yet

- No offline mode. The app needs the internet to open, which is normal for a
  social app. Offline support would need an extra "service worker" file.
- Some links inside `bskyweb/` and `bskyembed/` still point to `bsky.app`.
  They need OnlyMen's real web addresses, which get picked when we host.
