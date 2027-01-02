import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {ESPRESSO_COMPATIBILITY_SLUG,espressoCompatibilityRows} from '../src/data/espresso-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321',route='/guides/'+ESPRESSO_COMPATIBILITY_SLUG+'/';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===ESPRESSO_COMPATIBILITY_SLUG);
const expected=espressoCompatibilityRows(g,productAnchorIds(g.products),guides);
const browser=await chromium.launch({headless:true});
try{
 for(const javaScriptEnabled of [true,false]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
  try{
   const page=await ctx.newPage();await page.goto(base+route);
   const section=page.locator('#espresso-compatibility'),rows=section.locator('tbody tr:visible');
   assert.equal(await rows.count(),11);
   const refs=new Map();
   for(const [i,e] of expected.entries()){
    const row=rows.nth(i);assert.equal(await row.locator('th a').getAttribute('href'),'#'+e.anchor);
    assert.equal(await page.locator('#'+e.anchor).count(),1);
    for(const [j,parts] of [e.USParts,e.UKParts].entries()){
     const td=row.locator('td').nth(j),ls=td.locator('a');
     assert.equal(await ls.count(),parts.length);
     for(const [k,part] of parts.entries()){
      assert.equal(await ls.nth(k).getAttribute('href'),part.href);
      assert.equal(await ls.nth(k).textContent(),part.code);
      refs.set(part.href,part.code);
     }
    }
   }
   assert.equal(refs.size,8);assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
   const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
   await page.getByRole('link',{name:'Find the documented one-cup basket for your espresso machine',exact:true}).focus();
   await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#espresso-compatibility');
   await section.locator('.compatibility-table').focus();
   assert.ok(await section.locator('.compatibility-table').evaluate(el=>document.activeElement===el&&el.clientWidth<=window.innerWidth));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
   assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null));
   if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#espresso-compatibility').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
   // Two regional target pages; inspect every linked card's exact live anchor,
   // without following any Amazon link. Reuse each independently loaded page.
   for(const market of ['us','uk']){
    const regional=[...refs].filter(([href])=>href.includes(market==='us'?'/espresso-portafilters-and-prep-tools-us/':'/espresso-portafilters-and-prep-tools-uk-buying-guide/'));
    const [first]=regional[0];await page.goto(base+first);
    assert.equal(await page.locator('#espresso-compatibility').count(),0);
    for(const [href,code] of regional){const anchor=href.split('#')[1];const card=page.locator('#'+anchor);assert.equal(await card.count(),1);assert.ok((await card.innerText()).includes(code));}
   }
  }finally{await ctx.close();}
 }
 console.log('Espresso one-cup basket compatibility: all model and regional anchors, both early CTAs, mobile, no-JS, keyboard and scoped axe passed.');
}finally{await browser.close();}
