import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LABEL_WORKFLOW_SLUG,labelWorkflowRows,matchesLabelWorkflow} from '../src/data/label-workflow.mjs';
import {eligibleMarketplaceIdentifier} from '../src/data/marketplace-eligibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===LABEL_WORKFLOW_SLUG);
const ids=productAnchorIds(g.products),rows=labelWorkflowRows(g,ids);
const matching=(market,mode,width)=>rows.filter(r=>matchesLabelWorkflow(r,market,mode,width));
test('exact 16 model-market-mode source-backed rows, no accessories or duplicate keys',()=>{
 assert.equal(rows.length,16);
 assert.equal(new Set(rows.map(r=>[r.name,r.market,r.mode].join('|'))).size,rows.length);
 for(const r of rows){const i=g.products.findIndex(p=>p.name===r.name);
  assert.equal(r.anchor,ids[i]);assert.ok(eligibleMarketplaceIdentifier(g.products[i],r.market.toLowerCase()));
  assert.ok(r.url.startsWith('https://'));assert.ok(r.label);
 }
 assert.deepEqual(labelWorkflowRows({slug:'another-guide'},[]),[]);
 assert.throws(()=>labelWorkflowRows({...g,products:[]},[]),/Missing exact/);
});
test('contour mode is narrower than pre-die-cut; no cross or peel substitution',()=>{
 for(const m of ['UK','US']){
  assert.equal(matching(m,'contour','104').length,1);
  assert.equal(matching(m,'contour','105').length,0);
  assert.equal(matching(m,'precut','127').length,1);
 }
 const ukContour=matching('UK','contour','104')[0],usContour=matching('US','contour','104')[0];
 assert.equal(ukContour.url,'https://dtm-print.eu/en/pages/lx610e-faq.html');
 assert.match(ukContour.detail,/conservative 104 mm.*108 mm/i);
 assert.match(usContour.url,/primera\.com/);
 assert.equal(matching('UK','peel','200').length,1);
 assert.match(matching('UK','peel','200')[0].name,/D6500Pe/);
 assert.equal(matching('US','peel','212').length,1);
 assert.equal(matching('US','peel','213').length,0);
 assert.equal(matching('UK','contour','NaN').length,0);
 assert.equal(matching('US','cross','-1').length,0);
});
test('missing regional identifier fails closed, not transferred from other market',()=>{
 const bad={...g,products:g.products.map(p=>p.name.includes('LX610e (UK)')?{...p,uk_identifier:undefined}:p)};
 assert.throws(()=>labelWorkflowRows(bad,ids),/Missing exact/);
});
