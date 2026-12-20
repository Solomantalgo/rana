const { chromium } = require('C:/Solomon/Projects/Clients/Dema/node_modules/playwright');

(async () => {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222', { noDefaults: true });
  const context = browser.contexts()[0];
  const existing = context.pages().map(p => ({ url: p.url() }));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('requestfailed', r => errors.push(`${r.url()} ${r.failure()?.errorText}`));
  try {
    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto('https://ranahomehealthcare.net/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: 'site-desktop.png', fullPage: true });
    const desktop = await page.evaluate(() => ({
      title: document.title,
      headings: [...document.querySelectorAll('h1,h2,h3')].map(x => x.textContent.trim()).filter(Boolean),
      nav: [...document.querySelectorAll('header a,nav a')].map(x => ({ text: x.textContent.trim(), href: x.href })).filter(x => x.text).slice(0, 30),
      images: [...document.images].map(x => ({ alt: x.alt, src: x.currentSrc, loaded: x.complete && x.naturalWidth > 0 })).slice(0, 30),
      scrollWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth
    }));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'site-mobile.png', fullPage: true });
    const mobile = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, viewportWidth: window.innerWidth, links: [...document.querySelectorAll('a')].filter(x => x.offsetWidth && x.offsetHeight).slice(0, 20).map(x => x.textContent.trim()).filter(Boolean) }));
    console.log(JSON.stringify({ existing, status: response?.status(), desktop, mobile, errors }, null, 2));
  } finally {
    await page.close();
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
