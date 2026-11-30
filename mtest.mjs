import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://localhost:4321';
const pages = ['/', '/services/', '/services/cleaning/', '/services/insulation-pest-control/', '/services/air-conditioning/', '/services/furniture-moving-storage/', '/about/', '/gallery/', '/reviews/', '/contact/'];
const widths = [320, 360, 375, 390, 414, 430];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  for (const path of pages) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const vw = document.documentElement.clientWidth; const bad = [];
      document.querySelectorAll('body *').forEach(e => { const cs = getComputedStyle(e); if (cs.position === 'fixed' || cs.display === 'none') return; const rc = e.getBoundingClientRect(); if (rc.width && (rc.right > vw + 1 || rc.left < -1)) { let o = e.parentElement, clipped = false; while (o && o !== document.body) { const c = getComputedStyle(o); if (c.overflow !== 'visible' && o.getBoundingClientRect().right <= vw + 1) { clipped = true; break; } o = o.parentElement; } if (!clipped) bad.push(e.tagName + '.' + e.className + ' ' + Math.round(rc.left) + '..' + Math.round(rc.right)); } });
      return { sw: document.documentElement.scrollWidth, vw, bad: bad.slice(0, 5), small: [...document.querySelectorAll('a,button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 40) && getComputedStyle(e).display !== 'none' && r.top > -1; }).length };
    });
    if (r.sw > r.vw || r.bad.length) console.log(w, path, JSON.stringify(r));
  }
  await ctx.close();
}
console.log('done');
await b.close();
