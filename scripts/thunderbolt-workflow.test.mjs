import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {THUNDERBOLT_WORKFLOW_SLUG,thunderboltWorkflowRows,matchesThunderboltWorkflow} from '../src/data/thunderbolt-workflow.mjs';
import {eligibleMarketplaceIdentifier} from '../src/data/marketplace-eligibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===THUNDERBOLT_WORKFLOW_SLUG);
const ids=productAnchorIds(g.products),rows=thunderboltWorkflowRows(g,ids);
const matching=(m,k,c)=>rows.filter(r=>matchesThunderboltWorkflow(r,m,k,c));
test('15 exact model-market rows, each eligible, anchor and evidence present',()=>{
 assert.equal(rows.length,15);assert.equal(new Set(rows.map(r=>[r.name,r.market].join('|'))).size,rows.length);
 for(const row of rows){const i=g.products.findIndex(p=>p.name===row.name);assert.equal(row.anchor,ids[i]);assert.ok(eligibleMarketplaceIdentifier(g.products[i],row.market.toLowerCase()));assert.ok(row.url.startsWith('https://'));assert.ok(row.label);}
 assert.deepEqual(thunderboltWorkflowRows({slug:'another-guide'},[]),[]);
 assert.throws(()=>thunderboltWorkflowRows({...g,products:[]},[]),/Missing exact/);
});
test('host port excluded from counts; portable downstream 1 is not 40Gb/s or a powered hub',()=>{
 assert.deepEqual(matching('UK','desk','0').map(r=>r.name),['Plugable TBT4-UDZ Thunderbolt 4 Dock']);
 assert.deepEqual(matching('UK','desk','2').map(r=>r.name),['CalDigit TS4 Thunderbolt 4 Dock']);
 assert.deepEqual(matching('UK','desk','3').map(r=>r.name),['StarTech TB4CDOCK US / TB4CDOCKUE UK']);
 assert.deepEqual(matching('UK','hub','3').map(r=>r.name),['CalDigit Element 5 E5 Thunderbolt 5 Hub','Plugable TBT4-HUB3C Thunderbolt 4 Hub']);
 assert.equal(matching('UK','portable','1').length,0);assert.equal(matching('US','portable','1').length,1);
 assert.match(matching('US','portable','1')[0].detail,/20Gb\/s/);assert.match(matching('US','portable','1')[0].power,/pass-through/);
 assert.equal(matching('US','hub','4').length,0);
});
test('missing regional identifier fails closed rather than substituting other market',()=>{
 const bad={...g,products:g.products.map(p=>p.name==='Plugable TBT4-HUB3C Thunderbolt 4 Hub'?{...p,uk_identifier:undefined}:p)};
 assert.throws(()=>thunderboltWorkflowRows(bad,ids),/Missing exact/);
});
