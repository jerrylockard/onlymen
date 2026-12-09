# GitHub checks (OnlyMen)

Every time code changes, GitHub runs automatic "checks": little robots that
build the app, run the tests and look for mistakes. Most came from Bluesky
and work fine on OnlyMen. A few were built for Bluesky's own accounts, so they
are switched off.

## Turned off

| Check | Why it's off | How to turn it back on |
| --- | --- | --- |
| `review / review` (Claude code review) | Needs an Anthropic API key or a Claude Code token, and runs through Bluesky's shared workflow | Add the key or token as a repository secret, then set the repository variable `ENABLE_CLAUDE_REVIEW` to `true` |
| `Publish PR OTA to denis` (test app for phones) | Uploads to Bluesky's own Amazon (AWS) storage, which this repository can't reach | Needs to be rebuilt to use your own Expo project first. Then set `ENABLE_PR_OTA` to `true` |

Repository variables live on GitHub under Settings > Secrets and variables >
Actions > Variables.

These were already set to run only in Bluesky's own repository, so they never
run here: nightly phone tests (`nightly-e2e.yml`) and app-update publishing
(`bundle-deploy-eas-update.yml`).

## Still on

Tests, type checks, code style, web bundle size, Docker builds, icon and asset
licence checks, and similar. These need no accounts.

## Code review

Codex (from ChatGPT) already reviews each pull request. It's set up in
ChatGPT's Codex settings, not in this repository.

## Expo token

`EXPO_TOKEN` is saved as a repository secret. It's for building the phone
apps with Expo EAS later, once `app.config.js` points to your own Expo
project (it still names Bluesky's `owner` and `projectId`).
