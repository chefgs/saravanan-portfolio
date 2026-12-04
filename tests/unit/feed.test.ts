import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { getLatestPosts, parseFeed, type BlogPost } from '../../src/lib/feed.ts';

const fixture = readFileSync(new URL('../fixtures/feed.xml', import.meta.url), 'utf8');
const fallback: BlogPost[] = [
  { title: 'Curated', description: '', link: 'https://gsaravanan.com/posts/curated', category: 'Compliance', tags: [] },
];

async function run(fetcher: () => Promise<Response>, limit?: number) {
  const warnings: string[] = [];
  const posts = await getLatestPosts(fallback, { fetcher, limit, warn: (message) => warnings.push(message) });
  return { posts, warnings };
}

test('orders posts newest first and keeps only titled blog post links', () => {
  assert.deepEqual(
    parseFeed(fixture).map((post) => post.link.split('/').pop()),
    ['newer', 'older', 'bare']
  );
});

test('decodes entities and CDATA', () => {
  const [newer, older] = parseFeed(fixture);
  assert.equal(newer.title, 'Newer post — what\'s changed');
  assert.equal(older.title, 'Older post: Terraform & "drift"');
  assert.equal(older.description, 'Uses <state> files & plans.');
});

test('maps the first category to a topic label and the rest to up to three unique tags', () => {
  const [newer, , bare] = parseFeed(fixture);
  assert.equal(newer.category, 'AI-SDLC');
  assert.deepEqual(newer.tags, ['#SupplyChain', '#Rust', '#Security']);
  assert.equal(newer.date, '2026-11-28T00:00:00.000Z');
  assert.equal(bare.category, 'Field Notes');
  assert.equal(bare.date, undefined);
  assert.equal(bare.description, '');
});

test('labels an unknown topic from its slug and leaves unknown or invalid entities alone', () => {
  const [post] = parseFeed(
    '<rss><item><title>&nbsp;x &#99999999;</title><link>https://gsaravanan.com/posts/a</link><category>edge-computing</category></item></rss>'
  );
  assert.equal(post.category, 'Edge Computing');
  assert.equal(post.title, '&nbsp;x &#99999999;');
});

test('returns the latest posts up to the limit', async () => {
  const { posts, warnings } = await run(async () => new Response(fixture), 2);
  assert.deepEqual(posts.map((post) => post.link.split('/').pop()), ['newer', 'older']);
  assert.deepEqual(warnings, []);
});

const failures: [string, () => Promise<Response>, RegExp][] = [
  ['a bad status', async () => new Response('blocked', { status: 403 }), /returned HTTP 403/],
  ['an HTML challenge page', async () => new Response('<!DOCTYPE html><title>Just a moment</title>'), /no readable posts/],
  ['a truncated feed', async () => new Response('<rss><channel><item><title>Cut'), /no readable posts/],
  ['a network error', async () => { throw new TypeError('fetch failed'); }, /could not fetch .* \(fetch failed\)/],
  ['a timeout', async () => { throw new DOMException('The operation timed out', 'TimeoutError'); }, /timed out/],
];

for (const [name, fetcher, reason] of failures) {
  test(`shows the curated posts and logs why on ${name}`, async () => {
    const { posts, warnings } = await run(fetcher);
    assert.equal(posts, fallback);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], reason);
  });
}
