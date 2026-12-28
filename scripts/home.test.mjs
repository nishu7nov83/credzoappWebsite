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
