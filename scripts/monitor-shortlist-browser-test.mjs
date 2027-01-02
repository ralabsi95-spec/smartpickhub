import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {MONITOR_SHORTLIST_SLUG,monitorShortlistGroups} from '../src/data/monitor-shortlist.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===MONITOR_SHORTLIST_SLUG), expected=monitorShortlistGroups(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 for(const javaScriptEnabled of [true,false]){
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
  try{
   const page=await ctx.newPage();await page.goto(base+'/guides/'+MONITOR_SHORTLIST_SLUG+'/');
   const section=page.locator('#monitor-shortlist');
   assert.equal(await section.locator('tbody tr:visible').count(),21);
   assert.equal(await section.locator('.shortlist-nav a').count(),2);
   for(const market of ['us','uk']){
    const cta=page.locator('[data-market-shopping="'+market+'"]');assert.equal(await cta.count(),1);
    assert.ok(await cta.evaluate((el,id)=>!!(el.compareDocumentPosition(document.getElementById(id))&Node.DOCUMENT_POSITION_FOLLOWING),'monitor-shortlist'));
   }
   for(const [i,group] of expected.entries()){
    const groupEl=section.locator('#monitor-shortlist-'+group.id),rows=groupEl.locator('tbody tr');
    assert.equal(await section.locator('.shortlist-nav a').nth(i).getAttribute('href'),'#monitor-shortlist-'+group.id);
    assert.ok((await groupEl.locator('caption').innerText()).includes(group.label));
    assert.equal(await rows.count(),group.items.length);
    for(const [j,r] of group.items.entries()){
     const row=rows.nth(j);assert.equal(await row.locator('th a').getAttribute('href'),'#'+r.anchor);
     assert.equal((await row.locator('th a').innerText()).trim(),r.label);
     assert.equal(await page.locator('#'+r.anchor).count(),1);
     assert.ok((await page.locator('#'+r.anchor).innerText()).includes(r.name));
     assert.equal((await row.locator('td').first().innerText()).trim(),r.refresh+' Hz');
     assert.equal((await row.locator('td').nth(1).innerText()).replace(/\s+/g,' ').trim(),r.hostPort+' '+r.hostPower+' W'+(r.hostPower===140?' (EPR)':''));
     assert.equal((await row.locator('td').nth(2).innerText()).trim(),r.market);
    }
   }
   const content=await section.innerText();assert.ok(content.includes('not current stock'));assert.ok(content.includes('maximum refresh does not promise'));assert.ok(content.includes('140 W needs compatible'));
   const requests=[];page.on('request',r=>requests.push({method:r.method(),type:r.resourceType(),body:r.postData()}));
   await page.getByRole('link',{name:'Shortlist 4K monitors by size, refresh and laptop power',exact:true}).focus();
   await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#monitor-shortlist');
   await section.locator('.shortlist-nav a').last().focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#monitor-shortlist-315');
   const scroll=section.locator('#monitor-shortlist-315 .shortlist-table');await scroll.focus();assert.ok(await scroll.evaluate(el=>document.activeElement===el&&el.clientWidth<=innerWidth));
   const card=section.locator('#monitor-shortlist-315 tbody a').first();await card.focus();await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#'+expected[1].items[0].anchor);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
   assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null));
   if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#monitor-shortlist').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
   await page.goto(base+'/guides/tablets-for-work-study-us-uk/');assert.equal(await page.locator('#monitor-shortlist').count(),0);
  }finally{await ctx.close();}
 }
 console.log('4K monitor shortlist: 21 exact cards, both early CTAs, keyboard, mobile, no-JS, scoped axe and route exclusion passed.');
}finally{await browser.close();}
