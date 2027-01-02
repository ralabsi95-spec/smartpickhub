import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ownerPartRows, AIR_FRYER_PARTS_SLUG } from '../src/data/air-fryer-owner-parts.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base=process.env.BASE_URL || 'http://127.0.0.1:4321';
const route='/guides/air-fryers-us-uk/';
const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8')).guides.find(g=>g.slug===AIR_FRYER_PARTS_SLUG);
const expected=ownerPartRows(guide,productAnchorIds(guide.products));
const browser=await chromium.launch({headless:true});
try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const page=await context.newPage();
    await page.goto(base+route,{waitUntil:'networkidle'});
    const section=page.locator('#air-fryer-owner-parts');
    const market=section.locator('select[name="market"]');
    const model=section.locator('select[name="model"]');
    const reset=section.getByRole('button',{name:'Reset filters'});
    const status=section.getByRole('status');const rows=section.locator('tbody tr:visible');
    await market.waitFor({state:'visible'});
    assert.equal(await rows.count(),14);
    const links=await rows.locator('th a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),text:a.textContent})));
    assert.equal(new Set(links.map(l=>l.href)).size,14);
    for(let i=0;i<expected.length;i++){const item=expected[i],link=links[i];assert.equal(link.href,'#'+item.anchor);assert.equal(link.text,item.part);assert.equal(await page.locator(link.href).count(),1);assert.ok((await page.locator(link.href).innerText()).includes(item.name));assert.equal(await rows.nth(i).locator('td a').getAttribute('href'),item.source);}
    assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
    assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
    await page.getByRole('link',{name:'Already own a fryer? Shortlist exact documented replacement parts',exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#air-fryer-owner-parts');
    const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
    await market.focus();await market.press('Home');await market.press('ArrowDown');
    assert.equal(await market.inputValue(),'UK');assert.equal(await rows.count(),6);
    await model.focus();await model.press('Home');await model.press('ArrowDown');
    assert.equal(await model.inputValue(),'af400uk');assert.equal(await rows.count(),2);
    assert.match(await status.innerText(),/2 of 14/);
    await model.selectOption('sl451uk');assert.equal(await rows.count(),2);
    assert.deepEqual((await rows.locator('th a').allTextContents()),['4798CY400EUK','4799CY400EUK']);
    assert.ok(!(await rows.locator('th a').allTextContents()).includes('4797CY400EUK'));
    await market.selectOption('US');assert.equal(await model.inputValue(),'');assert.equal(await rows.count(),8);
    await model.selectOption('dz071');assert.equal(await rows.count(),3);
    assert.deepEqual(await rows.locator('th a').allTextContents(),['133HG070','270CY070','131HG070']);
    const link=await rows.first().locator('th a').getAttribute('href');
    await rows.first().locator('th a').click();assert.equal(new URL(page.url()).hash,link);
    assert.match(await page.locator(link).innerText(),/133HG070/);
    await reset.focus();await reset.press('Enter');assert.equal(await rows.count(),14);
    assert.equal(await market.inputValue(),'');assert.equal(await model.inputValue(),'');assert.equal(new URL(page.url()).search,'');
    assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||r.url.includes('?market=')||r.url.includes('?model=')),'Unexpected part-filter network traffic');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Page overflows horizontally outside table');
    assert.ok(await section.locator('.part-table').evaluate(el=>el.scrollWidth>=el.clientWidth&&el.clientWidth<=window.innerWidth));
    const axe=await new AxeBuilder({page}).include('#air-fryer-owner-parts').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
    await page.goto(base+'/guides/portable-projectors-us-uk/');assert.equal(await page.locator('#air-fryer-owner-parts').count(),0);
  }finally{await context.close();}
  const noJs=await browser.newContext({javaScriptEnabled:false});
  try{const page=await noJs.newPage();await page.goto(base+route);const section=page.locator('#air-fryer-owner-parts');assert.equal(await section.locator('tbody tr:visible').count(),14);assert.ok(!(await section.locator('.part-controls').isVisible()));assert.ok(await section.getByText('No live price or stock is implied.',{exact:false}).isVisible());}finally{await noJs.close();}
  console.log('Air-fryer owner parts: 14 exact regional rows, keyboard/reset, model constraints, anchored cards, mobile, local-only, WCAG axe and no-JS fallback passed.');
}finally{await browser.close();}
