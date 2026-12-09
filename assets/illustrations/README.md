# Welcome screen art (OnlyMen)

The Bluesky landing illustration has been replaced with OnlyMen photos, which
Dakota Alexander made with Google Gemini's image generator. The master copies
live on the laptop in `C:\OnlyMen\brand\images\welcome`.

| File | Size | Shows up |
| --- | --- | --- |
| `illustration-mobile.webp` | 1414 x 1704 | Welcome screen on phones, light theme |
| `illustration-mobile-dark.webp` | 1414 x 1704 | Welcome screen on phones, dark and dim themes |
| `illustration-mobile-safe.webp` | 1414 x 1250 | Welcome screen on wider screens (tablets, web), light theme |
| `illustration-mobile-dark-safe.webp` | 1414 x 1250 | Same, dark and dim themes |

The two "safe" files are the top 1250 pixels of the phone pictures, so faces
stay in.

## How to swap a picture

Keep the same file name, size (in pixels) and format (`.webp`), then run the
app (`pnpm web`) and check the welcome screen. No code changes are needed. If
you change a phone picture, make its "safe" version from it too.

The logo sits near the top of the welcome screen and the sign-in buttons sit
near the bottom, so keep faces and important details out of those areas if
you can. The code that places the art is
`src/view/com/auth/NativeSplashScreen.tsx`.
