/**
 * Joining paths and normalising trailing slashes, for canonical URLs.
 *
 * @module canonical/slashes
 */

/**
 * Join a base and any number of path segments with single slashes,
 * collapsing the slashes where the parts meet. Empty, `null` and
 * `undefined` segments are skipped. No trailing slash is added or kept
 * (use {@link ensureTrailingSlash} for one).
 *
 * @param {string | URL | null | undefined} base - The leading part, kept as written minus its trailing slashes.
 * @param {...(string | number | null | undefined)} segments - Path segments to append.
 * @returns {string} The joined URL or path.
 *
 * @example
 * joinUrl('https://x.com/a/', '/b/', 'c')  // 'https://x.com/a/b/c'
 * joinUrl('/types', 'zodiac', 'leo')       // '/types/zodiac/leo'
 * joinUrl('/types/enneagram', 4)           // '/types/enneagram/4'
 */
export function joinUrl(base, ...segments) {
  const head = String(base ?? '').replace(/\/+$/, '');
  const tail = segments
    .filter((s) => s != null && s !== '')
    .map((s) => String(s).replace(/^\/+|\/+$/g, ''))
    .filter((s) => s !== '');
  return [head, ...tail].join('/');
}

/**
 * Remove any trailing slashes from a URL or path, keeping a lone root `/`.
 *
 * @param {string} url - URL or path.
 * @returns {string} The URL without trailing slashes, or `'/'` when nothing else is left.
 *
 * @example
 * stripTrailingSlash('https://x.com/a/')  // 'https://x.com/a'
 * stripTrailingSlash('/')                 // '/'
 */
export function stripTrailingSlash(url) {
  return String(url).replace(/\/+$/, '') || '/';
}

/**
 * Make a URL or path end in a slash. A URL with a query or a hash is
 * returned as it is, since the slash belongs before them.
 *
 * @param {string} url - URL or path.
 * @returns {string} The URL ending in `/`, or unchanged when it has `?` or `#`.
 *
 * @example
 * ensureTrailingSlash('https://x.com/a')    // 'https://x.com/a/'
 * ensureTrailingSlash('https://x.com/a?b')  // 'https://x.com/a?b'
 */
export function ensureTrailingSlash(url) {
  const s = String(url);
  if (/[?#]/.test(s)) return s;
  return s.endsWith('/') ? s : s + '/';
}
