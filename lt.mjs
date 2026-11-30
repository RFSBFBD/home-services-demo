import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await (await b.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true})).newPage();
await p.goto('http://localhost:4321/',{waitUntil:'load'});await p.waitForTimeout(2200);
await p.evaluate(()=>{document.addEventListener('click',e=>e.preventDefault());document.querySelector('a[href="/about/"]').click()});
console.log('at 50ms shown?',await p.evaluate(()=>document.getElementById('loader').classList.contains('show')));
await p.waitForTimeout(400);
console.log('at 450ms shown?',await p.evaluate(()=>document.getElementById('loader').classList.contains('show')));
await p.screenshot({path:'shots/p5.png'});await b.close();
