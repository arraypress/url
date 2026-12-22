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
export type VideoProvider = 'youtube' | 'vimeo' | 'tiktok' | 'instagram' | 'soundcloud' | 'spotify' | 'twitch' | 'loom' | 'wistia' | 'streamable';
export type ParsedVideo = {
    /**
     * - The service.
     */
    provider: VideoProvider;
    /**
     * - The content's identifier: a bare ID for most
     * providers, the canonical source URL for SoundCloud (its widget wants the URL).
     */
    id: string;
    /**
     * - Sub-type for services with several:
     * instagram `'post' | 'reel' | 'tv'`; spotify `'track' | 'album' | 'playlist' | 'episode' | 'show'`;
     * soundcloud `'track' | 'playlist'`; twitch `'video' | 'clip'`.
     */
    kind?: string;
    /**
     * - A CSS `aspect-ratio` for the iframe's wrapper: `'16/9'`, `'9/16'` or `'1/1'`.
     */
    aspectRatio: string;
};
export type VideoInput = {
    /**
     * - A link to the item, in any format listed under {@link parseVideoUrl}.
     */
    url?: string;
    /**
     * - The item's ID; with `provider`, the URL isn't read.
     */
    id?: string;
    /**
     * - The item's service; with `id`, the URL isn't read.
     */
    provider?: VideoProvider;
};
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
export declare function parseVideoUrl(input: VideoInput | null | undefined): ParsedVideo | null;
