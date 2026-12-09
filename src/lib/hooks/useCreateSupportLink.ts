import {SUPPORT_LINKS} from '#/lib/supportLinks'

export enum SupportCode {
  AA_DID = 'AA_DID',
  AA_BIRTHDATE = 'AA_BIRTHDATE',
}

/**
 * Builds a link to OnlyMen's support page for a specific problem. Only the
 * problem code goes in the link, so the support page can show the right form.
 * The email is accepted so callers don't need to change, but it is never put
 * in the URL.
 */
export function useCreateSupportLink() {
  return ({code}: {code: SupportCode; email?: string}) => {
    const url = new URL(SUPPORT_LINKS.support)
    url.searchParams.set('code', code)
    return url.toString()
  }
}
