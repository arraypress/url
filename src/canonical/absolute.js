/**
 * Absolute URLs from a site's base, for canonical links, OG image URLs,
 * JSON-LD `url` / `@id` fields and sitemaps.
 *
 * The base is an argument (a string or a `URL`), never a framework global,
 * so this works anywhere. In Astro, pass `Astro.site` as the base and
 * `Astro.url` as the fallback, so URLs still resolve in dev and preview,
 * where `site` may be unset:
 *
 *   const canonical = absUrl(path, Astro.site, Astro.url);
 *   const origin    = originOf(Astro.site, Astro.url);
 *
 * @module canonical/absolute
 */

/**
 * Resolve `path` to an absolute URL against `base`, or against `fallback`
 * when `base` is missing.
 *
 * Uses the WHATWG `URL` constructor, so paths join and slashes normalise
 * correctly; prefer it to `base + path`. An absolute `path` (one with a
 * scheme) ignores the base.
 *
 * @param {string} path - Path or URL to resolve, e.g. `'/og.png'`.
 * @param {string | URL | null} [base] - Primary base, e.g. `Astro.site`.
 * @param {string | URL | null} [fallback] - Base used when `base` is null or undefined, e.g. `Astro.url`.
 * @returns {string} The absolute URL, or `path` unchanged when there is no
 *   base or it can't be read. Never throws.
 *
 * @example
 * absUrl('/og.png', 'https://example.com')          // 'https://example.com/og.png'
 * absUrl('https://cdn.test/i.png', 'https://x.com') // 'https://cdn.test/i.png'
 * absUrl('/x')                                      // '/x'
 */
export function absUrl(path, base, fallback) {
  const b = base ?? fallback;
  if (b == null) return path;
  try {
    return new URL(path, b).href;
  } catch {
    return path;
  }
}

/**
 * The origin of a base: scheme and host, no trailing slash. For `@id`s,
 * logo URLs, or anywhere the bare site root is needed.
 *
 * @param {string | URL | null} [base] - Primary base, e.g. `Astro.site`.
 * @param {string | URL | null} [fallback] - Base used when `base` is null or undefined, e.g. `Astro.url`.
 * @returns {string} The origin, or `''` when there is no base or it can't be
 *   read. Never throws.
 *
 * @example
 * originOf('https://example.com/some/path')  // 'https://example.com'
 * originOf(undefined)                        // ''
 */
export function originOf(base, fallback) {
  const b = base ?? fallback;
  if (b == null) return '';
  try {
    return (b instanceof URL ? b : new URL(b)).origin;
  } catch {
    return '';
  }
}
