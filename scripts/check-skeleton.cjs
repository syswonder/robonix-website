// With playwright-core and WebKit installed: node scripts/check-skeleton.cjs https://robonix.cn
// Add --mainland when testing a local mainland build.
const { webkit } = require('playwright-core');
const assert = require('node:assert/strict');
const base = new URL(process.argv[2]);
const mainland = base.hostname === 'robonix.cn' || process.argv.includes('--mainland');

(async () => {
  const browser = await webkit.launch();
  try {
    for (const path of ['/', '/incentive/', '/news/', '/papers/', '/news/whitepaper-v0-1/']) {
      const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,colorScheme:'dark'});
      let resume;
      const gate = new Promise(resolve => { resume = resolve; });
      await page.route('**/common.js*', async route => {
        await gate;
        await route.continue();
      });
      await page.goto(new URL(path,base).href, {waitUntil:'commit'});
      try {
        await page.waitForSelector('.sk i');
        assert.equal(await page.locator('.filing:visible').count(), 0);
        assert.equal(await page.locator('.sk').evaluate(el => el.scrollWidth), 390);
        await page.emulateMedia({reducedMotion:'reduce'});
        assert.equal(await page.locator('.sk .wrap').evaluate(el => getComputedStyle(el).animationName), 'none');
      } finally {
        resume();
      }
      await page.waitForLoadState('domcontentloaded');
      assert.equal(await page.locator('.sk').count(), 0);
      assert.equal(await page.locator('header.nav:visible').count(), 1);
      assert.equal(await page.locator('footer .filing a:visible').count(), mainland ? 2 : 0);
      assert.equal(await page.locator('.filing').count(), mainland ? 1 : 0);
      await page.close();
      console.log(path, 'OK');
    }
  } finally {
    await browser.close();
  }
})();
