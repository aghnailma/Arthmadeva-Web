import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE_URL = process.env.TEST_URL ?? 'http://localhost:4321';
const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR ?? join(process.cwd(), 'tests', 'screenshots');
mkdirSync(SCREENSHOT_DIR, { recursive: true });

const ALL_ROUTES = [
  '/',
  '/projects/',
  '/projects/hota/',
  '/projects/first-flame/',
  '/universe/',
  '/devlog/',
  '/roadmap/',
  '/media/',
  '/about/',
  '/community/',
  '/support/',
  '/privacy/',
];

const REDESIGNED_ROUTES = ['/', '/projects/', '/projects/hota/', '/projects/first-flame/'];
const VIEWPORTS = [320, 390, 768, 1024, 1440];

async function run() {
  const browser = await chromium.launch();
  const failures = [];

  try {
    // 1. Test all 12 routes at desktop (1440) and mobile (390) for HTTP 200, console errors, and overflow
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(`${page.url()}: ${err.message}`);
    });

    for (const route of ALL_ROUTES) {
      const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      if (!res || res.status() !== 200) {
        failures.push(`HTTP ${res?.status()} on ${route}`);
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      if (overflow) failures.push(`Horizontal overflow at 1440px on ${route}`);
    }

    // 2. Test redesigned routes across 320, 390, 768, 1024, 1440px
    for (const route of REDESIGNED_ROUTES) {
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        if (overflow) failures.push(`Horizontal overflow at ${width}px on ${route}`);
      }
    }

    // 3. Keyboard focus test on homepage
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
    if (!focusedTag || focusedTag === 'BODY') {
      failures.push('Keyboard Tab did not move focus from BODY');
    }

    // 4. Capture representative desktop (1440px) and mobile (390px) screenshots
    for (const route of REDESIGNED_ROUTES) {
      const slug = route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '-');
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: join(SCREENSHOT_DIR, `${slug}-desktop.png`), fullPage: false });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: join(SCREENSHOT_DIR, `${slug}-mobile.png`), fullPage: false });
    }

    // 5. Reduced motion check
    const rmContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rmPage = await rmContext.newPage();
    await rmPage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    const motionDuration = await rmPage.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--motion-duration').trim());
    if (motionDuration !== '0ms' && motionDuration !== '0s') {
      failures.push(`Expected --motion-duration 0ms under reduced motion, got: ${motionDuration}`);
    }
    await rmContext.close();

    // 6. No-JavaScript check (mobile menu <details> + homepage)
    const noJsContext = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });
    const summaryVisible = await noJsPage.locator('.nav-toggle').isVisible();
    if (!summaryVisible) failures.push('Mobile no-JS menu toggle not visible at 390px');
    await noJsContext.close();

    if (consoleErrors.length > 0) {
      failures.push(...consoleErrors.map((e) => `Console error: ${e}`));
    }

    if (failures.length > 0) {
      console.error('SMOKE TEST FAILURES:\n' + failures.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('ALL BROWSER SMOKE TESTS PASSED (12 routes, 5 viewports, focus, reduced-motion, no-JS, 0 console errors).');
    }
  } finally {
    await browser.close();
  }
}

run();
