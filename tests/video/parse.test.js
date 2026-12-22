import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseVideoUrl } from '../../src/index.js';

// ── parseVideoUrl ───────────────────────────

describe('parseVideoUrl — YouTube', () => {
  it('youtu.be short URL', () => {
    const r = parseVideoUrl({ url: 'https://youtu.be/dQw4w9WgXcQ' });
    assert.deepEqual(r, { provider: 'youtube', id: 'dQw4w9WgXcQ', aspectRatio: '16/9' });
  });
  it('youtube.com/watch?v=', () => {
    const r = parseVideoUrl({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' });
    assert.equal(r?.provider, 'youtube');
    assert.equal(r?.id, 'dQw4w9WgXcQ');
  });
  it('youtube.com/embed/', () => {
    const r = parseVideoUrl({ url: 'https://youtube.com/embed/dQw4w9WgXcQ' });
    assert.equal(r?.id, 'dQw4w9WgXcQ');
  });
  it('youtube.com/shorts/', () => {
    const r = parseVideoUrl({ url: 'https://youtube.com/shorts/dQw4w9WgXcQ' });
    assert.equal(r?.id, 'dQw4w9WgXcQ');
  });
});

describe('parseVideoUrl — Vimeo', () => {
  it('vimeo.com/ID', () => {
    const r = parseVideoUrl({ url: 'https://vimeo.com/123456789' });
    assert.deepEqual(r, { provider: 'vimeo', id: '123456789', aspectRatio: '16/9' });
  });
  it('vimeo.com/video/ID', () => {
    const r = parseVideoUrl({ url: 'https://vimeo.com/video/123456789' });
    assert.equal(r?.id, '123456789');
  });
});

describe('parseVideoUrl — TikTok / Instagram', () => {
  it('TikTok user video URL', () => {
    const r = parseVideoUrl({ url: 'https://www.tiktok.com/@user/video/7234567890' });
    assert.deepEqual(r, { provider: 'tiktok', id: '7234567890', aspectRatio: '9/16' });
  });
  it('TikTok embed URL', () => {
    const r = parseVideoUrl({ url: 'https://www.tiktok.com/embed/v2/7234567890' });
    assert.equal(r?.id, '7234567890');
  });
  it('Instagram post', () => {
    const r = parseVideoUrl({ url: 'https://www.instagram.com/p/ABC123/' });
    assert.deepEqual(r, { provider: 'instagram', id: 'ABC123', kind: 'post', aspectRatio: '1/1' });
  });
  it('Instagram reel — 9:16 aspect', () => {
    const r = parseVideoUrl({ url: 'https://www.instagram.com/reel/ABC123/' });
    assert.equal(r?.kind, 'reel');
    assert.equal(r?.aspectRatio, '9/16');
  });
  it('Instagram IGTV', () => {
    const r = parseVideoUrl({ url: 'https://www.instagram.com/tv/ABC123/' });
    assert.equal(r?.kind, 'tv');
  });
});

describe('parseVideoUrl — SoundCloud / Spotify', () => {
  it('SoundCloud track', () => {
    const r = parseVideoUrl({ url: 'https://soundcloud.com/user/track-name' });
    assert.equal(r?.provider, 'soundcloud');
    assert.equal(r?.kind, 'track');
    assert.equal(r?.id, 'https://soundcloud.com/user/track-name');
  });
  it('SoundCloud playlist (sets)', () => {
    const r = parseVideoUrl({ url: 'https://soundcloud.com/user/sets/my-playlist' });
    assert.equal(r?.kind, 'playlist');
  });
  it('Spotify track', () => {
    const r = parseVideoUrl({ url: 'https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh' });
    assert.deepEqual(r, {
      provider: 'spotify',
      id: '4iV5W9uYEdYUVa79Axb7Rh',
      kind: 'track',
      aspectRatio: '1/1',
    });
  });
  it('Spotify episode', () => {
    const r = parseVideoUrl({ url: 'https://open.spotify.com/episode/EP123' });
    assert.equal(r?.kind, 'episode');
  });
});

describe('parseVideoUrl — Twitch', () => {
  it('Twitch VOD', () => {
    const r = parseVideoUrl({ url: 'https://www.twitch.tv/videos/123456789' });
    assert.deepEqual(r, { provider: 'twitch', id: '123456789', kind: 'video', aspectRatio: '16/9' });
  });
  it('Twitch clip (clips.twitch.tv)', () => {
    const r = parseVideoUrl({ url: 'https://clips.twitch.tv/MyAwesomeClip-xyz' });
    assert.equal(r?.kind, 'clip');
    assert.equal(r?.id, 'MyAwesomeClip-xyz');
  });
  it('Twitch clip (user/clip/slug)', () => {
    const r = parseVideoUrl({ url: 'https://www.twitch.tv/user/clip/MyAwesomeClip-xyz' });
    assert.equal(r?.kind, 'clip');
  });
});

describe('parseVideoUrl — Loom / Wistia / Streamable', () => {
  it('Loom share URL', () => {
    const r = parseVideoUrl({ url: 'https://www.loom.com/share/abc123' });
    assert.deepEqual(r, { provider: 'loom', id: 'abc123', aspectRatio: '16/9' });
  });
  it('Wistia medias URL', () => {
    const r = parseVideoUrl({ url: 'https://acme.wistia.com/medias/xyz123' });
    assert.equal(r?.provider, 'wistia');
    assert.equal(r?.id, 'xyz123');
  });
  it('Streamable short URL', () => {
    const r = parseVideoUrl({ url: 'https://streamable.com/abc123' });
    assert.deepEqual(r, { provider: 'streamable', id: 'abc123', aspectRatio: '16/9' });
  });
  it('Streamable /e/ URL', () => {
    const r = parseVideoUrl({ url: 'https://streamable.com/e/abc123' });
    assert.equal(r?.id, 'abc123');
  });
});

describe('parseVideoUrl — bare ID + provider', () => {
  it('YouTube via { id, provider }', () => {
    const r = parseVideoUrl({ id: 'dQw4w9WgXcQ', provider: 'youtube' });
    assert.deepEqual(r, { provider: 'youtube', id: 'dQw4w9WgXcQ', aspectRatio: '16/9' });
  });
  it('TikTok via { id, provider } gets 9:16', () => {
    const r = parseVideoUrl({ id: '7234567890', provider: 'tiktok' });
    assert.equal(r?.aspectRatio, '9/16');
  });
  it('Instagram via { id, provider } gets 1:1 by default', () => {
    const r = parseVideoUrl({ id: 'ABC', provider: 'instagram' });
    assert.equal(r?.aspectRatio, '1/1');
  });
});

describe('parseVideoUrl — failure cases', () => {
  it('returns null for empty input', () => {
    assert.equal(parseVideoUrl({}), null);
    assert.equal(parseVideoUrl(null), null);
    assert.equal(parseVideoUrl(undefined), null);
  });
  it('returns null for unknown URL', () => {
    assert.equal(parseVideoUrl({ url: 'https://example.com/foo' }), null);
  });
  it('returns null when only id is set (no provider)', () => {
    assert.equal(parseVideoUrl({ id: 'abc' }), null);
  });
});
