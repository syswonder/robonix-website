// With playwright-core and its WebKit browser installed, run against a built site:
// node scripts/check-mobile-flow.cjs http://127.0.0.1:18830
const { webkit } = require('playwright-core');
const assert = require('node:assert/strict');

(async () => {
  const browser = await webkit.launch();
  try {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, locale: 'zh-CN' });
    await page.goto(process.argv[2], { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.why li p');
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 390, 430]) {
      await page.setViewportSize({ width, height: 844 });
      const result = await page.evaluate(() => {
        // A zero-height inline block sits on the first line's baseline.
        function baseline(el) {
          const marker = document.createElement('span');
          marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
          el.prepend(marker);
          const y = marker.getBoundingClientRect().top;
          marker.remove();
          return y;
        }
        const rows = [...document.querySelectorAll('.why ol > li')];
        const aligned = rows.filter(row => {
          const number = row.querySelector('.idx');
          const label = row.querySelector('.pain');
          return Math.abs(baseline(number) - baseline(label)) < 1;
        });
        const shortLines = [];
        for (const p of document.querySelectorAll('.why li p')) {
          const range = document.createRange();
          range.selectNodeContents(p);
          for (const line of Array.from(range.getClientRects()).slice(0, -1)) {
            if (line.width < p.clientWidth * 0.85) shortLines.push(p.innerText);
          }
        }
        return {
          aligned: aligned.length, shortLines,
          width: document.documentElement.scrollWidth,
          narrowHeadings:
            [...document.querySelectorAll('.why h3')].filter(h => h.clientWidth < h.closest('li').clientWidth).length
        };
      });
      assert.deepEqual(result, { aligned: 4, shortLines: [], width, narrowHeadings: 0 });
    }
  } finally {
    await browser.close();
  }
})();
