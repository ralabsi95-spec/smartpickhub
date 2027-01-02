import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {TABLET_COMPATIBILITY_SLUG,tabletCompatibilityRows} from '../src/data/tablet-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const g=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===TABLET_COMPATIBILITY_SLUG);
const ids=productAnchorIds(g.products),rows=tabletCompatibilityRows(g,ids);
test('eight exact tablet records and nine unique accessory records link to real anchors',()=>{
 assert.equal(rows.length,8);
 const acc=new Set();for(const row of rows){
  assert.equal(row.anchor,ids[g.products.findIndex(p=>p.name===row.tablet)]);
  for(const part of [row.keyboardRecord,row.penRecord].filter(Boolean)){
    const p=g.products.findIndex(p=>p.name===part.name);
    assert.equal(part.anchor,ids[p]);acc.add(part.name);
    assert.ok(g.products[p].us_identifier.endsWith(' '+part.US));assert.ok(g.products[p].uk_identifier.endsWith(' '+part.UK));
  }
 }
 assert.equal(acc.size,9);
 assert.deepEqual(tabletCompatibilityRows({slug:'other'},[]),[]);
});
test('regional code order and correct pairings; an unlisted accessory is not incompatibility',()=>{
 const [pro,air,a16,mini,s10,s11,s12,ultra]=rows;
 assert.deepEqual([pro.keyboardRecord.US,pro.keyboardRecord.UK],['MWR53LL/A','MWR53B/A']);
 assert.deepEqual([air.keyboardRecord.US,air.keyboardRecord.UK],['MGYX4LL/A','MGYX4B/A']);
 assert.deepEqual([a16.keyboardRecord.US,a16.keyboardRecord.UK],['MQDP3LL/A','MQDP3B/A']);
 assert.deepEqual([a16.penRecord.US,a16.penRecord.UK],['MUWA3AM/A','MUWA3ZM/A']);
 assert.equal(mini.keyboardRecord,null);assert.match(mini.keyboardDetail,/No exact keyboard cover/);
 assert.equal(mini.penRecord.US,'MX2D3AM/A');
 assert.deepEqual([s10,s11,s12,ultra].map(r=>r.keyboardRecord.US),['EF-DX725UWEGUJ','EF-DX730UBEGUJ','EF-DX840UBEGUJ','EF-DX935USEGUJ']);
 assert.deepEqual([s10,s11,s12,ultra].map(r=>r.keyboardRecord.UK),['EF-DX725BWEGGB','EF-DX730BBEGGB','EF-DX840BBEGGB','EF-DX935BSEGGB']);
 for(const row of [s10,s11,s12,ultra]){assert.equal(row.penRecord,null);assert.match(row.penDetail,/included in manufacturer-described package/);}
 assert.match(s12.keyboardDetail,/no trackpad/);
 assert.equal(s10.keyboardRecord.usShopping,false);assert.equal(s10.keyboardRecord.ukShopping,true);
 assert.match(s11.keyboardDetail,/6.1.1/);assert.match(s12.keyboardDetail,/8.0/);assert.match(ultra.keyboardDetail,/older UK store copy/);
});
test('missing exact records or regional evidence fail closed; hold does not invent purchase offer',()=>{
 assert.throws(()=>tabletCompatibilityRows({...g,products:g.products.slice(0,8)},ids),/Missing exact/);
 const held={...g,products:g.products.map(p=>p.name===rows[0].keyboard?{...p,marketOnly:'us'}:p)};
 assert.equal(tabletCompatibilityRows(held,ids)[0].keyboardRecord.ukShopping,false);
 assert.equal(tabletCompatibilityRows(held,ids)[0].keyboardRecord.usShopping,true);
});
