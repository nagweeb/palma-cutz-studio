/** Prefix a site path with the configured base (e.g. '/palma-cutz-studio'). */
export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Absolute URL for a site path, using `site` from astro.config.mjs. */
export function absoluteUrl(path: string, site: URL | undefined) {
  return new URL(withBase(path), site ?? 'http://localhost').href;
}
