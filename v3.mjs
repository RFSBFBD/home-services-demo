import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const base=process.argv[2]||'http://localhost:4321';
async function go(w,h,m,path,out,full){const c=await b.newContext({viewport:{width:w,height:h},isMobile:m,hasTouch:m});const p=await c.newPage();await p.goto(base+path,{waitUntil:'networkidle'});await p.waitForTimeout(2000);await p.evaluate(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')));await p.waitForTimeout(400);await p.screenshot({path:out,fullPage:full});await c.close()}
await go(1280,760,false,'/','shots/v1.png');
await go(1280,760,false,'/services/air-conditioning/','shots/v2.png');
await go(390,780,true,'/','shots/v3.png');
await go(390,780,true,'/contact/','shots/v4.png');
await go(1280,900,false,'/','shots/v5.png',true);
await b.close();
