import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const base=process.argv[2]||'http://localhost:4321';
async function go(w,h,mobile,path,out,loader){
  const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:mobile,hasTouch:mobile});const p=await ctx.newPage();
  await p.goto(base+path,{waitUntil:'networkidle'});
  await p.evaluate(()=>document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in')));
  if(loader) await p.evaluate(()=>document.getElementById('loader').classList.add('show'));
  await p.waitForTimeout(500);await p.screenshot({path:out});
  console.log(out,'loaderHidden',await p.evaluate(()=>!document.getElementById('loader').classList.contains('boot')));
  await ctx.close();}
await go(1280,720,false,'/','shots/p1.png');
await go(390,780,true,'/','shots/p2.png');
await go(390,780,true,'/','shots/p3.png',true);
await go(390,780,true,'/services/cleaning/','shots/p4.png');
// nav test: click link, loader appears when slow
const ctx=await b.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true});const p=await ctx.newPage();
await p.goto(base+'/',{waitUntil:'load'});await p.waitForTimeout(300);
await p.route(/\/about\/?$/,async r=>{await new Promise(s=>setTimeout(s,3000));r.continue()});
p.evaluate(()=>{document.querySelector('a[href="/about/"]').click()}).catch(()=>{});
await p.waitForTimeout(500);
console.log('url now',p.url());console.log('loader shown during slow nav:',await p.evaluate(()=>document.getElementById('loader').classList.contains('show')).catch(e=>'ctx destroyed'));
await p.screenshot({path:'shots/p5.png'});
await p.waitForURL('**/about/');await p.waitForTimeout(500);
console.log('after nav loader hidden:',await p.evaluate(()=>!document.getElementById('loader').classList.contains('show')&&!document.getElementById('loader').classList.contains('boot')));
await b.close();
