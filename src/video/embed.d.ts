/**
 * The iframe `src` for a video or audio item read by `parseVideoUrl`.
 *
 * @module video/embed
 */
import type { ParsedVideo } from './parse.js';
export type EmbedOptions = {
    /**
     * - Start playing on load. youtube, vimeo, tiktok, twitch, loom, streamable. Default `false`.
     */
    autoplay?: boolean;
    /**
     * - YouTube only: `false` sends `rel=0` (related videos from the same channel only); `true` leaves YouTube's default. Default `false`.
     */
    rel?: boolean;
    /**
     * - YouTube only: hide the branded title bar. Default `false`.
     */
    modestbranding?: boolean;
    /**
     * - Start muted. youtube, vimeo, twitch, streamable. Default `false`.
     */
    mute?: boolean;
    /**
     * - Play again from the start at the end. youtube, vimeo, streamable. Default `false`.
     */
    loop?: boolean;
    /**
     * - Twitch only, and required by it: the hostname serving the iframe. Default `'localhost'`.
     */
    parent?: string;
};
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
export declare function buildEmbedSrc(parsed: ParsedVideo, opts?: EmbedOptions): string;
