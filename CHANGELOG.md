# Changelog

All notable changes to `@arraypress/url` are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] — Unreleased

### Added

Three packages in one, each export under its old name and with its old behaviour:

- Canonical URLs (`src/canonical/`), from `@arraypress/site-url` 1.0.0: `absUrl`, `originOf`, `joinUrl`, `stripTrailingSlash`, `ensureTrailingSlash`.
- Tracking (`src/tracking/`), from `@arraypress/clean-link` 1.2.0: `withoutTracking`, `cleanLink`, `cleanReport`, `shortenerService`, `SHORTENER_HOSTS`, `AFFILIATE_PARAMETERS`, and the types `CleanOptions`, `CleanReport`, `RemovedParameter`, `SignedScheme`, `TrackingCategory`. Still held to swift-url-kit's output: all 795 golden lines and reports match. The golden harness is in `scripts/golden/`, the fixtures in `tests/tracking/fixtures/`.
- Video (`src/video/`), from `@arraypress/video-utils` 1.0.0: `parseVideoUrl`, `buildEmbedSrc`, and the types `VideoProvider`, `ParsedVideo`, `EmbedOptions`, plus `VideoInput` (the argument of `parseVideoUrl`, which had no name).

### Changed

- Every declaration file is generated from the JSDoc (`npm run types`); site-url's and video-utils' were hand-written. `absUrl` and `originOf` now say they take `null` bases, and `parseVideoUrl` a `null` input, which they always handled.
- `npm test` lints, type-checks the JSDoc strictly, runs the tests and checks for copied code, for all three areas (site-url and video-utils only ran their tests). Their tests are unchanged apart from paths, null-safe property reads, and one shared assertion helper in the embed tests.
- Node 20 or later (`engines`), as clean-link already required.
