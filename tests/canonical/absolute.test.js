import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { absUrl, originOf } from '../../src/index.js';

const SITE = new URL('https://example.com/');

// ── absUrl ──────────────────────────────────

describe('absUrl', () => {
	it('resolves a root-relative path against a URL base', () => {
		assert.equal(absUrl('/og.png', SITE), 'https://example.com/og.png');
	});

	it('accepts a string base', () => {
		assert.equal(absUrl('/a/b', 'https://example.com'), 'https://example.com/a/b');
	});

	it('normalises a trailing slash on the base (no double slash)', () => {
		assert.equal(absUrl('/x', 'https://example.com/'), 'https://example.com/x');
	});

	it('falls back to the second base when the first is nullish', () => {
		assert.equal(absUrl('/x', undefined, SITE), 'https://example.com/x');
	});

	it('leaves an already-absolute path unchanged (base ignored)', () => {
		assert.equal(absUrl('https://cdn.test/i.png', SITE), 'https://cdn.test/i.png');
	});

	it('returns the path unchanged when no base is resolvable', () => {
		assert.equal(absUrl('/x'), '/x');
		assert.equal(absUrl('/x', undefined, undefined), '/x');
	});

	it('joins a relative path against a base path', () => {
		assert.equal(absUrl('leo', 'https://example.com/types/zodiac/'), 'https://example.com/types/zodiac/leo');
	});
});

// ── originOf ────────────────────────────────

describe('originOf', () => {
	it('returns the origin of a URL base (no trailing slash)', () => {
		assert.equal(originOf(SITE), 'https://example.com');
	});

	it('returns the origin of a string base', () => {
		assert.equal(originOf('https://example.com/some/path'), 'https://example.com');
	});

	it('falls back to the second base', () => {
		assert.equal(originOf(undefined, SITE), 'https://example.com');
	});

	it("returns '' when unresolvable", () => {
		assert.equal(originOf(), '');
		assert.equal(originOf('/relative'), '');
	});
});
