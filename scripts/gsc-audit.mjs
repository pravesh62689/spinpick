// Usage: node scripts/gsc-audit.mjs [--site https://spinpick-app.pages.dev/] [--submit-sitemap]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

function argVal(flag) {
  const i = process.argv.indexOf(flag);
  return i > -1 ? process.argv[i + 1] : null;
}

const siteUrl = (argVal('--site') || 'https://spinpick-app.pages.dev/').replace(/\/?$/, '/');
const submitSitemap = process.argv.includes('--submit-sitemap');
const tokenPath = path.join(REPO_ROOT, 'secrets', 'token-gsc-spinpick.json');

if (!fs.existsSync(tokenPath)) {
  console.error(`Missing GSC token at ${tokenPath}`);
  process.exit(1);
}

const tokenJson = JSON.parse(fs.readFileSync(tokenPath, 'utf8'));
const accessToken = tokenJson.access_token;
if (!accessToken) {
  console.error('Token JSON missing access_token');
  process.exit(1);
}

async function gscFetch(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  const text = await res.text();
  return { status: res.status, body: text ? JSON.parse(text) : null };
}

const encodedSite = encodeURIComponent(siteUrl);
if (submitSitemap) {
  const sitemapUrl = encodeURIComponent(`${siteUrl}sitemap-index.xml`);
  const putRes = await gscFetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps/${sitemapUrl}`,
    { method: 'PUT' }
  );
  console.log('Sitemap PUT:', putRes.status);
}

const smList = await gscFetch(`https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps`);
console.log('Sitemaps:', JSON.stringify(smList));
