import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base=process.env.BASE_URL || 'http://127.0.0.1:4321';
const route='/guides/integrated-fridge-freezers-uk-buying-guide/';
const browser=await chromium.launch({headless:true});
try {
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try {
    const page=await context.newPage();
    await page.goto(base+route,{waitUntil:'networkidle'});
    const section=page.locator('#fridge-niche-shortlist');
    const niche=section.locator('select[name="niche"]');
    const hinge=section.locator('select[name="hinge"]');
    const reset=section.getByRole('button',{name:'Reset filters'});
    const status=section.getByRole('status');
    const rows=section.locator('tbody tr:visible');
    await niche.waitFor({state:'visible'});
    assert.equal(await rows.count(),17);
    const allLinks=await rows.locator('th a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),text:a.textContent})));
    assert.equal(new Set(allLinks.map(link=>link.href)).size,17);
    for(const link of allLinks){
      assert.equal(await page.locator(link.href).count(),1);
      assert.ok((await page.locator(link.href).innerText()).includes(link.text.trim()));
    }
    assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
    assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
    await page.getByRole('link',{name:'Cabinet niche and hinge shortlist',exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#fridge-niche-shortlist');
    const requests=[];
    page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
    await niche.focus();await niche.press('Home');await niche.press('ArrowDown');
    assert.equal(await niche.inputValue(),'1775');
    await hinge.focus();await hinge.press('Home');await hinge.press('ArrowDown');
    assert.equal(await hinge.inputValue(),'fixed');
    assert.equal(await rows.count(),4);
    assert.match(await status.innerText(),/4 of 17/);
    const links=await rows.locator('th a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),text:a.textContent})));
    for(const link of links){
      assert.equal(await page.locator(link.href).count(),1);
      assert.ok((await page.locator(link.href).innerText()).includes(link.text.trim()));
    }
    await rows.first().locator('th a').click();
    assert.equal(new URL(page.url()).hash,links[0].href);
    await niche.selectOption('1780');
    assert.equal(await rows.count(),0);
    assert.match(await status.innerText(),/No examples.*not a suitability result/);
    await reset.focus();await reset.press('Enter');
    assert.equal(await rows.count(),17);
    assert.equal(await niche.inputValue(),'');
    assert.equal(await hinge.inputValue(),'');
    assert.equal(new URL(page.url()).search,'');
    assert.equal(new URL(page.url()).pathname,route);
    assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||r.url.includes('?niche=')||r.url.includes('?hinge=')), 'Unexpected filter network traffic');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Mobile page has horizontal overflow outside table');
    assert.ok(await section.locator('.niche-table').evaluate(el=>el.scrollWidth>=el.clientWidth && el.clientWidth<=window.innerWidth));
    const axe=await new AxeBuilder({page}).include('#fridge-niche-shortlist').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
    await page.goto(base+'/guides/instant-cameras-uk-buying-guide/');
    assert.equal(await page.locator('#fridge-niche-shortlist').count(),0);
  } finally {await context.close();}
  const noJs=await browser.newContext({javaScriptEnabled:false});
  try{
    const page=await noJs.newPage();
    await page.goto(base+route);
    const section=page.locator('#fridge-niche-shortlist');
    assert.equal(await section.locator('tbody tr:visible').count(),17);
    assert.ok(!(await section.locator('.niche-controls').isVisible()));
    assert.ok(await section.getByText('Before buying, measure the clear opening',{exact:false}).isVisible());
  } finally {await noJs.close();}
  console.log('UK integrated-fridge shortlist: 17 source rows, exact card links, keyboard filters/reset, mobile containment, scoped WCAG axe, local-only controls and no-JS fallback passed.');
} finally {await browser.close();}
