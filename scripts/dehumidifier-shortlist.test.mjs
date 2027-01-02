import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DEHUMIDIFIER_SHORTLIST_SLUG,dehumidifierShortlistGroups} from '../src/data/dehumidifier-shortlist.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===DEHUMIDIFIER_SHORTLIST_SLUG),ids=productAnchorIds(g.products);
const groups=dehumidifierShortlistGroups(g,ids);
test('two explicit condition groups, exact catalogue model anchors and technology',()=>{
 assert.deepEqual(groups.map(g=>[g.label,g.items.length]),[['20°C / 60% RH',14],['30°C / 80% RH',6]]);
 assert.equal(new Set(groups.flatMap(g=>g.items).map(r=>r.anchor)).size,19);
 for(const group of groups){
  assert.equal(new Set(group.items.map(r=>r.anchor)).size,group.items.length);
  for(const r of group.items){const p=g.products[ids.indexOf(r.anchor)];assert.equal(p.name,r.name);assert.equal(p.source,r.source);assert.ok(p.uk_identifier);}
 }
 assert.equal(groups[0].items.filter(r=>r.technology==='Compressor').length,8);
 assert.equal(groups[0].items.filter(r=>r.technology==='Desiccant').length,6);
 assert.ok(groups[1].items.every(r=>r.technology==='Compressor'));
 assert.deepEqual(dehumidifierShortlistGroups({slug:'dehumidifiers-us'},[]),[]);
 assert.equal(dehumidifierShortlistGroups({...g,products:[...g.products,{name:'Unverified future model'}]},[...ids,'new']).flatMap(g=>g.items).length,20);
});
test('condition-specific values and fan speeds remain separate; omitted ratings not filled',()=>{
 const value=(group,name)=>group.items.find(r=>r.name===name)?.rate;
 assert.equal(value(groups[0],'MeacoDry Arete Two 12L'),'5.40');
 assert.equal(value(groups[1],'MeacoDry Arete Two 12L'),undefined);
 assert.equal(value(groups[0],'MeacoDry ABC 12L Compressor Dehumidifier'),'5.18');
 assert.equal(value(groups[1],'MeacoDry ABC 12L Compressor Dehumidifier'),'12.1');
 assert.equal(value(groups[0],'Meaco DD8L Pro'),'2.12 (speed 1); 5.40 (speed 2); 7.97 (speed 3)');
 assert.equal(value(groups[1],'EcoAir DC26 compressor dehumidifier'),'26');
 assert.equal(value(groups[0],'EcoAir DC26 compressor dehumidifier'),undefined);
 assert.equal(value(groups[0],'EcoAir DD3 Classic MK3 desiccant dehumidifier'),'11');
 assert.equal(value(groups[0],'EcoAir DD3 Simple 10L'),'10');
 assert.equal(value(groups[0],'Pro Breeze OmniDry 10L PB-D-40'),undefined);
});
test('fail closed on stale exact product identity, source, region, anchor; preserve shopping-hold status',()=>{
 for(const products of [g.products.slice(1),g.products.map((p,i)=>i===0?{...p,uk_identifier:undefined}:p),g.products.map((p,i)=>i===0?{...p,source:'https://example.com/changed'}:p),[...g.products,g.products[0]]]){
  assert.throws(()=>dehumidifierShortlistGroups({...g,products},productAnchorIds(products)),/Missing or ambiguous/);
 }
 assert.throws(()=>dehumidifierShortlistGroups(g,[]),/Missing or ambiguous/);
 const held=g.products.map((p,i)=>i===0?{...p,marketOnly:'us'}:p);
 assert.equal(dehumidifierShortlistGroups({...g,products:held},productAnchorIds(held))[0].items.find(r=>r.name===g.products[0].name).shopping,false);
});
