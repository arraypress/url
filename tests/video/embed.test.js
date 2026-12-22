import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildEmbedSrc } from '../../src/index.js';

/**
 * The three play flags Vimeo and Streamable both write.
 *
 * @param {string} src - An iframe `src`.
 */
function assertPlayFlags(src) {
  assert.ok(src.includes('autoplay=1'));
  assert.ok(src.includes('muted=1'));
  assert.ok(src.includes('loop=1'));
}

// ── buildEmbedSrc ───────────────────────────

describe('buildEmbedSrc — YouTube', () => {
  it('basic — nocookie host + rel=0', () => {
    const src = buildEmbedSrc({ provider: 'youtube', id: 'abc12345678', aspectRatio: '16/9' });
    assert.ok(src.startsWith('https://www.youtube-nocookie.com/embed/abc12345678?'));
    assert.ok(src.includes('rel=0'));
  });
  it('autoplay + mute', () => {
    const src = buildEmbedSrc(
      { provider: 'youtube', id: 'abc', aspectRatio: '16/9' },
      { autoplay: true, mute: true },
    );
    assert.ok(src.includes('autoplay=1'));
    assert.ok(src.includes('mute=1'));
  });
  it('loop adds playlist=ID', () => {
    const src = buildEmbedSrc(
      { provider: 'youtube', id: 'abc', aspectRatio: '16/9' },
      { loop: true },
    );
    assert.ok(src.includes('loop=1'));
    assert.ok(src.includes('playlist=abc'));
  });
  it('rel:true removes rel=0', () => {
    const src = buildEmbedSrc(
      { provider: 'youtube', id: 'abc', aspectRatio: '16/9' },
      { rel: true },
    );
    assert.ok(!src.includes('rel=0'));
  });
});

describe('buildEmbedSrc — Vimeo', () => {
  it('always carries dnt=1', () => {
    const src = buildEmbedSrc({ provider: 'vimeo', id: '123', aspectRatio: '16/9' });
    assert.ok(src.includes('dnt=1'));
  });
  it('autoplay + muted', () => {
    const src = buildEmbedSrc(
      { provider: 'vimeo', id: '123', aspectRatio: '16/9' },
      { autoplay: true, mute: true, loop: true },
    );
    assertPlayFlags(src);
  });
});

describe('buildEmbedSrc — other providers', () => {
  it('TikTok autoplay query', () => {
    const src = buildEmbedSrc(
      { provider: 'tiktok', id: '7234567890', aspectRatio: '9/16' },
      { autoplay: true },
    );
    assert.equal(src, 'https://www.tiktok.com/embed/v2/7234567890?autoplay=1');
  });
  it('Instagram reel uses /reel/ kindPath', () => {
    const src = buildEmbedSrc({ provider: 'instagram', id: 'ABC', kind: 'reel', aspectRatio: '9/16' });
    assert.equal(src, 'https://www.instagram.com/reel/ABC/embed/');
  });
  it('SoundCloud carries url query param', () => {
    const src = buildEmbedSrc({
      provider: 'soundcloud',
      id: 'https://soundcloud.com/user/track',
      aspectRatio: '1/1',
    });
    assert.ok(src.includes('url=https%3A%2F%2Fsoundcloud.com%2Fuser%2Ftrack'));
  });
  it('Spotify embed uses kind path', () => {
    const src = buildEmbedSrc({
      provider: 'spotify',
      id: '4iV5W9uYEdYUVa79Axb7Rh',
      kind: 'track',
      aspectRatio: '1/1',
    });
    assert.equal(src, 'https://open.spotify.com/embed/track/4iV5W9uYEdYUVa79Axb7Rh');
  });
  it('Twitch clip URL', () => {
    const src = buildEmbedSrc(
      { provider: 'twitch', id: 'MyClip', kind: 'clip', aspectRatio: '16/9' },
      { parent: 'example.com' },
    );
    assert.ok(src.startsWith('https://clips.twitch.tv/embed?'));
    assert.ok(src.includes('clip=MyClip'));
    assert.ok(src.includes('parent=example.com'));
  });
  it('Twitch VOD prefixes v before the id', () => {
    const src = buildEmbedSrc(
      { provider: 'twitch', id: '123', kind: 'video', aspectRatio: '16/9' },
      { parent: 'example.com' },
    );
    assert.ok(src.includes('video=v123'));
  });
  it('Loom embed URL', () => {
    const src = buildEmbedSrc({ provider: 'loom', id: 'abc', aspectRatio: '16/9' });
    assert.equal(src, 'https://www.loom.com/embed/abc');
  });
  it('Loom embed URL with autoplay', () => {
    const src = buildEmbedSrc({ provider: 'loom', id: 'abc', aspectRatio: '16/9' }, { autoplay: true });
    assert.equal(src, 'https://www.loom.com/embed/abc?autoplay=1');
  });
  it('Wistia embed URL', () => {
    const src = buildEmbedSrc({ provider: 'wistia', id: 'xyz', aspectRatio: '16/9' });
    assert.equal(src, 'https://fast.wistia.net/embed/iframe/xyz');
  });
  it('Streamable bare', () => {
    const src = buildEmbedSrc({ provider: 'streamable', id: 'abc', aspectRatio: '16/9' });
    assert.equal(src, 'https://streamable.com/e/abc');
  });
  it('Streamable with all flags', () => {
    const src = buildEmbedSrc(
      { provider: 'streamable', id: 'abc', aspectRatio: '16/9' },
      { autoplay: true, mute: true, loop: true },
    );
    assertPlayFlags(src);
  });
});
