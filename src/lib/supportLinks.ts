/*
 * OnlyMen support and policy links, all in one place.
 *
 * Every "Terms", "Privacy", "Help", "Feedback" and similar link in the app
 * reads from this file. To change where a link goes, change it here only.
 *
 * PLACEHOLDERS: none of these pages exist on onlymen.gay yet. They must be
 * made before the app is opened to the public, or these links will show a
 * "page not found" error. See docs/support-links.md for the full list.
 */

const SITE = 'https://onlymen.gay'

export const SUPPORT_LINKS = {
  /** Home page. Used when sharing a "get the app" link. */
  home: SITE,
  /** Terms of service. PLACEHOLDER. */
  terms: `${SITE}/terms`,
  /** Privacy policy. PLACEHOLDER. */
  privacy: `${SITE}/privacy`,
  /** Copyright policy and takedown (DMCA) requests. PLACEHOLDER. */
  copyright: `${SITE}/copyright`,
  /** Community guidelines (the house rules). PLACEHOLDER. */
  guidelines: `${SITE}/guidelines`,
  /** Help center: answers, how-tos and FAQ. PLACEHOLDER. */
  help: `${SITE}/help`,
  /** Contact support and send feedback. PLACEHOLDER. */
  support: `${SITE}/support`,
  /**
   * Form to report non-consensual intimate images. Must exist before launch.
   * PLACEHOLDER.
   */
  reportNcii: `${SITE}/report`,
  /** Service status page. PLACEHOLDER. */
  status: `${SITE}/status`,
} as const
