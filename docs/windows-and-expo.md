# Windows laptop and Expo account notes (OnlyMen)

Small fixes that keep the app working on a Windows laptop, and where the app
points at your own Expo account.

## Web app crash on Windows (Sentry)

On Windows the web app used to crash on load with
"buildFeedbackIntegration is not a function". Sentry (the crash-report tool)
tries to leave out its feedback widget by matching file paths with forward
slashes (`/`), but Windows uses backslashes (`\`), so only half of it was left
out.

Fix: in `metro.config.ts`, `includeWebFeedback` is `true` only on Windows
(`process.platform === 'win32'`). Mac, Linux and the cloud builds still leave
it out, like Bluesky does. If Sentry fixes this upstream, set it back to
`false`.

## Lint rule for config files

When you commit, a "pre-commit hook" (a robot that checks your files before
they are saved to Git) runs oxlint, a code checker. It used to reject
`metro.config.ts` because that file uses Node.js tools (`node:fs`,
`node:path`), which are banned in app code because phones and browsers don't
have them.

Config files at the top of the repo (`*.config.js`, `*.config.ts`, and so
on) run on your computer, not in the app, so `.oxlintrc.json` allows Node.js
tools in them. App code in `src/` is still checked the strict way.

## Your Expo account

Expo builds the phone apps in the cloud (EAS). Two lines in `app.config.js`
tie the app to your Expo account:

| Setting | Where | What it is |
| --- | --- | --- |
| `owner` | near the top, under `slug` | Your Expo username (or Expo organization name). Must match exactly. |
| `projectId` | near the bottom, under `extra.eas` | Your Expo project's ID, shown on expo.dev on the project page. |

Still Bluesky's, to change at the phone-build step: the `updates.url`
(`updates.bsky.app`), which is Bluesky's own app-update server.
