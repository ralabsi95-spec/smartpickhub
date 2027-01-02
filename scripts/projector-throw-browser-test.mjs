import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const route='/guides/portable-projectors-us-uk/';
const browser=await chromium.launch({headless:true});
try {
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  try{
    const page=await context.newPage();
    await page.goto(base+route,{waitUntil:'networkidle'});
    const section=page.locator('#projector-throw-estimate');
    const input=section.getByRole('spinbutton',{name:'Desired 16:9 image diagonal (inches)'});
    const estimate=section.getByRole('button',{name:'Estimate distance'});
    const reset=section.getByRole('button',{name:'Reset to 80 inches'});
    const status=section.getByRole('status');
    const rows=section.locator('tbody tr');
    await input.waitFor({state:'visible'});
    assert.equal(await rows.count(),7);
    assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
    assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
    await page.getByRole('link',{name:'Projector throw-distance estimate',exact:true}).click();
    assert.equal(new URL(page.url()).hash,'#projector-throw-estimate');
    assert.match(await rows.first().locator('[data-distance]').innerText(),/83\.7 in \(2\.13 m\)/);
    assert.equal(await rows.last().locator('[data-distance]').innerText(),'54.4 in (1.38 m)');
    const requests=[];
    page.on('request',r=>requests.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
    await input.fill('100');
    await estimate.focus();await estimate.press('Enter');
    assert.match(await status.innerText(),/100-inch picture: 87\.2 inches wide × 49\.0 inches high/);
    assert.equal(await rows.first().locator('[data-distance]').innerText(),'104.6 in (2.66 m)');
    const links=await rows.locator('th a').evaluateAll(links=>links.map(a=>({href:a.getAttribute('href'),text:a.textContent})));
    for(const link of links){
      assert.equal(await page.locator(link.href).count(),1);
      assert.ok((await page.locator(link.href).innerText()).includes(link.text.trim()));
    }
    await rows.first().locator('th a').click();
    assert.equal(new URL(page.url()).hash,links[0].href);
    await input.fill('20');await input.press('Enter');
    assert.match(await rows.first().locator('[data-range-note]').innerText(),/Outside maker-listed/);
    assert.match(await rows.last().locator('[data-range-note]').innerText(),/Outside maker-listed/);
    await input.fill('250');await input.press('Enter');
    assert.match(await rows.first().locator('[data-range-note]').innerText(),/Outside maker-listed/);
    const previous=await rows.first().locator('[data-distance]').innerText();
    await input.fill('301');await input.press('Enter');
    assert.match(await status.innerText(),/Enter a screen diagonal.*Previous example remains visible/);
    assert.equal(await input.getAttribute('aria-invalid'),'true');
    assert.equal(await rows.first().locator('[data-distance]').innerText(),previous);
    await input.fill('');await input.press('Enter');
    assert.match(await status.innerText(),/Previous example remains visible/);
    await reset.focus();await reset.press('Enter');
    assert.equal(await input.inputValue(),'80');
    assert.equal(await input.getAttribute('aria-invalid'),null);
    assert.match(await rows.first().locator('[data-distance]').innerText(),/83\.7 in \(2\.13 m\)/);
    assert.equal(new URL(page.url()).search,'');
    assert.equal(new URL(page.url()).pathname,route);
    assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='xhr'||r.type==='fetch'||r.body!==null||r.url.includes('diagonal=')),'Unexpected calculation traffic');
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'Horizontal page overflow');
    assert.ok(await section.locator('.throw-table').evaluate(el=>el.clientWidth<=window.innerWidth));
    const axe=await new AxeBuilder({page}).include('#projector-throw-estimate').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
    await page.goto(base+'/guides/instant-cameras-uk-buying-guide/');
    assert.equal(await page.locator('#projector-throw-estimate').count(),0);
  } finally {await context.close();}
  const noJs=await browser.newContext({javaScriptEnabled:false});
  try{
    const page=await noJs.newPage();await page.goto(base+route);
    const section=page.locator('#projector-throw-estimate');
    assert.equal(await section.locator('tbody tr:visible').count(),7);
    assert.ok(!(await section.locator('form').isVisible()));
    assert.match(await section.locator('caption').innerText(),/80-inch/);
    assert.ok(await section.getByText('For example, at 80 inches diagonal',{exact:false}).isVisible());
  } finally {await noJs.close();}
  console.log('Projector throw estimate: exact sources/card links, keyboard, validation, range limitations, responsive table, WCAG axe, no-network and no-JS passed.');
} finally {await browser.close();}
