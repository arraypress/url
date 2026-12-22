/**
 * Reading video and audio links (YouTube, Vimeo, TikTok, Instagram,
 * SoundCloud, Spotify, Twitch, Loom, Wistia, Streamable) into one shape:
 * `{ provider, id, kind?, aspectRatio }`. `embed.js` turns that shape into
 * an iframe `src`.
 *
 * Adding a provider:
 *   1. Add it to the `VideoProvider` union below.
 *   2. Add a pattern to `parseVideoUrl` that returns its `ParsedVideo`.
 *   3. Add a `case` to `buildEmbedSrc` in `embed.js`.
 *   4. Run `npm run types` to regenerate the declarations.
 *
 * @module video/parse
 */

/**
 * A video or audio service this module knows.
 *
 * @typedef {'youtube' | 'vimeo' | 'tiktok' | 'instagram' | 'soundcloud' | 'spotify' | 'twitch' | 'loom' | 'wistia' | 'streamable'} VideoProvider
 */

/**
 * A recognised video or audio item.
 *
 * @typedef {object} ParsedVideo
 * @property {VideoProvider} provider - The service.
 * @property {string} id - The content's identifier: a bare ID for most
 *   providers, the canonical source URL for SoundCloud (its widget wants the URL).
 * @property {string} [kind] - Sub-type for services with several:
 *   instagram `'post' | 'reel' | 'tv'`; spotify `'track' | 'album' | 'playlist' | 'episode' | 'show'`;
 *   soundcloud `'track' | 'playlist'`; twitch `'video' | 'clip'`.
 * @property {string} aspectRatio - A CSS `aspect-ratio` for the iframe's wrapper: `'16/9'`, `'9/16'` or `'1/1'`.
 */

/**
 * What `parseVideoUrl` reads: a link, or an ID and provider already known.
 *
 * @typedef {object} VideoInput
 * @property {string} [url] - A link to the item, in any format listed under {@link parseVideoUrl}.
 * @property {string} [id] - The item's ID; with `provider`, the URL isn't read.
 * @property {VideoProvider} [provider] - The item's service; with `id`, the URL isn't read.
 */

/**
 * Best-effort reading of a freeform video or audio link.
 *
 * Recognised formats:
 *
 *   YouTube:     youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID, youtu.be/ID
 *   Vimeo:       vimeo.com/ID, vimeo.com/video/ID
 *   TikTok:      tiktok.com/@user/video/ID, tiktok.com/embed/v2/ID
 *   Instagram:   instagram.com/p/CODE/, /reel/CODE/, /tv/CODE/
 *   SoundCloud:  soundcloud.com/USER/TRACK, soundcloud.com/USER/sets/PLAYLIST
 *   Spotify:     open.spotify.com/{track|album|playlist|episode|show}/ID
 *   Twitch:      twitch.tv/videos/ID, clips.twitch.tv/SLUG, twitch.tv/USER/clip/SLUG
 *   Loom:        loom.com/share/ID, loom.com/embed/ID
 *   Wistia:      ACCOUNT.wistia.com/medias/ID, fast.wistia.net/embed/iframe/ID
 *   Streamable:  streamable.com/ID, streamable.com/e/ID
 *
 * Given both `id` and `provider`, the link isn't read: the item is that ID
 * on that service, with the service's usual aspect ratio.
 *
 * @param {VideoInput | null | undefined} input - A link, or an ID and provider.
 * @returns {ParsedVideo | null} The item, or `null` when no provider matches
 *   (or there is neither a link nor an ID and provider).
 *
 * @example
 * parseVideoUrl({ url: 'https://www.tiktok.com/@user/video/7234567890' })
 * // { provider: 'tiktok', id: '7234567890', aspectRatio: '9/16' }
 * parseVideoUrl({ id: 'dQw4w9WgXcQ', provider: 'youtube' })
 * // { provider: 'youtube', id: 'dQw4w9WgXcQ', aspectRatio: '16/9' }
 */
export function parseVideoUrl(input) {
  if (!input) return null;
  const { url, id, provider } = input;
  if (id && provider) {
    return { provider, id, aspectRatio: defaultAspectFor(provider) };
  }
  if (!url) return null;

  /* YouTube. */
  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/,
  );
  if (yt) return { provider: 'youtube', id: yt[1], aspectRatio: '16/9' };

  /* Vimeo. */
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { provider: 'vimeo', id: vm[1], aspectRatio: '16/9' };

  /* TikTok. */
  const tt = url.match(/tiktok\.com\/(?:@[\w.-]+\/video\/|embed\/v2\/)(\d+)/);
  if (tt) return { provider: 'tiktok', id: tt[1], aspectRatio: '9/16' };

  /* Instagram posts / reels / IGTV. */
  const ig = url.match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);
  if (ig) {
    const kind = ig[1] === 'p' ? 'post' : ig[1];
    const aspectRatio = kind === 'reel' ? '9/16' : '1/1';
    return { provider: 'instagram', id: ig[2], kind, aspectRatio };
  }

  /* SoundCloud — keep the canonical source URL as the id; the embed
   * widget needs it as a `?url=` query param. */
  const sc = url.match(/soundcloud\.com\/([\w-]+(?:\/(?:sets\/)?[\w-]+)?)/);
  if (sc) {
    return {
      provider: 'soundcloud',
      id: `https://soundcloud.com/${sc[1]}`,
      kind: sc[1].includes('/sets/') ? 'playlist' : 'track',
      aspectRatio: '1/1',
    };
  }

  /* Spotify. */
  const sp = url.match(/open\.spotify\.com\/(track|album|playlist|episode|show)\/(\w+)/);
  if (sp) return { provider: 'spotify', id: sp[2], kind: sp[1], aspectRatio: '1/1' };

  /* Twitch VOD. */
  const twVod = url.match(/twitch\.tv\/videos\/(\d+)/);
  if (twVod) return { provider: 'twitch', id: twVod[1], kind: 'video', aspectRatio: '16/9' };

  /* Twitch clip — two URL formats. */
  const twClip = url.match(/(?:clips\.twitch\.tv\/|twitch\.tv\/[\w-]+\/clip\/)([\w-]+)/);
  if (twClip) return { provider: 'twitch', id: twClip[1], kind: 'clip', aspectRatio: '16/9' };

  /* Loom. */
  const lm = url.match(/loom\.com\/(?:share|embed)\/([\w-]+)/);
  if (lm) return { provider: 'loom', id: lm[1], aspectRatio: '16/9' };

  /* Wistia. */
  const ws = url.match(/wistia\.(?:com|net)\/(?:medias\/|embed\/iframe\/)([\w-]+)/);
  if (ws) return { provider: 'wistia', id: ws[1], aspectRatio: '16/9' };

  /* Streamable. */
  const st = url.match(/streamable\.com\/(?:e\/)?([\w-]+)/);
  if (st) return { provider: 'streamable', id: st[1], aspectRatio: '16/9' };

  return null;
}

/**
 * A service's usual aspect ratio, for an item given as `{ id, provider }`.
 *
 * @param {VideoProvider} provider - The service.
 * @returns {string} A CSS `aspect-ratio`.
 */
function defaultAspectFor(provider) {
  switch (provider) {
    case 'tiktok':
      return '9/16';
    case 'instagram':
    case 'spotify':
    case 'soundcloud':
      return '1/1';
    default:
      return '16/9';
  }
}
