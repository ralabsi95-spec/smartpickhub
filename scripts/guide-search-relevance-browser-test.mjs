import assert from 'node:assert/strict';
import fs from 'node:fs';
import {chromium} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {guideSearchText,matchesGuideSearch,categoryFragment} from '../src/data/guide-navigation.mjs';
import {guideRelevanceData,orderGuideMatches} from '../src/data/guide-search-relevance.mjs';
const base=process.env.BASE_URL||'http://127.0.0.1:4321';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const live=guides.filter(g=>g.publicationStatus==='published'&&g.editorialStatus==='Approved for publication');
const browser=await chromium.launch({headless:true});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 try{
  const page=await ctx.newPage();await page.goto(base+'/guides/');
  const grid=page.locator('#guide-grid'),search=page.locator('#guide-search'),select=page.locator('#guide-category');
  const paths=()=>grid.locator('[data-guide-card]:visible h2 a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));
  const original=await paths();
  assert.ok(original.length>=live.length); // preview can include any drafts
  const byPath=new Map(guides.map(g=>['/guides/'+g.slug+'/',g]));
  const cards=original.map((path,index)=>{const guide=byPath.get(path);assert.ok(guide);return {path,index,category:guide.category,search:guideSearchText(guide),...guideRelevanceData(guide)};});
  const expected=(q,c='')=>orderGuideMatches(cards.filter(x=>matchesGuideSearch(x.search,q)&&(!c||c===x.category)),q).map(x=>x.path);
  const verify=async(q,c='')=>{
    const result=expected(q,c);assert.deepEqual(await paths(),result);
    assert.equal(await page.locator('#guide-results-count').textContent(),`Showing ${result.length} of ${cards.length} guides`);
    assert.equal(await page.locator('#guide-no-results').isVisible(),result.length===0);
  };
  const traffic=[];page.on('request',r=>traffic.push({url:r.url(),method:r.method(),type:r.resourceType(),body:r.postData()}));
  for(const q of ['tablet','headphone dac','24C','S11','printer','noresults-zzx-987xy','']){
   await search.fill(q);await verify(q);assert.equal(new URL(page.url()).search,'');
   assert.ok(await search.evaluate(el=>document.activeElement===el),'input focus preserved');
  }
  assert.deepEqual(await paths(),original);
  const docPath='/guides/document-file-organizers-us-uk/';
  const cat=cards.find(x=>x.path===docPath).category;
  const documentLink=grid.locator('h2 a[href="'+docPath+'"]');
  const setQueryWithoutFocus=async value=>search.evaluate((el,q)=>{el.value=q;el.dispatchEvent(new Event('input',{bubbles:true}));},value);
  // Simulate a query update while a result, rather than input, owns focus.
  // The original catalogue puts 24C after incidental substring hits; its
  // focused link must survive actual reparenting to the top.
  assert.notEqual(original.indexOf(docPath),0);
  await documentLink.focus();
  await setQueryWithoutFocus('24C');await verify('24C');
  assert.equal((await paths())[0],docPath);
  assert.ok(await documentLink.evaluate(el=>document.activeElement===el),'still-visible moved result keeps focus');
  // A query excluding that result should transfer focus to search input.
  await setQueryWithoutFocus('tablet');await verify('tablet');
  assert.ok(await search.evaluate(el=>document.activeElement===el),'hidden-by-query result returns to search');
  // Simulate a category update while a result owns focus. A result
  // hidden solely by category should instead return to the category select.
  await search.fill('');await verify('');
  await documentLink.focus();
  const otherCat=cards.find(x=>x.category!==cat).category;
  await select.evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('change',{bubbles:true}));},otherCat);
  await verify('',otherCat);assert.equal(new URL(page.url()).hash,categoryFragment(otherCat));
  assert.ok(await select.evaluate(el=>document.activeElement===el),'hidden-by-category result returns to category');
  await select.selectOption('');await verify('');
  // No focus is stolen from outside the filter controls and result cards.
  await page.evaluate(()=>document.activeElement?.blur());
  await setQueryWithoutFocus('24C');await verify('24C');
  assert.ok(await page.evaluate(()=>document.activeElement===document.body),'no active control means no focus change');
  await search.fill('');await verify('');

  await search.fill('24C');await select.selectOption(cat);await verify('24C',cat);
  assert.equal(new URL(page.url()).hash,categoryFragment(cat));assert.equal(new URL(page.url()).search,'');
  await search.fill('');await verify('',cat);
  await select.selectOption('');await verify('');assert.equal(new URL(page.url()).hash,'');
  // Deep category link continues to select that category; query lives only in input.
  await page.evaluate(hash=>{location.hash=hash},categoryFragment(cat));
  await page.waitForFunction(value=>document.querySelector('#guide-category')?.value===value,cat);await verify('',cat);
  await select.selectOption('');await search.fill('tablet');
  await search.focus();await page.keyboard.press('Tab');assert.equal(await select.evaluate(el=>document.activeElement===el),true);
  await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('href')),expected('tablet')[0]);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  assert.ok(!traffic.some(r=>r.method!=='GET'||r.type==='fetch'||r.type==='xhr'||r.body!==null||new URL(r.url).searchParams.has('search')));
  const axe=await new AxeBuilder({page}).include('.guide-library').withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();assert.deepEqual(axe.violations.map(v=>({id:v.id,impact:v.impact})),[]);
 }finally{await ctx.close();}
 const nojs=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 try{
  const page=await nojs.newPage();await page.goto(base+'/guides/');
  const staticLinks=await page.locator('#guide-grid [data-guide-card] h2 a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));
  const all=guides.map(g=>'/guides/'+g.slug+'/'),published=live.map(g=>'/guides/'+g.slug+'/');
  assert.ok(JSON.stringify(staticLinks)===JSON.stringify(all)||JSON.stringify(staticLinks)===JSON.stringify(published));
  assert.equal(await page.locator('#guide-grid [data-guide-card][hidden]').count(),0);
  assert.equal(new URL(page.url()).search,'');
 }finally{await nojs.close();}
 console.log('Guide relevance: real catalogue ranking, unchanged matching, category fragment, clear, no results, keyboard, narrow mobile, no JS and scoped axe passed.');
}finally{await browser.close();}
