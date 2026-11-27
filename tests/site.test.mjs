import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const TOOL_SLUGS = [
  'wheel-spinner',
  'name-picker',
  'team-generator',
  'random-number',
  'yes-no-wheel',
  'dice-roller',
  'coin-flip',
  'random-letter',
  'countdown-timer',
];

test('Static files: robots.txt, ads.txt, _headers, IndexNow key exist', () => {
  for (const rel of ['public/robots.txt', 'public/ads.txt', 'public/_headers', 'public/d4e8b1a7c9f0423681e5a2b9c7d3f014.txt']) {
    assert.ok(fs.existsSync(path.join(rootDir, rel)), `Missing ${rel}`);
  }
  const robots = fs.readFileSync(path.join(rootDir, 'public/robots.txt'), 'utf8');
  assert.ok(robots.includes('https://spinpick-app.pages.dev/sitemap-index.xml'));
});

test('All 9 tool pages and legal pages exist', () => {
  for (const slug of TOOL_SLUGS) {
    assert.ok(fs.existsSync(path.join(rootDir, `src/pages/tools/${slug}.astro`)), `Missing tool ${slug}`);
  }
  for (const page of ['about.astro', 'contact.astro', 'privacy.astro', 'terms.astro', 'disclaimer.astro', '404.astro', 'embed/wheel.astro', 'wheels/[slug].astro']) {
    assert.ok(fs.existsSync(path.join(rootDir, `src/pages/${page}`)), `Missing ${page}`);
  }
});

test('Ad zones config and Privacy disclosures', () => {
  const zones = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/adZones.json'), 'utf8'));
  assert.strictEqual(zones.enabled, true);
  assert.strictEqual(zones.siteId, '6234377');
  for (const unit of ['popunder', 'native', '728x90', '300x250', '320x50', 'socialbar']) {
    assert.ok(unit in zones.units, `Missing unit ${unit} in adZones.json`);
    assert.strictEqual(zones.units[unit].enabled, true, `Unit ${unit} must be enabled`);
  }
  assert.strictEqual(zones.units.socialbar.id, '32524335');
  const privacy = fs.readFileSync(path.join(rootDir, 'src/pages/privacy.astro'), 'utf8');
  assert.ok(privacy.includes('Adsterra'));
  assert.ok(privacy.includes('Clickadu'));
  assert.ok(privacy.includes('cookies'));
});
