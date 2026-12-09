/** Site icon of a host from Google's favicon service */
export const googleFavicon = (domain: string, size = 32) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=${size}`;

const OWN_HOSTS = new Set(["amajor.ai", "www.amajor.ai"]);
const HTTP_URL = /^https?:\/\//i;

/** Host of an absolute http(s) link to another site, or null for links to
    this site, anchors, mailto: and anything that does not parse */
export function externalLinkHost(href: string | null | undefined) {
  if (!(href && HTTP_URL.test(href))) {
    return null;
  }
  try {
    const host = new URL(href).hostname.toLowerCase();
    return host && !OWN_HOSTS.has(host) ? host : null;
  } catch {
    return null;
  }
}
