import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {SHAVER_COMPATIBILITY_SLUGS,shaverCompatibilityRows} from '../src/data/shaver-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const browser=await chromium.launch({headless:true});
async function keyboardFollowHash(page,hash){
 const before=new URL(page.url());
 // A fragment navigation may be reported just after the keyboard event has completed.
 // Arm the navigation wait before pressing Enter; require the exact same-document URL.
 assert.notEqual(before.hash,hash);
 await Promise.all([
  page.waitForURL(url=>url.origin===before.origin&&url.pathname===before.pathname&&url.search===before.search&&url.hash===hash,{waitUntil:'commit',timeout:10000}),
  page.keyboard.press('Enter')
 ]);
 assert.equal(new URL(page.url()).hash,hash);
}
try{
 for(const javaScriptEnabled of [true,false]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
  try{
   const page=await ctx.newPage();
   for(const slug of SHAVER_COMPATIBILITY_SLUGS){
    const g=guides.find(g=>g.slug===slug),expected=shaverCompatibilityRows(g,productAnchorIds(g.products));
    await page.goto(base+'/guides/'+slug+'/');
    const section=page.locator('#shaver-compatibility'),rows=section.locator('tbody tr:visible');
    assert.equal(await rows.count(),expected.length);
    assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
    assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
    for(const [i,e] of expected.entries()){
     const row=rows.nth(i),host=row.locator('th a');
     assert.equal(await host.getAttribute('href'),'#'+e.anchor);
     const card=page.locator('#'+e.anchor);assert.equal(await card.count(),1);assert.ok((await card.innerText()).includes(e.model));
     const links=row.locator('td a');assert.equal(await links.count(),e.parts.length);
     if(!e.parts.length)assert.ok((await row.locator('td').innerText()).includes('No selected part confirmed here.'));
     for(const [j,p] of e.parts.entries()){
      const a=links.nth(j);assert.equal(await a.getAttribute('href'),'#'+p.anchor);
      assert.equal(await a.textContent(),p.code);
      const card=page.locator('#'+p.anchor);assert.equal(await card.count(),1);assert.ok((await card.innerText()).includes(p.code));
     }
    }
    assert.ok((await section.innerText()).includes('not that a compatible part does not exist'));
    const requests=[];const listener=r=>requests.push({method:r.method(),type:r.resourceType(),body:r.postData()});page.on('request',listener);
    await page.getByRole('link',{name:'Match your shaver to exact listed replacement parts',exact:true}).focus();
    await keyboardFollowHash(page,'#shaver-compatibility');
    await section.locator('.compatibility-table').focus();
    assert.ok(await section.locator('.compatibility-table').evaluate(el=>document.activeElement===el&&el.clientWidth<=innerWidth));
    await rows.first().locator('td a').first().focus();
    await keyboardFollowHash(page,'#'+expected[0].parts[0].anchor);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
    assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null));page.off('request',listener);
    if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#shaver-compatibility').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
   }
   await page.goto(base+'/guides/');assert.equal(await page.locator('#shaver-compatibility').count(),0);
  }finally{await ctx.close();}
 }
 console.log('Shaver compatibility: exact regional anchors, both early CTAs, keyboard, mobile, no-JS and scoped axe passed.');
}finally{await browser.close();}
