/**
 * The iframe `src` for a video or audio item read by `parseVideoUrl`.
 *
 * @module video/embed
 */

/** @import {ParsedVideo} from './parse.js' */

/**
 * How an embed plays. Each option applies only to the providers listed.
 *
 * @typedef {object} EmbedOptions
 * @property {boolean} [autoplay] - Start playing on load. youtube, vimeo, tiktok, twitch, loom, streamable. Default `false`.
 * @property {boolean} [rel] - YouTube only: `false` sends `rel=0` (related videos from the same channel only); `true` leaves YouTube's default. Default `false`.
 * @property {boolean} [modestbranding] - YouTube only: hide the branded title bar. Default `false`.
 * @property {boolean} [mute] - Start muted. youtube, vimeo, twitch, streamable. Default `false`.
 * @property {boolean} [loop] - Play again from the start at the end. youtube, vimeo, streamable. Default `false`.
 * @property {string} [parent] - Twitch only, and required by it: the hostname serving the iframe. Default `'localhost'`.
 */

/**
 * Build the iframe `src` URL for an embedded video or audio item.
 *
 * Privacy first: YouTube uses `youtube-nocookie.com`, so first paint sets no
 * tracking cookies (useful when the embed loads before cookie consent), and
 * Vimeo is always sent `dnt=1` (Do Not Track).
 *
 * @param {ParsedVideo} parsed - The item, as `parseVideoUrl` returns it.
 * @param {EmbedOptions} [opts] - How it plays. Default: no autoplay, sound on, no loop.
 * @returns {string} The full iframe `src` URL.
 * @throws {Error} When `parsed.provider` isn't one of the known providers.
 *
 * @example
 * const parsed = parseVideoUrl({ url: 'https://youtu.be/abc12345678' });
 * buildEmbedSrc(parsed, { autoplay: true, mute: true });
 * // 'https://www.youtube-nocookie.com/embed/abc12345678?rel=0&autoplay=1&mute=1'
 */
export function buildEmbedSrc(parsed, opts = {}) {
  const {
    autoplay = false,
    rel = false,
    modestbranding = false,
    mute = false,
    loop = false,
    parent = 'localhost',
  } = opts;

  switch (parsed.provider) {
    case 'youtube': {
      const params = new URLSearchParams();
      if (!rel)           params.set('rel', '0');
      if (autoplay)       params.set('autoplay', '1');
      if (modestbranding) params.set('modestbranding', '1');
      if (mute)           params.set('mute', '1');
      if (loop) {
        params.set('loop', '1');
        params.set('playlist', parsed.id);
      }
      return `https://www.youtube-nocookie.com/embed/${parsed.id}?${params.toString()}`;
    }

    case 'vimeo': {
      const params = new URLSearchParams();
      params.set('dnt', '1');
      setPlayFlags(params, autoplay, mute, loop);
      return `https://player.vimeo.com/video/${parsed.id}?${params.toString()}`;
    }

    case 'tiktok':
      return `https://www.tiktok.com/embed/v2/${parsed.id}${autoplay ? '?autoplay=1' : ''}`;

    case 'instagram': {
      const kindPath = parsed.kind === 'post' ? 'p' : (parsed.kind ?? 'p');
      return `https://www.instagram.com/${kindPath}/${parsed.id}/embed/`;
    }

    case 'soundcloud': {
      const params = new URLSearchParams();
      params.set('url', parsed.id);
      if (autoplay) params.set('auto_play', 'true');
      return `https://w.soundcloud.com/player/?${params.toString()}`;
    }

    case 'spotify':
      return `https://open.spotify.com/embed/${parsed.kind}/${parsed.id}`;

    case 'twitch': {
      const params = new URLSearchParams();
      params.set('parent', parent);
      if (autoplay) params.set('autoplay', 'true');
      if (mute)     params.set('muted', 'true');
      if (parsed.kind === 'clip') {
        params.set('clip', parsed.id);
        return `https://clips.twitch.tv/embed?${params.toString()}`;
      }
      params.set('video', `v${parsed.id}`);
      return `https://player.twitch.tv/?${params.toString()}`;
    }

    case 'loom': {
      const params = new URLSearchParams();
      if (autoplay) params.set('autoplay', '1');
      const qs = params.toString();
      return qs
        ? `https://www.loom.com/embed/${parsed.id}?${qs}`
        : `https://www.loom.com/embed/${parsed.id}`;
    }

    case 'wistia':
      return `https://fast.wistia.net/embed/iframe/${parsed.id}`;

    case 'streamable': {
      const params = new URLSearchParams();
      setPlayFlags(params, autoplay, mute, loop);
      const qs = params.toString();
      return qs
        ? `https://streamable.com/e/${parsed.id}?${qs}`
        : `https://streamable.com/e/${parsed.id}`;
    }

    default:
      throw new Error(`Unknown provider: ${/** @type {{provider: unknown}} */ (parsed).provider}`);
  }
}

/**
 * Vimeo's and Streamable's play flags, which both write as `autoplay=1`,
 * `muted=1` and `loop=1`, in that order.
 *
 * @param {URLSearchParams} params - The query being built; changed in place.
 * @param {boolean} autoplay - Start playing on load.
 * @param {boolean} mute - Start muted.
 * @param {boolean} loop - Play again from the start at the end.
 * @returns {void}
 */
function setPlayFlags(params, autoplay, mute, loop) {
  if (autoplay) params.set('autoplay', '1');
  if (mute)     params.set('muted', '1');
  if (loop)     params.set('loop', '1');
}
