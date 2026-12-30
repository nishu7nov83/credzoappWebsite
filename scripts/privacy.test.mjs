// The privacy policy is a static page (rewritten to by vercel.json). It shares the site's look, and its wording must not change by accident.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const html = readFileSync('public/privacy-policy.html', 'utf8');

test('privacy policy wording is unchanged by styling work', () => {
  const body = html.slice(html.indexOf('<div class="body">'), html.indexOf('<footer'));
  const hash = createHash('sha256').update(body).digest('hex');
  // Update this hash only when the policy text is changed on purpose (last deliberate change: 2026-12-30 promotional-email disclosure).
  assert.equal(hash, '8155b776fe289fb75078135d596cc97007687dbc4a5738473b7cab049a27f053');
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

// Disclosures added 2026-12-28: the policy must name the third parties the app actually uses.
const section = (id) => {
  const i = html.indexOf(`id="${id}"`);
  const j = html.indexOf('<div class="section"', i + 10);
  return html.slice(i, j === -1 ? html.indexOf('<footer') : j);
};

test('policy is dated for the 29 December 2026 update', () => {
  assert.match(html, /Last updated: December 30, 2026/);
});

test('section 1 discloses crash reports, usage analytics, install source and provider sign-in', () => {
  const s1 = section('s1');
  assert.match(s1, /Sentry/);
  assert.match(s1, /email address and name of the signed-in user/);
  assert.match(s1, /Google Firebase Analytics/);
  assert.match(s1, /install referrer/);
  assert.match(s1, /Google or Apple sign-in/);
  assert.match(s1, /Google Play/);
});

test('section 2 no longer calls usage analytics anonymised', () => {
  const s2 = section('s2');
  assert.match(s2, /pseudonymised/);
  assert.doesNotMatch(s2, /aggregate, anonymised form/);
});

test('section 5 names the service providers the app uses', () => {
  const s5 = section('s5');
  for (const name of ['Google Firebase', 'Sentry', 'Google Play', 'Apple']) assert.ok(s5.includes(name), `section 5 should name ${name}`);
  assert.match(s5, /do not use .* for advertising/);
});
