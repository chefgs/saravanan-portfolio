import assert from 'node:assert/strict';
import { test } from 'node:test';
import { jsonLdScript, metaDescription } from '../../src/lib/site.ts';

test('keeps a short description as it is', () => {
  assert.equal(metaDescription('Short text.', 20), 'Short text.');
});

test('cuts a long description at a word boundary and drops trailing punctuation', () => {
  assert.equal(metaDescription('Cloud, DevOps, and AI platforms', 16), 'Cloud, DevOps…');
});

test('cuts text without spaces at the limit', () => {
  assert.equal(metaDescription('abcdefghij', 5), 'abcd…');
});

test('escapes "<" so JSON-LD cannot close its script tag', () => {
  const out = jsonLdScript({ headline: '</script>' });
  assert.ok(!out.includes('<'));
  assert.deepEqual(JSON.parse(out), { headline: '</script>' });
});
