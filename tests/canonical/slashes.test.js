import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { joinUrl, stripTrailingSlash, ensureTrailingSlash } from '../../src/index.js';

// ── joinUrl ─────────────────────────────────

describe('joinUrl', () => {
	it('joins with single slashes', () => {
		assert.equal(joinUrl('https://x.com/a/', '/b/', 'c'), 'https://x.com/a/b/c');
	});

	it('joins path segments', () => {
		assert.equal(joinUrl('/types', 'zodiac', 'leo'), '/types/zodiac/leo');
	});

	it('skips empty/nullish segments', () => {
		assert.equal(joinUrl('/a', '', null, undefined, 'b'), '/a/b');
	});

	it('strips a trailing slash on the head', () => {
		assert.equal(joinUrl('https://x.com/', 'a'), 'https://x.com/a');
	});

	it('accepts numeric segments', () => {
		assert.equal(joinUrl('/types/enneagram', 4), '/types/enneagram/4');
	});
});

// ── stripTrailingSlash ──────────────────────

describe('stripTrailingSlash', () => {
	it('removes a trailing slash', () => {
		assert.equal(stripTrailingSlash('https://x.com/a/'), 'https://x.com/a');
	});

	it('removes multiple trailing slashes', () => {
		assert.equal(stripTrailingSlash('https://x.com/a///'), 'https://x.com/a');
	});

	it("preserves a lone root '/'", () => {
		assert.equal(stripTrailingSlash('/'), '/');
	});

	it('leaves a slashless URL unchanged', () => {
		assert.equal(stripTrailingSlash('https://x.com/a'), 'https://x.com/a');
	});
});

// ── ensureTrailingSlash ─────────────────────

describe('ensureTrailingSlash', () => {
	it('adds a trailing slash when missing', () => {
		assert.equal(ensureTrailingSlash('https://x.com/a'), 'https://x.com/a/');
	});

	it('keeps a single trailing slash', () => {
		assert.equal(ensureTrailingSlash('https://x.com/a/'), 'https://x.com/a/');
	});

	it('leaves URLs with a query or hash untouched', () => {
		assert.equal(ensureTrailingSlash('https://x.com/a?b=1'), 'https://x.com/a?b=1');
		assert.equal(ensureTrailingSlash('https://x.com/a#top'), 'https://x.com/a#top');
	});
});
