/** Prefix a site-relative path with Astro's configured deployment base. */
export function siteUrl(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
