# OnlyMen's web address

OnlyMen's web address is **onlymen.gay**. Think of it as the return address on
an envelope: every link the app hands out points back to it.

## Where it is set

| File | What it does |
| --- | --- |
| `src/lib/strings/url-helpers.ts` | `BSKY_APP_HOST` is the main web address. Share links for posts, profiles, feeds and lists are built from it. (The name is left over from Bluesky.) |
| `src/lib/routes/linking.ts` | Tells the app which links open inside the app instead of a browser |
| `app.config.js` | Tells iPhone and Android that onlymen.gay links belong to the OnlyMen app |

A few screens write the address out by hand because they can't use the main
setting: the invite QR code (`src/features/inviteFriends/urls.ts`), the
Trending widgets (`src/features/trendingWidget/`), chat invite links, starter
pack links (`src/lib/routes/links.ts`), and the share buttons on topic,
hashtag and search pages. If the address ever changes, search the `src`
folder for `onlymen.gay` and change every one.

## Old Bluesky links

Links to `bsky.app` that people paste still open inside the app, so nothing
breaks for old links. The app just never makes new ones.

## Not done yet

These still use Bluesky's servers. They need OnlyMen's own servers first, so
they are setup work, not branding:

- The YouTube player page for embedded videos (`src/lib/strings/embed-player.ts`)
- Link previews, GIFs, videos, chat, sign-in and app updates
- The safe-link checker (`go.bsky.app`)

Until the website is live at onlymen.gay, shared links will not open in a
browser yet. Inside the app they work.
