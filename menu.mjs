import { chromium } from 'playwright-core';
const [,, base, out, w, scroll] = process.argv;
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: +w, height: 760 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.goto(base + '/', { waitUntil: 'networkidle' });
if (+scroll) { await p.evaluate(y => window.scrollTo(0, y), +scroll); await p.waitForTimeout(300); }
await p.tap('[data-burger]'); await p.waitForTimeout(300);
await p.screenshot({ path: out + '-open.png' });
await p.tap('[data-sub-toggle]'); await p.waitForTimeout(300);
await p.screenshot({ path: out + '-sub.png' });
console.log(await p.evaluate(() => JSON.stringify({ navTop: document.querySelector('[data-nav]').getBoundingClientRect().top, bodyScroll: document.documentElement.scrollWidth })));
await b.close();
