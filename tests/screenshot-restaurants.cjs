'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.BASE_URL||'http://127.0.0.1:8765/';
const out=process.env.ARTIFACT_DIR||process.env.TMPDIR;
(async()=>{
 const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'#places');await page.waitForSelector('.place-card');await page.click('[data-filter="截圖推薦"]');
 assert.equal(await page.locator('.place-card').count(),5);
 const rows=await page.evaluate(()=>Object.entries(places).filter(([id,p])=>p.screenshotRecommended).map(([id,p])=>({id,name:p.name,jp:p.jp,original:p.screenshotName,address:p.address,url:p.url,video:p.videoRecommended||false,map:mapURL(id)})));
 assert.equal(new Set(rows.map(r=>r.id)).size,5);assert.equal(new Set(rows.map(r=>r.address)).size,5);
 for(const row of rows){assert.ok(row.jp&&row.address&&row.url);assert.equal(row.video,false);assert.ok(new URL(row.map).searchParams.get('query').includes(row.address));await page.fill('#search',row.original);assert.equal(await page.locator('.place-card').count(),1);}
 await page.fill('#search','');assert.equal(await page.locator('.place-card a').filter({hasText:'影片來源'}).count(),0);
 assert.ok((await page.locator('.place-card').filter({hasText:'なかむら屋・那霸店'}).innerText()).includes('未標分店'));
 assert.ok(rows.find(r=>r.id==='ramenParadise').jp.includes('丸幸'));
 const egg=await page.locator('.place-card').filter({hasText:'Egg me time.'}).innerText();assert.ok(egg.includes('最後點餐'));
 await page.locator('#content').screenshot({path:out+'/screenshot-restaurants-desktop.png'});
 for(const width of [320,390,1440]){await page.setViewportSize({width,height:900});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow ${width}`);assert.equal(await page.locator('.place-card').count(),5);}
 await page.setViewportSize({width:390,height:844});await page.locator('#content').screenshot({path:out+'/screenshot-restaurants-mobile.png'});
 await page.click('[data-filter="影片推薦"]');assert.equal(await page.locator('.place-card').count(),12);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({result:'PASS',base,screenshotCount:rows.length,rows,errors},null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
