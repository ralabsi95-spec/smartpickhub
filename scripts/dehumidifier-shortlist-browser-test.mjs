import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {DEHUMIDIFIER_SHORTLIST_SLUG,dehumidifierShortlistGroups} from '../src/data/dehumidifier-shortlist.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===DEHUMIDIFIER_SHORTLIST_SLUG), expected=dehumidifierShortlistGroups(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 for(const javaScriptEnabled of [true,false]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
  try{
   const page=await ctx.newPage();await page.goto(base+'/guides/'+DEHUMIDIFIER_SHORTLIST_SLUG+'/');
   const section=page.locator('#dehumidifier-shortlist');
   assert.equal(await section.locator('tbody tr:visible').count(),20);
   assert.equal(await section.locator('.shortlist-nav a').count(),2);
   assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
   assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
   for(const [i,group] of expected.entries()){
    const groupEl=section.locator('#dehumidifier-shortlist-'+group.id),rows=groupEl.locator('tbody tr');
    assert.equal(await section.locator('.shortlist-nav a').nth(i).getAttribute('href'),'#dehumidifier-shortlist-'+group.id);
    assert.ok((await groupEl.locator('caption').innerText()).includes(group.label));
    assert.equal(await rows.count(),group.items.length);
    for(const [j,r] of group.items.entries()){
     const row=rows.nth(j);assert.equal(await row.locator('th a').getAttribute('href'),'#'+r.anchor);
     assert.equal(await page.locator('#'+r.anchor).count(),1);
     assert.ok((await page.locator('#'+r.anchor).innerText()).includes(r.name));
     assert.equal((await row.locator('td').first().innerText()).trim(),r.technology);
     assert.equal((await row.locator('td').nth(1).innerText()).trim(),r.rate);
     assert.equal(await row.locator('.shopping-paused').count(),r.shopping?0:1);
    }
   }
   const content=await section.innerText();assert.ok(content.includes('same temperature and relative humidity'));assert.ok(content.includes('not evidence of inferior performance or incompatibility'));
   const requests=[];page.on('request',r=>requests.push({method:r.method(),type:r.resourceType(),url:r.url(),body:r.postData()}));
   await page.getByRole('link',{name:'Shortlist dehumidifiers by matched extraction conditions',exact:true}).focus();
   await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#dehumidifier-shortlist');
   await section.locator('.shortlist-nav a').last().focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#dehumidifier-shortlist-30-80');
   const scroll=section.locator('#dehumidifier-shortlist-30-80 .shortlist-table');await scroll.focus();assert.ok(await scroll.evaluate(el=>document.activeElement===el&&el.clientWidth<=innerWidth));
   const card=section.locator('#dehumidifier-shortlist-30-80 tbody a').first();await card.focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#'+expected[1].items[0].anchor);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
   assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null));
   if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#dehumidifier-shortlist').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
   await page.goto(base+'/guides/dehumidifiers-us/');assert.equal(await page.locator('#dehumidifier-shortlist').count(),0);
  }finally{await ctx.close();}
 }
 console.log('Dehumidifier shortlist: 20 condition-specific rows, 19 anchors, both early CTAs, keyboard, mobile, no-JS, scoped axe and US route exclusion passed.');
}finally{await browser.close();}
