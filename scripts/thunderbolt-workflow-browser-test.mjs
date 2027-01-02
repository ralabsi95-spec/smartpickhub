import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {THUNDERBOLT_WORKFLOW_SLUG,thunderboltWorkflowRows,matchesThunderboltWorkflow} from '../src/data/thunderbolt-workflow.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const route='/guides/'+THUNDERBOLT_WORKFLOW_SLUG+'/';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===THUNDERBOLT_WORKFLOW_SLUG);
const expected=thunderboltWorkflowRows(g,productAnchorIds(g.products));
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await ctx.newPage();await page.goto(base+route,{waitUntil:'networkidle'});
  const section=page.locator('#thunderbolt-workflow'),market=section.locator('select[name="market"]'),mode=section.locator('select[name="kind"]'),width=section.locator('select[name="ports"]'),status=section.getByRole('status'),rows=section.locator('tbody tr:visible');
  await market.waitFor({state:'visible'});assert.equal(await rows.count(),expected.length);
  for(const [i,e] of expected.entries()){
   const row=rows.nth(i),anchor=row.locator('th a'),source=row.locator('td a');
   assert.equal(await anchor.getAttribute('href'),'#'+e.anchor);assert.equal(await anchor.textContent(),e.name);
   assert.equal(await page.locator('#'+e.anchor).count(),1);assert.ok((await page.locator('#'+e.anchor).innerText()).includes(e.name));
   assert.equal(await source.getAttribute('href'),e.url);assert.equal(await source.getAttribute('data-thunderbolt-source'),e.market);
   assert.equal(await row.getAttribute('data-thunderbolt-ports'),String(e.ports));
  }
  assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
  await page.getByRole('link',{name:'Compare real downstream Thunderbolt ports',exact:true}).click();assert.equal(new URL(page.url()).hash,'#thunderbolt-workflow');
  const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
  const verify=async(m,o,w)=>assert.deepEqual(await rows.evaluateAll(rr=>rr.map(r=>[r.dataset.thunderboltMarket,r.dataset.thunderboltKind,r.dataset.thunderboltPorts,r.querySelector('th a')?.textContent])),expected.filter(r=>matchesThunderboltWorkflow(r,m,o,w)).map(r=>[r.market,r.kind,String(r.ports),r.name]));
  await market.focus();await market.press('Home');await market.press('ArrowDown');assert.equal(await market.inputValue(),'UK');
  await mode.selectOption('desk');await width.selectOption('0');await verify('UK','desk','0');
  assert.match(await status.innerText(),/1 of /);
  const href=await rows.first().locator('th a').getAttribute('href');await rows.first().locator('th a').click();assert.equal(new URL(page.url()).hash,href);
  await mode.selectOption('portable');await width.selectOption('1');await verify('UK','portable','1');assert.match(await status.innerText(),/No listed examples/);
  await market.selectOption('US');await verify('US','portable','1');
  await market.selectOption('UK');await mode.selectOption('hub');await width.selectOption('3');await verify('UK','hub','3');
  const reset=section.getByRole('button',{name:'Reset filters'});await reset.focus();await reset.press('Enter');await verify('','','');
  assert.equal(await market.inputValue(),'');assert.equal(await mode.inputValue(),'');assert.equal(await width.inputValue(),'');assert.equal(new URL(page.url()).search,'');
  assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||/[?&](market|kind|ports)=/.test(r.url)));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  assert.ok(await section.locator('.workflow-table').evaluate(el=>el.scrollWidth>=el.clientWidth&&el.clientWidth<=window.innerWidth));
  const axe=await new AxeBuilder({page}).include('#thunderbolt-workflow').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
  await page.goto(base+'/guides/document-scanners-us-uk/');assert.equal(await page.locator('#thunderbolt-workflow').count(),0);
 }finally{await ctx.close();}
 const nojs=await browser.newContext({javaScriptEnabled:false});
 try{const page=await nojs.newPage();await page.goto(base+route);const section=page.locator('#thunderbolt-workflow');assert.equal(await section.locator('tbody tr:visible').count(),expected.length);assert.ok(!(await section.locator('.workflow-controls').isVisible()));}finally{await nojs.close();}
 console.log('Thunderbolt workflow exact regional port counts, anchors, keyboard/reset, mobile, local-only, axe and no-JS passed.');
}finally{await browser.close();}
