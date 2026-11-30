import { chromium } from 'playwright-core';
const url=process.argv[2]||'http://localhost:4321/';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 800 }, isMobile: true, deviceScaleFactor:2 });
const p = await ctx.newPage(); const c = await ctx.newCDPSession(p);
await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions',{offline:false,latency:400,downloadThroughput:50*1024,uploadThroughput:50*1024});
const rs=[];c.on('Network.loadingFinished',e=>rs.push([e.requestId,e.encodedDataLength]));const names={};c.on('Network.responseReceived',e=>names[e.requestId]=e.response.url.split('/').slice(3).join('/').slice(0,60));
const t=Date.now();let lcp=0;
await p.goto(url,{waitUntil:'load'});const load=Date.now()-t;
await p.waitForTimeout(500);
const fcp=await p.evaluate(()=>performance.getEntriesByName('first-contentful-paint')[0]?.startTime|0);
let tot=0;for(const [id,n] of rs){tot+=n;console.log(n,names[id])}
console.log('requests',rs.length,'KB',(tot/1024)|0,'load ms',load,'FCP',fcp);
await b.close();
