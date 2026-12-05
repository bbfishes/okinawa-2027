'use strict';
const { chromium } = require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const base=process.env.BASE_URL||'http://127.0.0.1:8765/';
const out=process.env.ARTIFACT_DIR||process.env.TMPDIR;
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'#places');await page.waitForSelector('.place-card');
 await page.click('[data-filter="影片推薦"]');assert.equal(await page.locator('.place-card').count(),8);
 const rows=await page.evaluate(()=>Object.entries(places).filter(([id,p])=>p.videoRecommended).map(([id,p])=>({id,name:p.name,jp:p.jp,address:p.address,url:p.url,map:mapURL(id)})));
 assert.equal(new Set(rows.map(x=>x.id)).size,8);assert.equal(rows.filter(x=>x.id==='beef').length,1);
 for(const row of rows){assert.ok(row.jp&&row.address&&row.url);assert.ok(new URL(row.map).searchParams.get('query').includes(row.address));}
 assert.equal(await page.locator('.place-card a[href*="DZRMLxmCMEh"]').count(),8);
 assert.ok((await page.locator('#view').innerText()).includes('影片未指明唯一分店'));
 const cards=await page.locator('.place-card').allTextContents();assert.ok(cards.some(t=>t.includes('オーシャンブルー')&&t.includes('門票')));
 assert.ok(cards.some(t=>t.includes('道頓堀')&&t.includes('2')));
 assert.ok(cards.some(t=>t.includes('市場')&&t.includes('攤')));
 for(const row of rows){await page.fill('#search',row.jp);assert.equal(await page.locator('.place-card').count(),1);}
 await page.fill('#search','');
 await page.locator('#content').screenshot({path:out+'/okinawa-restaurants-desktop.png'});
 for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:900});await page.click('[data-filter="影片推薦"]');
  assert.equal(await page.locator('.place-card').count(),8);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${width}`);
 }
 await page.setViewportSize({width:390,height:844});await page.locator('#content').screenshot({path:out+'/okinawa-restaurants-mobile.png'});
 assert.deepEqual(errors,[]);console.log(JSON.stringify({result:'PASS',base,videoRecommendations:rows,viewports:[320,390,1440],errors},null,2));
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
