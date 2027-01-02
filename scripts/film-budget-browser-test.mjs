import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = process.env.BASE_URL || 'http://127.0.0.1:4321';
const browser = await chromium.launch({headless:true});
const routes = [['instant-cameras-us','USD','$'],['instant-cameras-uk-buying-guide','GBP','£']];
try {
  for (const [slug,currency,symbol] of routes) {
    const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    try {
      const page = await context.newPage();
      const url = base + '/guides/' + slug + '/';
      await page.goto(url,{waitUntil:'networkidle'});
      const section = page.locator('#instant-film-budget');
      await section.locator('form').waitFor({state:'visible'});
      assert.equal(await section.getAttribute('data-currency'),currency);
      assert.equal(await page.locator('[data-market-shopping="us"]').count(),1);
      assert.equal(await page.locator('[data-market-shopping="uk"]').count(),1);
      await page.getByRole('link',{name:'Camera and film budget',exact:true}).click();
      assert.equal(new URL(page.url()).hash,'#instant-film-budget');
      const requests=[];
      page.on('request',request=>requests.push({url:request.url(),method:request.method(),type:request.resourceType(),body:request.postData()}));
      const values={plannedExposures:'45',spareExposures:'5','A-cameraPrice':'70.00','A-includedExposures':'10','A-packExposures':'20','A-packPrice':'15.00','B-cameraPrice':'80.01','B-includedExposures':'0','B-packExposures':'8','B-packPrice':'12.34'};
      for(const [name,value] of Object.entries(values)) await section.locator('[name="'+name+'"]').fill(value);
      const button=section.getByRole('button',{name:'Calculate both budgets'});
      await button.focus();
      await button.press('Enter');
      const status=section.getByRole('status');
      await status.getByText('Option A: '+symbol+'100.00 total;', {exact:false}).waitFor();
      const result=await status.innerText();
      assert.ok(result.includes(symbol+'166.39 total'));
      assert.ok(result.includes(symbol+'66.39 less'));
      assert.equal(new URL(page.url()).search,'');
      assert.equal(new URL(page.url()).pathname,new URL(url).pathname);
      assert.ok(!requests.some(r=>r.method!=='GET'||r.type==='xhr'||r.type==='fetch'||/80\.01|12\.34|cameraPrice|packPrice|plannedExposures/.test(r.url+' '+(r.body??''))), 'Unexpected form-value network request');
      const viewportFit=await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1);
      assert.ok(viewportFit,'Mobile page has horizontal overflow outside table');
      const axe=await new AxeBuilder({page}).include('#instant-film-budget').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
      await section.locator('[name="A-packPrice"]').fill('');
      assert.equal(await status.innerText(),'');
      await button.press('Enter');
      assert.equal(await status.innerText(),'');
      assert.equal(new URL(page.url()).search,'');
    } finally { await context.close(); }
    const noJs = await browser.newContext({javaScriptEnabled:false});
    try {
      const page=await noJs.newPage();
      await page.goto(base+'/guides/'+slug+'/');
      const section=page.locator('#instant-film-budget');
      assert.ok(await section.getByText('To compare manually,',{exact:false}).isVisible());
      assert.ok(!(await section.locator('form').isVisible()));
      assert.ok(await section.locator('table').isVisible());
    } finally { await noJs.close(); }
  }
  console.log('Instant-film buyer tool: US/UK currency, keyboard, mobile overflow, axe, no-value-network and no-JS fallback passed.');
} finally {await browser.close();}
