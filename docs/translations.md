# Translations

OnlyMen ships in 52 languages besides English. The translated text lives in
`src/locale/locales/<language>/messages.po`.

## How the files work

Each entry pairs the English line (`msgid`) with its translation (`msgstr`).
The app finds a translation by matching the English line exactly. If the
English line changes in the code, the old translation stops showing and the
app falls back to English for that line.

Only the English file is updated by the nightly GitHub job. The other
languages are edited by hand (or pulled from a translation service, if one is
set up later).

## The Bluesky to OnlyMen change (Dec 2026)

- Every translated line that said Bluesky now says OnlyMen.
- The English lines in each file were updated to match the app's current
  English, so about 115 translated lines per language show again instead of
  falling back to English.
- Grammar endings were adjusted where the brand name changes the ending:
  Finnish, Hungarian, Turkish, Basque, Korean, and the French, Catalan,
  Asturian and Aragonese "de" before a vowel.
- A few entries for Bluesky-only features (Bluesky+, the Bluesky blog, jobs,
  the classic icon) are left as they were. The app no longer uses them, so
  they never show.

A native speaker check is still worth doing for the languages with grammar
endings, since those were changed by rule, not by a translator.
