import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {FREEZER_FORMAT_SLUG,freezerFormatGroups} from '../src/data/freezer-format.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===FREEZER_FORMAT_SLUG),expected=freezerFormatGroups(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 for(const javaScriptEnabled of [true,false]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
  try{
   const page=await ctx.newPage();await page.goto(base+'/guides/'+FREEZER_FORMAT_SLUG+'/');
   const section=page.locator('#freezer-format');
   assert.equal(await section.locator('tbody tr:visible').count(),28);
   assert.equal(await section.locator('.format-nav a').count(),6);
   assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
   assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
   for(const [i,group] of expected.entries()){
    const groupEl=section.locator('#freezer-format-'+group.id),rows=groupEl.locator('tbody tr');
    assert.equal(await section.locator('.format-nav a').nth(i).getAttribute('href'),'#freezer-format-'+group.id);
    assert.equal(await rows.count(),group.items.length);
    for(const [j,r] of group.items.entries()){
     const row=rows.nth(j);assert.equal(await row.locator('th a').getAttribute('href'),'#'+r.anchor);
     assert.equal(await page.locator('#'+r.anchor).count(),1);
     assert.ok((await page.locator('#'+r.anchor).innerText()).includes(r.name));
     assert.equal((await row.locator('td').first().innerText()).trim(),r.body);
     if(group.integrated){const td=await row.locator('td').nth(1).innerText();assert.ok(td.includes(r.niche??'Niche not listed here'));assert.ok(td.includes(r.hinge??'Attachment not confirmed here'));}
     assert.equal(await row.locator('.shopping-paused').count(),r.shopping?0:1);
    }
   }
   assert.ok((await section.innerText()).includes('not an indication of incompatibility'));
   const requests=[];page.on('request',r=>requests.push({method:r.method(),type:r.resourceType(),body:r.postData()}));
   await page.getByRole('link',{name:'Shortlist freezers by installation format and dimensions',exact:true}).focus();
   await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#freezer-format');
   await section.locator('.format-nav a').last().focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#freezer-format-tall');
   const scroll=section.locator('#freezer-format-tall .format-table');await scroll.focus();assert.ok(await scroll.evaluate(el=>document.activeElement===el&&el.clientWidth<=innerWidth));
   const card=section.locator('#freezer-format-tall tbody a').first();await card.focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#'+expected.at(-1).items[0].anchor);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
   assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null));
   if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#freezer-format').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
  }finally{await ctx.close();}
 }
 console.log('Freezer formats: all 28 anchors, six groups, regional shopping holds, both early CTAs, keyboard, mobile, no-JS and scoped axe passed.');
}finally{await browser.close();}
