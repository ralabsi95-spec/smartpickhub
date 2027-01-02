import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {TABLET_COMPATIBILITY_SLUG,tabletCompatibilityRows} from '../src/data/tablet-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===TABLET_COMPATIBILITY_SLUG);
const expected=tabletCompatibilityRows(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 for(const javaScriptEnabled of [true,false]){
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,javaScriptEnabled});
 try{
 const page=await ctx.newPage();await page.goto(base+'/guides/'+TABLET_COMPATIBILITY_SLUG+'/');
 const section=page.locator('#tablet-compatibility'),rows=section.locator('tbody tr:visible');
 assert.equal(await rows.count(),8);
 for(const [i,e] of expected.entries()){
   const row=rows.nth(i);
   assert.equal(await row.locator('th a').getAttribute('href'),'#'+e.anchor);
   assert.equal(await page.locator('#'+e.anchor).count(),1);
   for(const [j,part] of [e.keyboardRecord,e.penRecord].entries()){
    const td=row.locator('td').nth(j);
    if(part){assert.equal(await td.locator('a').getAttribute('href'),'#'+part.anchor);assert.equal(await page.locator('#'+part.anchor).count(),1);const t=await td.innerText();assert.ok(t.includes('US: '+part.US));assert.ok(t.includes('UK: '+part.UK));assert.equal(t.includes('US: '+part.US+' (shopping paused)'),!part.usShopping);assert.equal(t.includes('UK: '+part.UK+' (shopping paused)'),!part.ukShopping);}
    else assert.equal(await td.locator('a').count(),0);
   }
 }
 assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
 const jump=page.getByRole('link',{name:'Match your tablet to a listed keyboard and pen',exact:true});
 assert.equal(await jump.getAttribute('href'),'#tablet-compatibility');
 await jump.focus();assert.ok(await jump.evaluate(el=>document.activeElement===el));
 // Same-document fragment navigation may complete after keyboard.press returns.
 // Wait for the exact destination; failure still times out the quality gate.
 await Promise.all([page.waitForURL(url=>url.hash==='#tablet-compatibility'),page.keyboard.press('Enter')]);
 assert.equal(new URL(page.url()).hash,'#tablet-compatibility');
 assert.ok(await section.isVisible());
 await section.locator('.compatibility-table').focus();assert.ok(await section.locator('.compatibility-table').evaluate(el=>document.activeElement===el&&el.clientWidth<=window.innerWidth));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
 if(javaScriptEnabled){const axe=await new AxeBuilder({page}).include('#tablet-compatibility').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);}
 await page.goto(base+'/guides/document-scanners-us-uk/');assert.equal(await page.locator('#tablet-compatibility').count(),0);
 }finally{await ctx.close();}
 }
 console.log('Tablet compatibility exact regional IDs, anchors, keyboard, mobile, axe and no-JS passed.');
}finally{await browser.close();}
