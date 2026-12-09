export function parseLinkingUrl(url: string): URL {
  /*
   * Hack: add a third slash to onlymen:// urls so that `URL.host` is empty and
   * `URL.pathname` has the full path.
   */
  if (url.startsWith('onlymen://') && !url.startsWith('onlymen:///')) {
    url = url.replace('onlymen://', 'onlymen:///')
  }
  return new URL(url)
}
