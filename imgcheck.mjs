import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 800 }, isMobile: true });
await p.goto('https://home-services-demo-tan.vercel.app/services/air-conditioning/', { waitUntil: 'networkidle' });
for (let y = 0; y < 9000; y += 300) { await p.evaluate(v => window.scrollTo(0, v), y); await p.waitForTimeout(250); }
await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(() => [...document.images].map(i => [i.currentSrc.split('/').pop(), i.complete && i.naturalWidth > 0]).filter(x => !x[1]))));
console.log('total', await p.evaluate(() => document.images.length));
await b.close();
