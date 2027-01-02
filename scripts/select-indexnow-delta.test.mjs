import test from 'node:test';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { planIndexNowDelta,selectEligibleUrls,chooseConfirmedBase,selectTrustedArtifactNames,parseDecisionBriefBlocks } from './select-indexnow-delta.mjs';
// Same reviewed per-guide renderer as actual source (not arbitrary executable code).
const renderer = `export function getDecisionBrief(guide) {
  const choices = brief[guide?.slug] ?? [];
  return choices.flatMap(choice => {
    const product = guide.products?.find(p => p.name === choice.model);
    return product?.source ? [{ ...choice, source: product.source }] : [];
  });
}
export const decisionBriefSlugs = Object.keys(brief);`;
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
 const prior="const brief = {\n  'alpha': [\n    {model:'One',decision:'Choice',detail:'Detail'}\n  ],\n  'beta': [\n    {model:'Two',decision:'Choice',detail:'Detail'}\n  ]\n};\n"+renderer;
 const after=prior.replace("model:'One'","model:'New One'");
 const delta=planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/data/decision-briefs.mjs'],{briefBefore:prior,briefAfter:after});
 assert.deepEqual(delta.paths,['/guides/alpha/']);
});

test('skipped preceding commit accumulates changes since last confirmed ancestor',()=>{
 const current='c'.repeat(40), skipped='b'.repeat(40), ack='a'.repeat(40);
 const r=chooseConfirmedBase([current,skipped,ack],['sp-indexnow-confirmed-'+ack,'sp-indexnow-attempt-'+skipped],current);
 assert.deepEqual(r,{confirmedBase:ack,alreadyAttempted:false});
 const delta=planIndexNowDelta({guides:[a,b]},{guides:[g('alpha','changed in skipped commit'),g('beta','changed later')]},['src/data/products.json']);
 assert.deepEqual(delta.paths,['/guides/alpha/','/guides/beta/']);
});
test('same release attempt prevents blindly replaying; unknown ancestor not accepted',()=>{
 const now='c'.repeat(40), prev='b'.repeat(40), alien='f'.repeat(40);
 assert.deepEqual(chooseConfirmedBase([now,prev],['sp-indexnow-confirmed-'+alien,'sp-indexnow-attempt-'+now],now),{confirmedBase:null,alreadyAttempted:true});
});
test('related map transformations outside map trigger conservative shared-guide scope',()=>{
 const prior="export const relatedGuideSlugs = {\n  'alpha': ['beta'],\n  'beta': ['alpha'],\n} as const;";
 const after=prior+"\nrelatedGuideSlugs.alpha.push('extra');";
 const delta=planIndexNowDelta({guides:[a,b]},{guides:[a,b]},['src/data/related-guides.ts'],{relatedBefore:prior,relatedAfter:after});
 assert.deepEqual(delta.paths,['/guides/alpha/','/guides/beta/']);
});

test('untrusted fork/other-workflow artifact name cannot poison the release ledger',()=>{
 const valid='a'.repeat(40), spoof='b'.repeat(40);
 const names=selectTrustedArtifactNames(['91\tsp-indexnow-confirmed-'+valid,'8\tsp-indexnow-confirmed-'+spoof,'8\tsp-indexnow-attempt-'+valid,'91\tother-name'],['91']);
 assert.deepEqual(names,['sp-indexnow-confirmed-'+valid]);
});

const briefPath='src/data/decision-briefs.mjs';
const mixedBrief=(entries)=>"// note\nconst brief = {\n"+entries+"\n};\n"+renderer;
const alphaLegacy="  'alpha': [\n    {model:'One',decision:'Choice',detail:'Detail'}\n  ],";
const betaJSON='  "beta": [{"model":"Two","decision":"Choice","detail":"Detail"},],';
const deltaBrief=(prior,after,before={guides:[a,b]},next={guides:[a,b]})=>planIndexNowDelta(before,next,[briefPath],{briefBefore:prior,briefAfter:after});
test('mixed exact catalogue syntax: changed/added/removed entries affect only their own live route',()=>{
 const before=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const parsed=parseDecisionBriefBlocks(before);
 assert.deepEqual([...parsed.blocks.keys()],['alpha','beta']);
 assert.deepEqual(deltaBrief(before,mixedBrief(alphaLegacy+'\n'+betaJSON.replace('Two','New Two'))).paths,['/guides/beta/']);
 assert.deepEqual(deltaBrief(mixedBrief(betaJSON),before).paths,['/guides/alpha/']);
 assert.deepEqual(deltaBrief(before,mixedBrief(alphaLegacy)).paths,['/guides/beta/']);
 assert.deepEqual(deltaBrief(before,mixedBrief(betaJSON+'\n'+alphaLegacy)).paths,[]);
 assert.deepEqual(deltaBrief(before,mixedBrief('')).paths,['/guides/alpha/','/guides/beta/']);
});
test('briefs never notify unchanged/draft/nonexistent guide routes solely because their keys are added',()=>{
 const before=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const after=mixedBrief(alphaLegacy+'\n'+betaJSON+'\n'+betaJSON.replace('beta','draft')+'\n'+betaJSON.replace('beta','nonexistent'));
 const withDraft={guides:[a,b,{...g('draft'),publicationStatus:'draft'}]};
 assert.deepEqual(deltaBrief(before,after,withDraft,withDraft).paths,[]);
});
test('fail closed for nonliteral map entries, ambiguous keys, expressions and changed remainder',()=>{
 const before=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const bad=[
   mixedBrief(alphaLegacy+'\n'+alphaLegacy.replace("'alpha'",'"alpha"')),
   mixedBrief(alphaLegacy.replace("model:'One'","model:other()")),
   mixedBrief(alphaLegacy.replace("model:'One'","model:'One'+other")),
   mixedBrief(alphaLegacy.replace("model:'One'","get model(){return 'One'}")),
   mixedBrief(alphaLegacy.replace("model:'One'","['model']:'One'")),
   mixedBrief(alphaLegacy.replace("model:'One'","model:'One',model:'Two'")),
   mixedBrief(alphaLegacy.replace("model:'One'","...payload")),
   mixedBrief(alphaLegacy.replace("model:'One'","model:`One`")),
   mixedBrief(alphaLegacy.replace("model:'One'","model:'One',extra:'x'")),
   mixedBrief(alphaLegacy.replace("model:'One',","")),
   mixedBrief(alphaLegacy.replace("'alpha'","'a\\x6cpha'")),
   mixedBrief(alphaLegacy.replace("'alpha'","'__proto__'")),
   mixedBrief(alphaLegacy.replace("  ],","  ].map(transform),")),
   mixedBrief(alphaLegacy+'\n...other'),
   mixedBrief(alphaLegacy+'\n// unknown syntax'),
   before.replace('};','}() ;'),
   before.replace('const brief = {','const brief = {} || {'),
   before+'\nconst brief = {};',
   '\n/*\n'+before+'\n*/',
   before.replace('guide?.slug','other.slug')
 ];
 for(const value of bad){
   assert.equal(parseDecisionBriefBlocks(value),null,value);
   const d=deltaBrief(before,value);
   assert.deepEqual(d.paths,['/guides/alpha/','/guides/beta/']);
   assert.match(d.reasons.join(' '),/cannot be precisely scoped/);
 }
 for(const after of [before+'\nbrief.alpha.push(brief.beta[0]);',before.replace('guide?.slug','other.slug')]){
   assert.deepEqual(deltaBrief(before,after).paths,['/guides/alpha/','/guides/beta/']);
 }
});
test('identical unfamiliar renderer still fails closed; altered comment remainder also falls back',()=>{
 const before=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const unusual=before.replace('guide?.slug','other.slug');
 assert.deepEqual(deltaBrief(unusual,unusual.replace('Two','New Two')).paths,['/guides/alpha/','/guides/beta/']);
 assert.deepEqual(deltaBrief(before,before.replace('// note','// changed note')).paths,['/guides/alpha/','/guides/beta/']);
});
test('escaped punctuation and closing-marker text inside ordinary string values are safely scoped',()=>{
 const before=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const value=String.raw`a quote: "A", apostrophe: 'B', brackets: [ ], backslash: \\, semicolon: }; and "beta": [`;
 const newEntry=JSON.stringify({model:'Two',decision:'Choice',detail:value});
 assert.deepEqual(deltaBrief(before,mixedBrief(alphaLegacy+'\n  "beta": ['+newEntry+'],')).paths,['/guides/beta/']);
});
test('actual catalogue with mixed quote styles is entirely consumed; a single new map entry scopes only its live guide',()=>{
 const actual=fs.readFileSync(new URL('../src/data/decision-briefs.mjs',import.meta.url),'utf8');
 const parsed=parseDecisionBriefBlocks(actual);assert.ok(parsed);
 assert.ok(parsed.blocks.size>30);
 const first=parsed.blocks.keys().next().value;
 const inserted=actual.replace('const brief = {','const brief = {\n  "alpha": [{model:"One",decision:"Choice",detail:"Detail"}],');
 assert.equal(parseDecisionBriefBlocks(inserted).blocks.size,parsed.blocks.size+1);
 assert.equal(parseDecisionBriefBlocks(inserted).blocks.get(first),parsed.blocks.get(first));
 assert.deepEqual(deltaBrief(actual,inserted).paths,['/guides/alpha/']);
});
test('cumulative decision briefs use trusted confirmed ancestor and include changes in skipped release',()=>{
 const now='c'.repeat(40),skipped='b'.repeat(40),ack='a'.repeat(40),alien='f'.repeat(40);
 const trusted=selectTrustedArtifactNames(['91\tsp-indexnow-confirmed-'+ack,'91\tsp-indexnow-attempt-'+skipped,'8\tsp-indexnow-confirmed-'+skipped,'8\tsp-indexnow-confirmed-'+alien],['91']);
 assert.deepEqual(chooseConfirmedBase([now,skipped,ack],trusted,now),{confirmedBase:ack,alreadyAttempted:false});
 const baseline=mixedBrief(alphaLegacy+'\n'+betaJSON);
 const intermediate=mixedBrief(alphaLegacy.replace("'One'","'New one'")+'\n'+betaJSON);
 const release=intermediate.replace('"Two"','"New two"');
 assert.deepEqual(deltaBrief(intermediate,release).paths,['/guides/beta/']);
 assert.deepEqual(deltaBrief(baseline,release).paths,['/guides/alpha/','/guides/beta/']);
});
