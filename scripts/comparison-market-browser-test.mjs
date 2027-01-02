import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {eligibleMarketplaceIdentifier} from '../src/data/marketplace-eligibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const slugs=['air-fryers-us-uk','home-air-purifiers-us-uk','home-printers-us-uk'];
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await ctx.newPage();
  for(const slug of slugs){
   const guide=guides.find(g=>g.slug===slug), ids=productAnchorIds(guide.products);
   await page.goto(base+'/guides/'+slug+'/');
   const section=page.locator('#quick-comparison');
   const select=section.locator('#comparison-market');
   await select.waitFor({state:'visible'});
   const links=()=>section.locator('tbody tr:visible th a').evaluateAll(els=>els.map(el=>el.getAttribute('href')));
   const cardIds=()=>page.locator('#product-reviews .product-detail').evaluateAll(els=>els.map(el=>el.id));
   const expected=market=>ids.filter((id,i)=>market==='all'||eligibleMarketplaceIdentifier(guide.products[i],market)).map(id=>'#'+id);
   const all=await links();assert.deepEqual(all,expected('all'));
   assert.deepEqual(await cardIds(),ids);
   const originalUrl=page.url();
   const origEarly=await page.locator('[data-market-shopping]').evaluateAll(els=>els.map(el=>el.getAttribute('href')));
   const traffic=[];const observe=r=>traffic.push(r);page.on('request',observe);
   for(const market of ['us','uk','all']){
    await select.selectOption(market);
    assert.deepEqual(await links(),expected(market));
    assert.equal(await section.locator('[role="status"]').textContent(),expected(market).length+' of '+ids.length+' documented records shown.');
    assert.deepEqual(await cardIds(),ids);
    assert.equal(await page.locator('#product-reviews .product-detail[hidden]').count(),0);
    assert.equal(page.url(),originalUrl);
    assert.deepEqual(await page.locator('[data-market-shopping]').evaluateAll(els=>els.map(el=>el.getAttribute('href'))),origEarly);
   }
   // If a row becomes hidden while its link has focus, return focus to select.
   const hiddenId=ids.find((id,i)=>!eligibleMarketplaceIdentifier(guide.products[i],'uk'));
   assert.ok(hiddenId);
   const rowLink=section.locator('tbody th a[href="#'+hiddenId+'"]');
   await rowLink.focus();
   await select.evaluate(el=>{el.value='uk';el.dispatchEvent(new Event('change',{bubbles:true}));});
   assert.ok(await select.evaluate(el=>document.activeElement===el));
   await select.selectOption('all');assert.deepEqual(await links(),all);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
   assert.ok(!traffic.some(r=>r.method()!=='GET'||['xhr','fetch'].includes(r.resourceType())||r.postData()!==null));
   page.off('request',observe);
   await select.selectOption('uk');await select.focus();await page.keyboard.press('Tab');
   assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('href')),expected('uk')[0]);
   assert.deepEqual(await links(),expected('uk'));
   const axe=await new AxeBuilder({page}).include('#quick-comparison').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
   assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
  }
  await page.goto(base+'/guides/home-nas-storage-us-uk/');
  assert.equal(await page.locator('#comparison-market').count(),0);
 }finally{await ctx.close();}
 const ctxNoJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 try{
  for(const slug of slugs){
   const guide=guides.find(g=>g.slug===slug),page=await ctxNoJs.newPage();
   await page.goto(base+'/guides/'+slug+'/');
   assert.equal(await page.locator('#comparison-market').isVisible(),false);
   assert.equal(await page.locator('#quick-comparison tbody tr:visible').count(),guide.products.length);
   assert.equal(await page.locator('#product-reviews .product-detail').count(),guide.products.length);
   await page.close();
  }
 }finally{await ctxNoJs.close();}
 console.log('Market comparison pilot: exact eligible regional rows, unchanged product anchors and early CTAs, focus, reset, no network, narrow screen, scoped axe and no-JS fallback passed.');
}finally{await browser.close();}
