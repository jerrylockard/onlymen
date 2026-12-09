# Analytics and error reports (OnlyMen)

Bluesky's forking guidelines ask forks to stop sending usage data and crash
reports to Bluesky. OnlyMen ships with all of it **turned off**. Nothing is
sent anywhere until you add your own account details.

Think of each one like a mailbox: the app only posts letters if you write an
address on it. We erased Bluesky's address and left the slot blank.

## What each one is, and where it lives

| System | What it does | Status | Where to turn it on |
| --- | --- | --- | --- |
| Metrics | Counts what people tap and view (usage stats) | Off | `EXPO_PUBLIC_METRICS_API_HOST` |
| GrowthBook | Feature flags and A/B tests (turn features on for some people) | Off | `EXPO_PUBLIC_GROWTHBOOK_API_HOST` and `EXPO_PUBLIC_GROWTHBOOK_CLIENT_KEY` |
| Sentry | Crash and error reports | Off | `EXPO_PUBLIC_SENTRY_DSN` |
| Bitdrift | Phone-app logging | Removed from the build | not used |

"Off" means:

- **Metrics:** events are dropped inside the app (`src/analytics/metrics/client.ts`).
- **GrowthBook:** the app never asks a server for flags, so every feature uses
  its built-in setting (`src/analytics/features/index.ts`). The web server
  (`bskyweb`) also skips it unless both settings are filled in.
- **Sentry:** it only starts when a DSN is set (`src/logger/sentry/setup/`).
  The "upload source maps" step during phone builds also needs
  `SENTRY_AUTH_TOKEN`, `SENTRY_ORG` and `SENTRY_PROJECT`, so it is skipped
  too. Web builds skip it when `SENTRY_AUTH_TOKEN` isn't set.

The defaults live in `src/env/common.ts`.

## Turning one on later (free options first)

You put these settings in a file called `.env` in the app folder (copy
`.env.example` to start). Never put keys in code or share them in chat.

- **Sentry (crash reports):** the free Developer plan gives 1 user and 5,000
  errors a month. The next plan up, Team, costs $29 a month (or $26 a month
  billed yearly). Make a project, then set `EXPO_PUBLIC_SENTRY_DSN`. For
  readable crash reports from built apps, also set `SENTRY_AUTH_TOKEN`,
  `SENTRY_ORG` and `SENTRY_PROJECT` where you build. Prices checked December
  2026 at sentry.io/pricing. One more step for web builds:
  `scripts/post-web-build.js` still names Bluesky's Sentry account
  (`blueskyweb`, `app`) and release (`xyz.blueskyweb.app`). Change those to
  yours and to `gay.onlymen.app` first. That file was left alone for now
  because it has older code-style problems that block saving changes to it.
- **GrowthBook (feature flags):** the free cloud Starter plan allows 3 users,
  or you can self-host it for free. Pro costs $40 per person a month. Set the
  host and the client key. Prices checked December 2026 at growthbook.io/pricing.
- **Metrics (usage stats):** this talks to Bluesky's own in-house events
  server, which isn't something you can sign up for. Using it would mean
  running your own server that accepts the same data. Not needed for now.

## Windows note

`metro.config.ts` uses Sentry's build helper even when Sentry is off. On
Windows, the laptop needs a small local fix there
(`includeWebFeedback: process.platform === 'win32'`) or the web app won't load.
These changes don't touch that file.

## Still talking to Bluesky (not analytics)

These are working parts of the app, not tracking. They stay until we decide
whether OnlyMen runs its own servers:

- `ip.bsky.app` (works out a person's country for age rules), and the
  `app-config` and `live-events` workers, in `src/env/common.ts`
- Link previews (`cardyb.bsky.app`) and GIF search (`gifs.bsky.app`)
- Push notifications, which register under Bluesky's app ID
  (`src/lib/notifications/notifications.ts`)
- The servers that store accounts and posts
