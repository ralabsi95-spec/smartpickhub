import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { scannerWorkflowRows, matchesScannerWorkflow, SCANNER_WORKFLOW_SLUG } from '../src/data/scanner-workflow.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL || 'http://127.0.0.1:4321';
const route='/guides/document-scanners-us-uk/';
const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===SCANNER_WORKFLOW_SLUG);
const expected=scannerWorkflowRows(guide,productAnchorIds(guide.products));
const browser=await chromium.launch({headless:true});
try{
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const page=await context.newPage();await page.goto(base+route,{waitUntil:'networkidle'});
    const section=page.locator('#scanner-workflow');
    const market=section.locator('select[name="market"]'),path=section.locator('select[name="path"]');
    const reset=section.getByRole('button',{name:'Reset filters'}),status=section.getByRole('status'),rows=section.locator('tbody tr:visible');
    await market.waitFor({state:'visible'});assert.equal(await rows.count(),expected.length);
    for(const [i,e] of expected.entries()){
      const row=rows.nth(i),link=row.locator('th a');
      assert.equal(await link.getAttribute('href'),'#'+e.anchor);
      assert.equal(await link.textContent(),e.name);
      assert.equal(await page.locator('#'+e.anchor).count(),1);
      assert.ok((await page.locator('#'+e.anchor).innerText()).includes(e.name));
      assert.deepEqual(await row.locator('td a').evaluateAll(links=>links.map(a=>({market:a.getAttribute('data-scanner-market'),url:a.getAttribute('href')}))),e.sources);
    }
    assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
    assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
    await page.getByRole('link',{name:'Match a scanner to your paper workflow',exact:true}).click();assert.equal(new URL(page.url()).hash,'#scanner-workflow');
    const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
    const visible=async(m,p)=>assert.deepEqual(await rows.locator('th a').allTextContents(),expected.filter(r=>matchesScannerWorkflow(r,m,p)).map(r=>r.name));
    await market.focus();await market.press('Home');await market.press('ArrowDown');assert.equal(await market.inputValue(),'UK');
    await path.focus();await path.press('Home');await path.press('ArrowDown');assert.equal(await path.inputValue(),'flatbed');
    await visible('UK','flatbed');
    await path.selectOption('a3');await visible('UK','a3');assert.match(await status.innerText(),/1 of /);
    const link=await rows.first().locator('th a').getAttribute('href');
    await rows.first().locator('th a').click();assert.equal(new URL(page.url()).hash,link);
    await market.selectOption('US');await visible('US','a3');assert.match(await status.innerText(),/No listed models match/);
    await path.selectOption('manual');await visible('US','manual');
    await market.selectOption('UK');await path.selectOption('adf20');await visible('UK','adf20');
    await path.selectOption('adf60');await visible('UK','adf60');
    await path.selectOption('hybrid');await visible('UK','hybrid');assert.match(await status.innerText(),/No listed models match/);
    await market.selectOption('US');await visible('US','hybrid');assert.match(await status.innerText(),/1 of /);
    await reset.focus();await reset.press('Enter');await visible('','');
    assert.equal(await market.inputValue(),'');assert.equal(await path.inputValue(),'');assert.equal(new URL(page.url()).search,'');
    assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||r.url.includes('?market=')||r.url.includes('?path=')));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
    assert.ok(await section.locator('.workflow-table').evaluate(el=>el.scrollWidth>=el.clientWidth&&el.clientWidth<=window.innerWidth));
    const axe=await new AxeBuilder({page}).include('#scanner-workflow').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
    await page.goto(base+'/guides/portable-projectors-us-uk/');assert.equal(await page.locator('#scanner-workflow').count(),0);
  }finally{await context.close();}
  const noJs=await browser.newContext({javaScriptEnabled:false});
  try{const page=await noJs.newPage();await page.goto(base+route);const section=page.locator('#scanner-workflow');assert.equal(await section.locator('tbody tr:visible').count(),expected.length);assert.ok(!(await section.locator('.workflow-controls').isVisible()));assert.ok(await section.getByText('This is an editorial shortlist',{exact:false}).isVisible());}finally{await noJs.close();}
  console.log('Scanner workflow: exact regional sources/card links, keyboard/reset, media path constraints, mobile, local-only, WCAG axe and no-JS fallback passed.');
}finally{await browser.close();}
