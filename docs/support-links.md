# Support and policy links (OnlyMen)

Every "Terms", "Privacy", "Help", "Feedback" and similar link in the app now
comes from one file: **`src/lib/supportLinks.ts`**. Change a web address there
and it changes everywhere in the app.

## Before launch: these pages must exist

None of these pages exist on onlymen.gay yet. Until they do, the links show a
"page not found" error. Make them (or change the addresses) before the public
can sign up.

| Link | Address now | What the page needs | Used for |
| --- | --- | --- | --- |
| `home` | onlymen.gay | Home page | "Share the app" link, "About" in the web footer |
| `terms` | onlymen.gay/terms | Terms of service | Settings, menus, web footer, birthday settings, suspended-account screen |
| `privacy` | onlymen.gay/privacy | Privacy policy | Settings, menus, web footer, find-friends screen |
| `copyright` | onlymen.gay/copyright | Copyright policy and takedown requests | Report dialog |
| `guidelines` | onlymen.gay/guidelines | Community guidelines (house rules) | Moderation notices |
| `help` | onlymen.gay/help | Help center and FAQ | "Help" in menus and settings, plus links that used to go to Bluesky blog posts (verification, search tips, find friends, custom handles, data export) |
| `support` | onlymen.gay/support | Contact form for support and feedback | "Feedback" links, report dialog, age-check problems (adds `?code=...`) |
| `reportNcii` | onlymen.gay/report | Form to report intimate images shared without consent | Report dialog. Important for an adult community. |
| `status` | onlymen.gay/status | Service status (is the app up?) | About settings |

Low-cost ideas: a free form service can handle the support and report forms,
and the policy pages can be plain pages on the onlymen.gay website. Pick
whatever fits your site.

## Other changes

- The web sign-in footer used to say "Business", "Blog" and "Jobs" with links
  to Bluesky. It now says "About", "Terms" and "Privacy".
- Feedback and support links no longer put the person's email or handle in the
  web address.
- Links to onlymen.gay are treated as safe, so they open without a "you're
  leaving the app" warning (`src/lib/strings/url-helpers.ts`).

## Left on purpose

- Technical how-to links for the AT Protocol (exporting your data, using your
  own domain as a handle) still go to Bluesky's docs and blog, since they explain the
  network itself. Swap them later if you write your own.
- Translations in other languages (`src/locale/locales`) refresh
  automatically; don't edit those by hand.
