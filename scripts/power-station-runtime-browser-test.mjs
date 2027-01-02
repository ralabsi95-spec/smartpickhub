import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const route='/guides/portable-power-stations-us-uk/';
const browser=await chromium.launch({headless:true});
async function followHash(page,link,hash){
 await link.focus();
 await Promise.all([page.waitForURL(url=>url.pathname===route&&url.hash===hash,{waitUntil:'commit',timeout:10000}),page.keyboard.press('Enter')]);
 assert.equal(new URL(page.url()).hash,hash);
}
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await ctx.newPage();await page.goto(base+route,{waitUntil:'networkidle'});
  const section=page.locator('#power-station-runtime');
  const load=section.getByRole('spinbutton',{name:'Total steady noncritical AC load (watts)'});
  const fraction=section.getByRole('spinbutton',{name:'Assumed usable energy (%)'});
  const calc=section.getByRole('button',{name:'Estimate runtime'}),reset=section.getByRole('button',{name:'Reset assumptions'});
  const status=section.getByRole('status'), rows=section.locator('tbody tr');
  await load.waitFor({state:'visible'});
  assert.equal(await rows.count(),4);
  assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
  assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
  assert.equal(await rows.nth(2).locator('[data-runtime-hours]').innerText(),'4.1 h (illustrative)');
  assert.equal(await section.getByText(/Pure sine wave — UK manufacturer documentation/).count(),4);
  const links=await rows.locator('th a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),text:a.textContent.trim()})));
  for(const link of links){assert.equal(await page.locator(link.href).count(),1);assert.ok((await page.locator(link.href).innerText()).includes(link.text));}
  const requests=[];page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
  const storage=()=>page.evaluate(()=>({local:Object.entries(localStorage),session:Object.entries(sessionStorage)}));
  const before=await storage();
  await followHash(page,page.getByRole('link',{name:'Portable power station runtime estimate',exact:true}),'#power-station-runtime');
  await load.fill('200');await fraction.fill('50');await calc.focus();await page.keyboard.press('Enter');
  assert.match(await status.innerText(),/Updated for 200 W and 50%/);
  assert.equal(await rows.nth(2).locator('[data-runtime-hours]').innerText(),'1.3 h (illustrative)');
  await load.fill('501');await calc.focus();await page.keyboard.press('Enter');
  assert.match(await rows.nth(0).locator('[data-runtime-hours]').innerText(),/No estimate/);
  assert.match(await rows.nth(2).locator('[data-runtime-hours]').innerText(),/No estimate/);
  assert.match(await rows.nth(1).locator('[data-runtime-hours]').innerText(),/illustrative/);
  const previous=await rows.nth(1).locator('[data-runtime-hours]').innerText();
  await load.fill('0');await calc.focus();await page.keyboard.press('Enter');
  assert.equal(await load.getAttribute('aria-invalid'),'true');
  assert.match(await status.innerText(),/Previous example remains visible/);
  assert.equal(await rows.nth(1).locator('[data-runtime-hours]').innerText(),previous);
  await load.fill('100');await fraction.fill('101');await calc.focus();await page.keyboard.press('Enter');
  assert.equal(await fraction.getAttribute('aria-invalid'),'true');
  await reset.focus();await page.keyboard.press('Enter');
  assert.equal(await load.inputValue(),'100');assert.equal(await fraction.inputValue(),'80');
  assert.equal(await fraction.getAttribute('aria-invalid'),null);
  assert.equal(await rows.nth(2).locator('[data-runtime-hours]').innerText(),'4.1 h (illustrative)');
  await followHash(page,rows.first().locator('th a'),links[0].href);
  assert.equal(new URL(page.url()).search,'');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),true);
  assert.ok(await section.locator('.runtime-table').evaluate(el=>el.clientWidth<=innerWidth));
  assert.deepEqual(await storage(),before);
  // No calculation should issue a form navigation or encode input values into a request.
  const hasInputQuery=url=>{const params=new URL(url).searchParams;return [...params.keys()].some(k=>/(?:load|fraction|runtime|watt|usable|efficiency)/i.test(k));};
  assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||r.type==='document'||hasInputQuery(r.url)),'Unexpected calculation traffic');
  const axe=await new AxeBuilder({page}).include('#power-station-runtime').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
  assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
  await page.goto(base+'/guides/portable-projectors-us-uk/');assert.equal(await page.locator('#power-station-runtime').count(),0);
 }finally{await ctx.close();}
 const noJs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{const page=await noJs.newPage();await page.goto(base+route);
  const section=page.locator('#power-station-runtime');assert.equal(await section.locator('tbody tr:visible').count(),4);
  assert.ok(!(await section.locator('form').isVisible()));assert.match(await section.locator('caption').innerText(),/100 W.*80%/);
  assert.ok(await section.getByText(/For example, 512 Wh/).isVisible());
  assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
  assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
 }finally{await noJs.close();}
 console.log('Portable station estimate: exact regional sources, keyboard, validation, no network/storage, mobile, axe and no-JS passed.');
}finally{await browser.close();}
