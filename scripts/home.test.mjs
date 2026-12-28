// Checks for the redesigned home page: honest example figures, honest claims, the new palette.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const bundle = () => {
  const dir = 'dist/assets';
  const js = readdirSync(dir).filter((f) => f.endsWith('.js'));
  return js.map((f) => readFileSync(`${dir}/${f}`, 'utf8')).join('\n');
};

test('the SMS example adds up: the fall in available limit equals the billed rupees', async () => {
  const { FOREX_EXAMPLE } = await import('../src/data/forexExample.js');
  const drop = FOREX_EXAMPLE.before.availableLimit - FOREX_EXAMPLE.foreign.availableLimit;
  assert.equal(drop, FOREX_EXAMPLE.billedInr);
  assert.ok(FOREX_EXAMPLE.billedInr > 0);
  assert.match(FOREX_EXAMPLE.foreign.amount, /^[A-Z]{3} \d/);
});

test('home page leads with the exact-rupee promise', () => {
  const js = bundle();
  assert.ok(js.includes('Your card total,'), 'headline missing from the bundle');
  assert.ok(js.includes('to the rupee.'));
  assert.ok(js.includes('Only your credit card'));
});

test('no claim that SMS never leaves the phone, and the real data flow is stated', () => {
  const js = bundle();
  assert.doesNotMatch(js, /never leaves? (your|the) phone/i);
  assert.ok(js.includes('over HTTPS'), 'plain statement of what is sent is missing');
});

test('estimates are described as counted and correctable, not as excluded', () => {
  const js = bundle();
  assert.doesNotMatch(js, /estimate[^.]{0,60}out of (your )?totals?/i);
  assert.ok(js.includes('≈'));
});

test('example SMS is labelled as an example, not a real transaction', () => {
  assert.ok(bundle().includes('EXAMPLE MESSAGES, NOT A REAL TRANSACTION'));
});

test('new palette: home.css defines the ink and yellow tokens and drops the default blue gradient', () => {
  assert.ok(existsSync('src/styles/home.css'));
  const css = readFileSync('src/styles/home.css', 'utf8');
  assert.match(css, /--ha-ink:\s*#0E1A2B/i);
  assert.match(css, /--ha-yellow:\s*#F6C945/i);
  assert.doesNotMatch(css, /#007AFF|var\(--blue\)|var\(--indigo\)|var\(--magenta\)/i);
});

test('the Play button and the calculator link are on the page', () => {
  const js = bundle();
  assert.ok(js.includes('Get it on Google Play'));
  assert.ok(js.includes('/tools/forex-markup/'));
});

test('contact form and plan prices survive the redesign', () => {
  const js = bundle();
  assert.ok(js.includes('api.web3forms.com'));
  assert.ok(js.includes('current:99'));
});

// ── Screenshot gallery ────────────────────────────────────────────────────────
const jpegSize = (buf) => {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
};

test('gallery data: every screenshot exists, is sized for the web and has useful alt text', async () => {
  const { SCREENSHOTS } = await import('../src/data/screenshots.js');
  assert.ok(SCREENSHOTS.length >= 4);
  for (const s of SCREENSHOTS) {
    const path = `public/screenshots/${s.file}`;
    assert.ok(existsSync(path), `${s.file} missing`);
    const buf = readFileSync(path);
    assert.ok(buf.length < 200_000, `${s.file} is ${buf.length} bytes; keep each under 200 KB`);
    const size = jpegSize(buf);
    assert.deepEqual([size.w, size.h], [s.width, s.height], `${s.file} dimensions differ from the data file`);
    assert.ok(s.alt.length >= 40, `${s.file} alt text is too short to be useful`);
  }
});

test('gallery alt text carries no card-number-like digits or personal names', async () => {
  const { SCREENSHOTS } = await import('../src/data/screenshots.js');
  for (const s of SCREENSHOTS) {
    assert.doesNotMatch(s.alt, /\b\d{4}\b/, `${s.file}: alt text contains four digits`);
    assert.doesNotMatch(s.alt, /Nishant|Mistry|Barkha/i);
  }
});

test('home page shows the gallery, lazy-loaded, with fixed dimensions and a privacy note', () => {
  const js = bundle();
  assert.ok(js.includes('See it in action'));
  assert.ok(js.includes('Card numbers and names are blurred'));
  assert.match(js, /loading:\s*[`"']lazy[`"']/);
  assert.ok(js.includes('credzo-cards.jpg'));
  assert.ok(existsSync('dist/screenshots/credzo-cards.jpg'), 'the built site should ship the screenshot files');
});

test('gallery is keyboard reachable and labelled', () => {
  const src = readFileSync('src/components/ScreenshotGallery.jsx', 'utf8');
  assert.match(src, /tabIndex=\{0\}/);
  assert.match(src, /aria-label=/);
});

test('gallery styles scroll horizontally with snap and keep a visible focus outline', () => {
  const css = readFileSync('src/styles/home.css', 'utf8');
  assert.match(css, /\.ha-shots[^{]*\{[^}]*scroll-snap-type:\s*x/);
  assert.match(css, /\.ha-shots:focus-visible/);
});
