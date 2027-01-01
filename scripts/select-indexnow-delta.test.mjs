import test from 'node:test';
import assert from 'node:assert/strict';
import { planIndexNowDelta,selectEligibleUrls } from './select-indexnow-delta.mjs';
const g=(slug,verdict='Choose documented design')=>({slug,title:slug,summary:slug,category:'Home',publicationStatus:'published',editorialStatus:'Approved for publication',products:[{name:'One',verdict}]});
const a=g('alpha'),b=g('beta'),sha='a'.repeat(40),base='b'.repeat(40),urls=['https://smartpickhub.net/','https://smartpickhub.net/guides/','https://smartpickhub.net/guides/alpha/','https://smartpickhub.net/guides/beta/'];
test('changed card content notifies only changed guide; unchanged guide and homepage excluded',()=>{const v=planIndexNowDelta({guides:[a,b]},{guides:[g('alpha','Specific new buying decision'),b]},['src/data/products.json']);assert.deepEqual(v.paths,['/guides/alpha/']);assert.deepEqual(selectEligibleUrls(urls,{...v,expectedSha:sha,baseSha:base},sha),[urls[2]]);});
test('date-only and docs-only change not eligible',()=>{assert.deepEqual(planIndexNowDelta({guides:[a,b]},{guides:[{...a,updatedAt:'2027-01-01'},b]},['src/data/products.json','docs/operations/note.md']).paths,[]);});
test('new live guide includes homepage and index, draft omitted',()=>{const p=planIndexNowDelta({guides:[a]},{guides:[a,b,{...g('draft'),publicationStatus:'draft'}]},['src/data/products.json']);assert.deepEqual(p.paths,['/','/guides/','/guides/beta/']);});
test('shared guide template updates all guides but not unrelated site pages',()=>{assert.deepEqual(planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/pages/guides/[slug].astro']).paths,['/guides/alpha/','/guides/beta/']);});
test('global layout can justify complete sitemap scope',()=>{const p=planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/layouts/Layout.astro']);assert.equal(p.mode,'all');assert.deepEqual(selectEligibleUrls(urls,{...p,expectedSha:sha,baseSha:base},sha),urls);});
test('foreign or malformed paths and stale SHA rejected; only current sitemap URL included',()=>{for(const paths of [['https://example.org/'],['//example.org/']])assert.throws(()=>selectEligibleUrls(urls,{mode:'selected',paths,expectedSha:sha,baseSha:base},sha));assert.throws(()=>selectEligibleUrls(urls,{mode:'selected',paths:['/'],expectedSha:base,baseSha:base},sha));assert.deepEqual(selectEligibleUrls(urls,{mode:'selected',paths:['/guides/not-live/'],expectedSha:sha,baseSha:base},sha),[]);});

test('changed related link targets notify only the relevant pages',()=>{
 const prior="export const relatedGuideSlugs = {\n  'alpha': ['beta'],\n  'beta': ['alpha'],\n} as const;";
 const after=prior.replace("'alpha': ['beta']","'alpha': []");
 const delta=planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/data/related-guides.ts'],{relatedBefore:prior,relatedAfter:after});
 assert.deepEqual(delta.paths,['/guides/alpha/']);
});
test('one changed decision brief block selects just that guide if rendering code stays same',()=>{
 const prior="const brief = {\n  'alpha': [\n    {model:'One'}\n  ],\n  'beta': [\n    {model:'Two'}\n  ]\n};\nexport const x=1;";
 const after=prior.replace("model:'One'","model:'New One'");
 const delta=planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/data/decision-briefs.mjs'],{briefBefore:prior,briefAfter:after});
 assert.deepEqual(delta.paths,['/guides/alpha/']);
});
