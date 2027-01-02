import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {FREEZER_FORMAT_SLUG,freezerFormatGroups} from '../src/data/freezer-format.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===FREEZER_FORMAT_SLUG),ids=productAnchorIds(g.products);
const groups=freezerFormatGroups(g,ids);
test('28 distinct exact catalogue examples and six installation groups',()=>{
 assert.deepEqual(groups.map(g=>[g.id,g.items.length]),[['chest',6],['upright',5],['counter',3],['built-under',6],['column',2],['tall',6]]);
 const rows=groups.flatMap(g=>g.items);
 assert.equal(new Set(rows.map(r=>r.anchor)).size,28);
 for(const r of rows){const p=g.products[ids.indexOf(r.anchor)];assert.equal(p.name,r.name);assert.ok(p.uk_identifier);assert.ok(p.source);}
 assert.deepEqual(freezerFormatGroups({slug:'standalone-freezers-us'},[]),[]);
 // Additional future records can still appear in original guide without false classifications.
 assert.equal(freezerFormatGroups({...g,products:[...g.products,{name:'New undisclosed model'}]},[...ids,'new']).flatMap(x=>x.items).length,28);
});
test('body, niche, ranges, known/unknown furniture attachment and eligibility remain distinct',()=>{
 const lookup=name=>groups.flatMap(x=>x.items).find(r=>r.name.startsWith(name));
 assert.equal(lookup('Beko UFF4584W').body,'840 × 540 × 590');
 assert.ok(groups.find(x=>x.id==='counter').items.every(r=>r.niche===null&&r.hinge===null));
 assert.equal(lookup('Beko BSF4682').body,'818 × 595 × 545');
 assert.equal(lookup('Beko BSF4682').niche,null);assert.equal(lookup('Beko BSF4682').hinge,null);
 assert.equal(lookup('Bosch GUN21VFE0G').niche,'820 × 600 × 550');
 assert.equal(lookup('Liebherr SUFNd 365i').niche,'820–880 × 600 × 560');
 assert.equal(lookup('Liebherr IFNd 3924').niche,'874–890 × 560–570 × 550');
 assert.equal(lookup('Beko BFFD4577').niche,'1778–1788 × ≥560 × ≥555');
 assert.equal(lookup('Haier HAUN518EWK').niche,null);assert.equal(lookup('Haier HAUN518EWK').hinge,'Sliding');
 assert.equal(lookup('AEG TB7NA181ES').hinge,'Sliding');assert.equal(lookup('AEG NAB7N181EC').hinge,'Fixed / door-on-door');
 assert.equal(lookup('Bosch GSN36VWEPG').shopping,false);
 for(const group of groups.filter(x=>!x.integrated))assert.ok(group.items.every(r=>r.niche===null&&r.hinge===null));
});
test('fail closed when exact record, region, source or anchor changes; preserve reference if market held',()=>{
 for(const products of [g.products.slice(1),g.products.map((p,i)=>i===0?{...p,uk_identifier:undefined}:p),g.products.map((p,i)=>i===0?{...p,source:''}:p),[...g.products,g.products[0]]]){
  assert.throws(()=>freezerFormatGroups({...g,products},productAnchorIds(products)),/Missing or ambiguous/);
 }
 assert.throws(()=>freezerFormatGroups(g,[]),/Missing or ambiguous/);
 const held=g.products.map((p,i)=>i===0?{...p,marketOnly:'us'}:p);
 assert.equal(freezerFormatGroups({...g,products:held},productAnchorIds(held))[0].items[0].shopping,false);
});
