const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    for (const width of [320, 390, 768, 1024, 1360]) {
      const page = await browser.newPage({viewport: {width, height: 880}});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(pathToFileURL('index.html').href);
      const metrics = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        images: [...document.images].every(i => i.naturalWidth > 0),
        anchors: [...document.links].filter(a => a.hash && !document.querySelector(a.hash)).length,
        titleHeight: document.querySelector('h1').offsetHeight,
        css: getComputedStyle(document.querySelector('.grid')).display,
      }));
      console.log(width, metrics);
      assert.equal(metrics.width, width);
      assert.equal(metrics.images, true);
      assert.equal(metrics.anchors, 0);
      assert.equal(metrics.css, 'grid');
      for (const [kind, count] of [['client',1], ['lab',3], ['all',4]]) {
        await page.click('[data-kind=' + kind + ']', {timeout: 3000});
        assert.equal(await page.locator('article:visible').count(), count);
      }
      await page.locator('summary').first().click();
      assert.equal(await page.locator('details[open]').count(), 1);
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); }
})();
