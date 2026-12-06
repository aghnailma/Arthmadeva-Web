import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BASE_URL = (process.env.TEST_URL ?? 'http://localhost:4321').replace(/\/$/, '');
const BASE_PATH = (process.env.TEST_BASE ?? '/').replace(/\/?$/, '/');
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

const VIEWPORTS = [320, 390, 768, 1024, 1440];

let assertions = 0;
const failures = [];

function check(cond, msg) {
  assertions += 1;
  if (!cond) failures.push(msg);
}

function fullUrl(route) {
  const clean = route === '/' ? '' : route.slice(1);
  return `${BASE_URL}${BASE_PATH}${clean}`;
}

async function run() {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`${page.url()}: ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      consoleErrors.push(`${page.url()}: ${err.message}`);
    });

    // 1. Test all 12 routes across all 5 viewports
    for (const route of ALL_ROUTES) {
      for (const width of VIEWPORTS) {
        await page.setViewportSize({ width, height: 800 });
        const res = await page.goto(fullUrl(route), { waitUntil: 'networkidle' });
        check(res && res.status() === 200, `HTTP ${res?.status()} on ${route} (${width}px)`);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        check(!overflow, `Horizontal overflow at ${width}px on ${route}`);
      }
    }

    // 2. Active nav state, font loading, and full-page screenshots (1440px & 390px)
    for (const route of ALL_ROUTES) {
      const slug = route === '/' ? 'home' : route.replace(/^\/|\/$/g, '').replace(/\//g, '-');
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(fullUrl(route), { waitUntil: 'networkidle' });
      const fontsLoaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return document.fonts.size > 0;
      });
      check(fontsLoaded, `Fonts not loaded on ${route}`);
      await page.screenshot({ path: join(SCREENSHOT_DIR, `${slug}-desktop.png`), fullPage: true });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(fullUrl(route), { waitUntil: 'networkidle' });
      await page.screenshot({ path: join(SCREENSHOT_DIR, `${slug}-mobile.png`), fullPage: true });
    }

    // 3. Skip link & keyboard focus
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(fullUrl('/'), { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => document.activeElement?.getAttribute('href'));
    check(firstFocus === '#main', `Expected skip link #main first on Tab, got: ${firstFocus}`);

    // 4. Reduced motion
    const rmContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const rmPage = await rmContext.newPage();
    await rmPage.goto(fullUrl('/'), { waitUntil: 'networkidle' });
    const motionDuration = await rmPage.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--motion-duration').trim());
    check(motionDuration === '0ms' || motionDuration === '0s', `Expected 0ms reduced motion, got: ${motionDuration}`);
    await rmContext.close();

    // 5. No-JavaScript mobile menu <details> toggle
    const noJsContext = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto(fullUrl('/'), { waitUntil: 'domcontentloaded' });
    const toggle = noJsPage.locator('.nav-toggle');
    check(await toggle.isVisible(), 'Mobile no-JS menu toggle not visible at 390px');
    await toggle.click();
    check(await noJsPage.locator('.nav-drawer').isVisible(), 'Mobile no-JS menu drawer did not open');
    await noJsContext.close();

    check(consoleErrors.length === 0, `Console/page errors: ${consoleErrors.join(' | ')}`);

    if (failures.length > 0) {
      console.error(`BROWSER SMOKE TESTS FAILED (${failures.length}/${assertions} assertions):\n` + failures.join('\n'));
      process.exitCode = 1;
    } else {
      console.log(`BROWSER SMOKE TESTS PASSED (${assertions} assertions across ${ALL_ROUTES.length} routes x ${VIEWPORTS.length} viewports, 0 console errors).`);
    }
  } finally {
    await browser.close();
  }
}

run();
