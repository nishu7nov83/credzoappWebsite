// The privacy policy is a static page (rewritten to by vercel.json). It shares the site's look, and its wording must not change by accident.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const html = readFileSync('public/privacy-policy.html', 'utf8');

test('privacy policy wording is unchanged by styling work', () => {
  const body = html.slice(html.indexOf('<div class="body">'), html.indexOf('<footer'));
  const hash = createHash('sha256').update(body).digest('hex');
  // Update this hash only when the policy text is changed on purpose.
  assert.equal(hash, '17f955f43284b8a9ed255d003e09233e18ba33bcacfb2eb2aed0b0de24755b11');
});

test('privacy policy uses the site palette and fonts, not the old blue theme', () => {
  assert.match(html, /#0E1A2B/i);
  assert.match(html, /fonts\.googleapis\.com\/css2\?family=Bricolage\+Grotesque/);
  assert.doesNotMatch(html, /#4361ee|#f8faff|#1a1a2e/i);
});

test('privacy policy shares the new social image', () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/credzoapp\.com\/og-image\.png"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
});

test('privacy policy still states the SMS data flow and deletion', () => {
  assert.match(html, /READ_SMS/);
  assert.match(html, /permanently deleted/);
  assert.match(html, /transmitted over HTTPS/);
});
