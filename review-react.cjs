const { chromium } = require('C:/Solomon/Projects/Clients/Dema/node_modules/playwright');

(async () => {
  const browser = await chromium.connectOverCDP('http://127.0.0.1:9222', { noDefaults: true });
  const page = await browser.contexts()[0].newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('http://127.0.0.1:5175/', { waitUntil: 'networkidle' });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 700) {
          scrollTo({ top: y, behavior: 'instant' });
          await new Promise(resolve => setTimeout(resolve, 70));
        }
        scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForTimeout(350);
      const result = await page.evaluate(() => ({
        viewport: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        brokenImages: [...document.images].filter(image => !image.complete || !image.naturalWidth).map(image => image.src),
        scrollTimeline: CSS.supports('animation-timeline: view()'),
      }));
      await page.screenshot({ path: `react-home-${width}.jpg`, type: 'jpeg', quality: 76, fullPage: true });
      console.log(JSON.stringify(result));
    }
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto('http://127.0.0.1:5175/contact.html?service=dementia-care', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'react-contact-390.jpg', type: 'jpeg', quality: 76, fullPage: true });
    console.log(JSON.stringify({ contact: true, service: await page.locator('select[name=service]').inputValue(), scrollWidth: await page.evaluate(() => document.documentElement.scrollWidth) }));
    await page.locator('input[name=name]').fill('Demo Visitor');
    await page.locator('input[name=email]').fill('demo@example.com');
    await page.locator('textarea[name=message]').fill('I would like to discuss care options.');
    await page.locator('button[type=submit]').click({ force: true });
    console.log(JSON.stringify({ draftVisible: await page.locator('#draft-ready').isVisible(), mailto: (await page.locator('#draft-ready a').getAttribute('href')).startsWith('mailto:') }));
    await page.locator('.menu-toggle').click();
    const menuOpened = await page.locator('.mobile-nav').isVisible();
    await page.keyboard.press('Escape');
    const menuClosed = !(await page.locator('.mobile-nav').isVisible());
    await page.locator('.quick-toggle').click();
    const quickOpened = await page.locator('.quick-options').isVisible();
    await page.keyboard.press('Escape');
    const quickClosed = !(await page.locator('.quick-options').isVisible());
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('http://127.0.0.1:5175/', { waitUntil: 'domcontentloaded' });
    const reducedClip = await page.locator('.reveal-image').evaluate(el => getComputedStyle(el).clipPath);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('http://127.0.0.1:5175/', { waitUntil: 'domcontentloaded' });
    const revealTop = await page.locator('.reveal-stage').evaluate(el => el.getBoundingClientRect().top + scrollY);
    await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), revealTop - 800);
    await page.waitForTimeout(120);
    const clipBefore = await page.locator('.reveal-image').evaluate(el => getComputedStyle(el).clipPath);
    const beforeY = await page.evaluate(() => scrollY);
    await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), revealTop + 120);
    await page.waitForTimeout(120);
    const clipAfter = await page.locator('.reveal-image').evaluate(el => getComputedStyle(el).clipPath);
    const revealAnimation = await page.locator('.reveal-image').evaluate(el => ({ timeline: getComputedStyle(el).animationTimeline, rangeStart: getComputedStyle(el).animationRangeStart, rangeEnd: getComputedStyle(el).animationRangeEnd, currentTime: String(el.getAnimations()[0]?.currentTime), playState: el.getAnimations()[0]?.playState }));
    const afterY = await page.evaluate(() => scrollY);
    console.log(JSON.stringify({ menuOpened, menuClosed, quickOpened, quickClosed, reducedClip, clipBefore, clipAfter, beforeY, afterY, revealTop, revealAnimation, errors }));
  } finally { await page.close(); await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
