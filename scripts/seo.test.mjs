// Post-build checks for SEO and attribution. Run with `npm test` (builds first).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = (p) => join(process.cwd(), 'dist', p);
const read = (p) => readFileSync(dist(p), 'utf8');
const SPA_ROUTES = new Set(['/', '/privacy-policy', '/account-deletion']);

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

test('index.html is crawlable without JavaScript', () => {
  const html = read('index.html');
  assert.match(html, /<title>[^<]{20,}<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{80,}"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/credzoapp\.com\/"/);
  assert.match(html, /<meta property="og:image" content="https:\/\/credzoapp\.com\/og-image\.png"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(html, /<noscript>[\s\S]*<h1>[\s\S]*<\/noscript>/);
});

test('og-image.png is 1200x630', () => {
  const buf = readFileSync(dist('og-image.png'));
  assert.equal(buf.readUInt32BE(16), 1200);
  assert.equal(buf.readUInt32BE(20), 630);
  assert.ok(buf.length < 1_000_000, 'keep under 1 MB');
});

test('structured data makes no iOS claim', () => {
  const src = readFileSync('src/pages/Home.jsx', 'utf8');
  assert.doesNotMatch(src, /"operatingSystem":\s*"[^"]*iOS/);
});

test('prices live in one file and no component hardcodes them', () => {
  assert.ok(existsSync('src/data/prices.js'), 'src/data/prices.js missing');
  const prices = readFileSync('src/data/prices.js', 'utf8');
  assert.match(prices, /export const PRICES/);
  for (const f of ['src/components/Pricing.jsx', 'src/components/PromoBanner.jsx', 'src/components/Footer.jsx', 'src/pages/Home.jsx']) {
    const s = readFileSync(f, 'utf8');
    assert.doesNotMatch(s, /₹\s?\d/, `${f} hardcodes a rupee price`);
    assert.doesNotMatch(s, /"price":\s*"[1-9]/, `${f} hardcodes a structured-data price`);
    assert.match(s, /data\/prices/, `${f} should import the shared prices`);
  }
});

test('footer plan links show the current price, not the list price', () => {
  const footer = readFileSync('src/components/Footer.jsx', 'utf8');
  assert.match(footer, /PRICES\.pro\.current/);
  assert.match(footer, /PRICES\.elite\.current/);
  assert.doesNotMatch(footer, /PRICES\.(pro|elite)\.list/);
});

test('every Play Store link carries a UTM referrer', () => {
  const offenders = [];
  for (const f of walk('src').filter((x) => /\.(jsx?|html)$/.test(x))) {
    const s = readFileSync(f, 'utf8');
    if (s.includes('play.google.com/store/apps/details?id=com.credzo.dailyexpense"')) offenders.push(f);
  }
  assert.deepEqual(offenders, [], 'use playUrl(placement) instead of a bare Play link');
});

test('every sitemap URL resolves to a file or an SPA route', () => {
  const xml = read('sitemap.xml');
  const locs = [...xml.matchAll(/<loc>https:\/\/credzoapp\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
  assert.ok(locs.length >= 4, 'sitemap should list the new tool page too');
  for (const loc of locs) {
    if (SPA_ROUTES.has(loc)) continue;
    const file = loc.endsWith('/') ? `${loc}index.html` : `${loc}/index.html`;
    assert.ok(existsSync(dist(file)), `${loc} -> missing ${file}`);
  }
  assert.match(xml, /<loc>https:\/\/credzoapp\.com\/<\/loc>\s*<lastmod>2026-1[0-2]-/, 'home lastmod is stale');
});

test('forex markup calculator page', () => {
  const html = read('tools/forex-markup/index.html');
  assert.match(html, /<title>[^<]*[Ff]orex [Mm]arkup[^<]*<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/credzoapp\.com\/tools\/forex-markup\/"/);
  assert.match(html, /<meta name="description" content="[^"]{80,160}"/);
  assert.match(html, /"@type":\s*"FAQPage"/);
  assert.match(html, /id="calc"/);
  assert.match(html, /referrer=utm_source%3Dwebsite/);
  assert.match(html, /<h1>/);
});

test('forex calculator maths', () => {
  const html = read('tools/forex-markup/index.html');
  const m = html.match(/\/\*calc\*\/([\s\S]*?)\/\*endcalc\*\//);
  assert.ok(m, 'calc block markers missing');
  const calc = new Function(`${m[1]}; return calcMarkup;`)();
  const r = calc({ amount: 100, rate: 85, markupPct: 3.5, gstPct: 18 });
  assert.equal(r.base, 8500);
  assert.equal(r.fee, 297.5);
  assert.equal(r.gst, 53.55);
  assert.equal(r.total, 8851.05);
  assert.equal(r.effectivePct, 4.13);
  assert.deepEqual(calc({ amount: 0, rate: 85, markupPct: 3.5, gstPct: 18 }).total, 0);
  assert.equal(calc({ amount: 100, rate: 85, markupPct: 0, gstPct: 18 }).total, 8500);
  assert.equal(calc({ amount: NaN, rate: 85, markupPct: 3.5, gstPct: 18 }), null);
});

test('forex page layout: nav aligns with content and fields share a baseline', () => {
  const html = read('tools/forex-markup/index.html');
  const mainW = html.match(/main\{max-width:(\d+)px;margin:0 auto;padding:\d+px (\d+)px \d+px\}/);
  const navW = html.match(/\.nav-inner\{max-width:(\d+)px/);
  assert.ok(mainW && navW, 'main and nav-inner widths must be declared');
  // nav-inner is the main column minus main's side padding, so logo and content share a left edge
  assert.equal(Number(navW[1]), Number(mainW[1]) - 2 * Number(mainW[2]));
  assert.match(html, /\.field\{[^}]*justify-content:flex-end/);
  assert.equal((html.match(/class="field"/g) || []).length, 4);
});

test('organization structured data lists the social profiles linked in the footer', () => {
  const home = readFileSync('src/pages/Home.jsx', 'utf8');
  const footer = readFileSync('src/components/Footer.jsx', 'utf8');
  const socials = [...footer.matchAll(/href="(https:\/\/(?:linkedin\.com|www\.instagram\.com|x\.com)\/[^"?]*)/g)].map((m) => m[1]);
  assert.equal(socials.length, 3);
  assert.match(home, /"sameAs":\s*\[/);
  for (const url of socials) assert.ok(home.includes(url), `sameAs missing ${url}`);
});
