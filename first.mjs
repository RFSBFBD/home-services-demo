import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const [w, path, name] of [[320,'/','a'],[360,'/services/air-conditioning/','b'],[430,'/contact/','c'],[375,'/gallery/','d']]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true });
  const p = await ctx.newPage(); await p.goto((process.argv[2]||'http://localhost:4321') + path, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('.reveal').forEach(e => e.classList.add('in')));
  await p.waitForTimeout(500); await p.screenshot({ path: `shots/f-${name}.png` }); await ctx.close();
}
await b.close();
