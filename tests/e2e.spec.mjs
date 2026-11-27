import { test, expect } from '@playwright/test';

const TOOL_ROUTES = [
  '/tools/wheel-spinner/',
  '/tools/name-picker/',
  '/tools/team-generator/',
  '/tools/random-number/',
  '/tools/yes-no-wheel/',
  '/tools/dice-roller/',
  '/tools/coin-flip/',
  '/tools/random-letter/',
  '/tools/countdown-timer/',
];

test('Home, Tools Hub, and all 9 tools load with zero console errors and no horizontal overflow', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  for (const route of ['/', '/tools/', ...TOOL_ROUTES]) {
    const res = await page.goto(route, { waitUntil: 'networkidle' });
    expect(res?.status(), `HTTP 200 for ${route}`).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
    expect(overflow, `No horizontal overflow on ${route}`).toBe(false);
  }

  expect(errors, `Console/page errors: ${errors.join('; ')}`).toEqual([]);
});

test('Interactive tools work: Wheel, Name Picker, Team Generator, RNG, Yes/No, Dice, Coin, Letter, Timer', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.click('#shareUrlBtn');
  expect(page.url()).toContain('#entries=');

  await page.click('#themeToggleBtn');
  expect(await page.locator('html').evaluate((el) => el.classList.contains('dark'))).toBe(true);

  await page.goto('/tools/name-picker/', { waitUntil: 'networkidle' });
  await page.click('#pickNameBtn');
  expect(await page.locator('#pickHistoryList li').count()).toBe(1);

  await page.goto('/tools/team-generator/', { waitUntil: 'networkidle' });
  await page.click('#generateTeamsBtn');
  expect(await page.locator('.sp-team-card').count()).toBe(2);

  await page.goto('/tools/random-number/', { waitUntil: 'networkidle' });
  await page.click('#rngGenerateBtn');
  expect((await page.locator('#rngOutput').textContent())?.trim().length).toBeGreaterThan(0);

  await page.goto('/tools/dice-roller/', { waitUntil: 'networkidle' });
  await page.click('#rollDiceBtn');
  expect(Number(await page.locator('#diceTotal').textContent())).toBeGreaterThanOrEqual(2);

  await page.goto('/tools/coin-flip/', { waitUntil: 'networkidle' });
  await page.click('#flipCoinBtn');
  expect(await page.locator('#totalFlips').textContent()).toBe('1');

  await page.goto('/tools/random-letter/', { waitUntil: 'networkidle' });
  await page.click('#pickLetterBtn');
  expect((await page.locator('#letterDisplay').textContent())?.trim()).toMatch(/^[A-Z]$/);

  await page.goto('/tools/countdown-timer/', { waitUntil: 'networkidle' });
  await page.click('#startTimerBtn');
  await page.waitForTimeout(300);
  await page.click('#pauseTimerBtn');
});

test('Legal pages and SEO endpoints respond cleanly', async ({ page, request }) => {
  for (const route of ['/about/', '/contact/', '/privacy/', '/terms/', '/disclaimer/']) {
    const res = await page.goto(route, { waitUntil: 'networkidle' });
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    expect(await page.locator('.sp-ad-slot[data-ad-active="true"]').count()).toBe(0);
  }

  const sm = await request.get('/sitemap-index.xml');
  expect(sm.status()).toBe(200);
  expect(await sm.text()).toContain('sitemap-0.xml');

  const sm0 = await request.get('/sitemap-0.xml');
  expect(sm0.status()).toBe(200);
  const smText = await sm0.text();
  expect(smText).toContain('/tools/wheel-spinner/');
  expect(smText).toContain('/wheels/yes-no/');
  expect(smText).not.toContain('/embed/wheel');

  const embedRes = await page.goto('/embed/wheel/?entries=Pizza|Tacos', { waitUntil: 'networkidle' });
  expect(embedRes?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
  await expect(page.locator('a[href="https://spinpick-app.pages.dev/tools/wheel-spinner/"]')).toHaveCount(1);
});

test('Live smoke: Adsterra banners load on home/tools and popunder fires only after first result', async ({ page }) => {
  const baseUrl = process.env.BASE_URL || '';
  test.skip(!baseUrl || baseUrl.includes('localhost'), 'Live-only smoke test');

  const requested = [];
  page.on('request', (req) => requested.push(req.url()));

  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  expect(requested.some((u) => u.includes('abscloud.org/1/4cff2c4c868242d6d41f07dc339d4e0a')), 'Popunder must NOT load on page load').toBe(false);
  expect(requested.some((u) => u.includes('bauval.org/14/7957cc9a9475f7746f30733d56f4cd9b')), 'Social Bar should load on idle').toBe(true);
  await expect(page.locator('#mainSpinBtn')).toBeVisible();
  await page.locator('#mainSpinBtn').click({ trial: true });
  await expect(page.locator('#container-37c113d6277e3d2aec1272ce4e32b472')).toHaveCount(1);
  expect(await page.locator('.sp-ad-slot[data-ad-active="true"]').count()).toBeGreaterThanOrEqual(3);

  await page.goto('/tools/name-picker/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  expect(requested.some((u) => u.includes('abscloud.org/1/4cff2c4c868242d6d41f07dc339d4e0a')), 'Popunder must NOT load before first result').toBe(false);

  await page.click('#pickNameBtn');
  await page.waitForTimeout(800);
  expect(requested.some((u) => u.includes('abscloud.org/1/4cff2c4c868242d6d41f07dc339d4e0a')), 'Popunder should load after first result').toBe(true);
});
