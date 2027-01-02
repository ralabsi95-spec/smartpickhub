import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ESPRESSO_COMPATIBILITY_SLUG,espressoCompatibilityRows} from '../src/data/espresso-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===ESPRESSO_COMPATIBILITY_SLUG),ids=productAnchorIds(g.products);
const rows=espressoCompatibilityRows(g,ids,guides),codes=parts=>parts.map(p=>p.code);
test('11 exact machine/bundle records and all eight regional basket cards target real published routes and anchors',()=>{
 assert.equal(rows.length,11);assert.equal(new Set(rows.map(r=>r.anchor)).size,11);
 const urls=new Set();
 for(const r of rows){
  assert.equal(r.anchor,ids[g.products.findIndex(p=>p.name===r.machine)]);
  for(const [market,parts] of [['US',r.USParts],['UK',r.UKParts]])for(const part of parts){
    const [path,anchor]=part.href.split('#');
    const slug=path.split('/')[2],catalogue=guides.find(g=>g.slug===slug);
    assert.equal(slug,market==='US'?'espresso-portafilters-and-prep-tools-us':'espresso-portafilters-and-prep-tools-uk-buying-guide');
    const p=catalogue.products[productAnchorIds(catalogue.products).indexOf(anchor)];
    assert.ok(p[market.toLowerCase()+'_identifier'].includes(part.code));assert.ok(p.source.includes(part.code.toLowerCase())||p.source.includes(part.code));
    assert.ok(p.name.includes('one-cup'));urls.add(part.href);
  }
 }
 assert.equal(urls.size,8);
 assert.deepEqual(espressoCompatibilityRows({slug:'other'},[],guides),[]);
});
test('regional explicit fit list, no assumed cross-market equivalence, no diameter matching',()=>{
 const row=(model)=>rows.find(r=>r.US===model);
 for(const model of ['BES450','BES500']){assert.deepEqual(codes(row(model).USParts),['SP0001518','SP0024834']);assert.deepEqual(codes(row(model).UKParts),['SP0024834']);}
 assert.deepEqual(codes(row('BES870').USParts),['SP0001519']);assert.deepEqual(codes(row('BES870').UKParts),['SP0001518','SP0001519']);
 assert.deepEqual(codes(row('BES876').USParts),['SP0001519']);assert.deepEqual(codes(row('BES876').UKParts),[]);
 assert.deepEqual(codes(row('BES881').USParts),['SP0001518','SP0001519']);assert.deepEqual(codes(row('BES881').UKParts),[]);
 assert.deepEqual(codes(row('BES985').USParts),['SP0016051']);assert.deepEqual(codes(row('BES920XL').UKParts),['SP0016051']);
 assert.equal(row('BEP501BTR1BNA1').UK,null);assert.deepEqual(codes(row('BEP501BTR1BNA1').USParts),['SP0024834']);
 assert.equal(row('BEP920BSS1BUS1').UK,null);assert.deepEqual(codes(row('BEP920BSS1BUS1').USParts),['SP0016051']);
 assert.ok(!rows.some(r=>/Lelit|Gaggia|De.Longhi/i.test(r.machine)));
});
test('fail closed if exact regional publication/part disappears; holds remain reference only',()=>{
 const us='espresso-portafilters-and-prep-tools-us';
 assert.throws(()=>espressoCompatibilityRows(g,ids,guides.filter(x=>x.slug!==us)),/Missing published regional/);
 const partial=guides.map(x=>x.slug===us?{...x,products:x.products.filter(p=>!p.name.includes('SP0024834'))}:x);
 assert.throws(()=>espressoCompatibilityRows(g,ids,partial),/Missing exact regional/);
 const held=guides.map(x=>x.slug===us?{...x,products:x.products.map(p=>p.name.includes('SP0024834')?{...p,marketOnly:'uk'}:p)}:x);
 assert.equal(espressoCompatibilityRows(g,ids,held).find(r=>r.US==='BES450').USParts[1].shopping,false);
});
