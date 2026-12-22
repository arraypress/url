/**
 * @arraypress/url
 *
 * Links, three ways:
 * - canonical: absolute and canonical URLs from a site's base, joined paths
 *   and trailing slashes (was `@arraypress/site-url`).
 * - tracking: the tracking taken out of a link, offline — tracking
 *   parameters, redirect wrappers, Amazon and eBay slugs, share fragments —
 *   with a report of what went and why, and short-link recognition. A port
 *   of swift-url-kit's URLStripper, held to its output (was
 *   `@arraypress/clean-link`).
 * - video: video and audio links read into `{ provider, id, kind?,
 *   aspectRatio }`, and the iframe `src` to embed them (was
 *   `@arraypress/video-utils`).
 *
 * Zero dependencies. Works in any JS runtime with `URL`.
 *
 * @module @arraypress/url
 */
export { absUrl, originOf } from './canonical/absolute.js';
export { ensureTrailingSlash, joinUrl, stripTrailingSlash } from './canonical/slashes.js';
export { cleanLink, cleanReport, withoutTracking } from './tracking/clean.js';
export { shortenerService } from './tracking/shorteners.js';
export { AFFILIATE_PARAMETERS } from './tracking/data/affiliate.js';
export { SHORTENER_HOSTS } from './tracking/data/shorteners.js';
export { parseVideoUrl } from './video/parse.js';
export { buildEmbedSrc } from './video/embed.js';
export type CleanOptions = import('./tracking/clean.js').CleanOptions;
export type CleanReport = import('./tracking/clean.js').CleanReport;
export type RemovedParameter = import('./tracking/clean.js').RemovedParameter;
export type SignedScheme = import('./tracking/clean.js').SignedScheme;
export type TrackingCategory = import('./tracking/clean.js').TrackingCategory;
export type VideoProvider = import('./video/parse.js').VideoProvider;
export type ParsedVideo = import('./video/parse.js').ParsedVideo;
export type VideoInput = import('./video/parse.js').VideoInput;
export type EmbedOptions = import('./video/embed.js').EmbedOptions;
/**
 * The public types, for a caller's JSDoc or TypeScript.
 *
 * @typedef {import('./tracking/clean.js').CleanOptions} CleanOptions
 * @typedef {import('./tracking/clean.js').CleanReport} CleanReport
 * @typedef {import('./tracking/clean.js').RemovedParameter} RemovedParameter
 * @typedef {import('./tracking/clean.js').SignedScheme} SignedScheme
 * @typedef {import('./tracking/clean.js').TrackingCategory} TrackingCategory
 * @typedef {import('./video/parse.js').VideoProvider} VideoProvider
 * @typedef {import('./video/parse.js').ParsedVideo} ParsedVideo
 * @typedef {import('./video/parse.js').VideoInput} VideoInput
 * @typedef {import('./video/embed.js').EmbedOptions} EmbedOptions
 */
