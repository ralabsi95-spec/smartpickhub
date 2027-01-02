import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {LABEL_WORKFLOW_SLUG,labelWorkflowRows,matchesLabelWorkflow} from '../src/data/label-workflow.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const route='/guides/'+LABEL_WORKFLOW_SLUG+'/';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===LABEL_WORKFLOW_SLUG);
const expected=labelWorkflowRows(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await ctx.newPage();await page.goto(base+route,{waitUntil:'networkidle'});
  const section=page.locator('#label-workflow'),market=section.locator('select[name="market"]'),mode=section.locator('select[name="mode"]'),width=section.locator('select[name="width"]'),status=section.getByRole('status'),rows=section.locator('tbody tr:visible');
  await market.waitFor({state:'visible'});assert.equal(await rows.count(),expected.length);
  for(const [i,e] of expected.entries()){
   const row=rows.nth(i),anchor=row.locator('th a'),source=row.locator('td a');
   assert.equal(await anchor.getAttribute('href'),'#'+e.anchor);assert.equal(await anchor.textContent(),e.name);
   assert.equal(await page.locator('#'+e.anchor).count(),1);assert.ok((await page.locator('#'+e.anchor).innerText()).includes(e.name));
   assert.equal(await source.getAttribute('href'),e.url);assert.equal(await source.getAttribute('data-label-source'),e.market);
   assert.equal(await row.getAttribute('data-label-width'),String(e.width));
  }
  assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
  await page.getByRole('link',{name:'Compare label width and output mode',exact:true}).click();assert.equal(new URL(page.url()).hash,'#label-workflow');
  const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
  const verify=async(m,o,w)=>assert.deepEqual(await rows.evaluateAll(rr=>rr.map(r=>[r.dataset.labelMarket,r.dataset.labelMode,r.dataset.labelWidth,r.querySelector('th a')?.textContent])),expected.filter(r=>matchesLabelWorkflow(r,m,o,w)).map(r=>[r.market,r.mode,String(r.width),r.name]));
  await market.focus();await market.press('Home');await market.press('ArrowDown');assert.equal(await market.inputValue(),'UK');
  await mode.selectOption('contour');await width.selectOption('104');await verify('UK','contour','104');
  assert.match(await status.innerText(),/1 of /);
  assert.match(await rows.first().innerText(),/conservative 104 mm.*108 mm/i);
  assert.equal(await rows.first().locator('td a').getAttribute('href'),'https://dtm-print.eu/en/pages/lx610e-faq.html');
  const href=await rows.first().locator('th a').getAttribute('href');await rows.first().locator('th a').click();assert.equal(new URL(page.url()).hash,href);
  await width.selectOption('105');await verify('UK','contour','105');assert.match(await status.innerText(),/No listed examples/);
  await market.selectOption('US');await mode.selectOption('precut');await width.selectOption('127');await verify('US','precut','127');
  await market.selectOption('UK');await mode.selectOption('peel');await width.selectOption('200');await verify('UK','peel','200');
  const reset=section.getByRole('button',{name:'Reset filters'});await reset.focus();await reset.press('Enter');await verify('','','');
  assert.equal(await market.inputValue(),'');assert.equal(await mode.inputValue(),'');assert.equal(await width.inputValue(),'');assert.equal(new URL(page.url()).search,'');
  assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||/[?&](market|mode|width)=/.test(r.url)));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  assert.ok(await section.locator('.workflow-table').evaluate(el=>el.scrollWidth>=el.clientWidth&&el.clientWidth<=window.innerWidth));
  const axe=await new AxeBuilder({page}).include('#label-workflow').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
  await page.goto(base+'/guides/document-scanners-us-uk/');assert.equal(await page.locator('#label-workflow').count(),0);
 }finally{await ctx.close();}
 const nojs=await browser.newContext({javaScriptEnabled:false});
 try{const page=await nojs.newPage();await page.goto(base+route);const section=page.locator('#label-workflow');assert.equal(await section.locator('tbody tr:visible').count(),expected.length);assert.ok(!(await section.locator('.workflow-controls').isVisible()));}finally{await nojs.close();}
 console.log('Label workflow exact regional widths, anchors, keyboard/reset, mobile, local-only, axe and no-JS passed.');
}finally{await browser.close();}
