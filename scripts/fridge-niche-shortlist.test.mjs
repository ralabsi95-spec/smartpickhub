import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FRIDGE_SHORTLIST_SLUG, fridgeShortlistRows, matchesFridgeShortlist, nicheFamilies } from '../src/data/fridge-niche-shortlist.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';

const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8')).guides.find(g=>g.slug===FRIDGE_SHORTLIST_SLUG);
const ids=productAnchorIds(guide.products);
const rows=fridgeShortlistRows(guide,ids);

test('all 17 examples match exact catalogue models, source and existing unique card anchors',()=>{
  assert.equal(rows.length,17);
  assert.equal(new Set(rows.map(r=>r.anchor)).size,17);
  for(const row of rows) {
    const i=guide.products.findIndex(p=>p.name===row.name);
    assert.ok(i>=0);
    assert.equal(row.source,guide.products[i].source);
    assert.equal(row.anchor,ids[i]);
    assert.ok(nicheFamilies.some(f=>f.id===row.niche));
    assert.ok(['fixed','sliding'].includes(row.hinge));
  }
  assert.deepEqual(fridgeShortlistRows({slug:'other'},[]),[]);
  assert.throws(()=>fridgeShortlistRows({...guide,products:[]},[]),/Missing exact UK/);
});

test('paired fixed/sliding models share documented niche and litres, not a fit guarantee',()=>{
  const find=code=>rows.find(r=>r.name.includes(code));
  for(const [a,b] of [['KIN86NFE0G','KIN86NSE0G'],['KIN85NFE0G','KIN85NSE0G'],['KIN86VFE0G','KIN86VSE0G'],['KI7851FE0G','KI7851SE0G'],['KI96NVFD0G','KI96NNSE0']]){
    assert.equal(find(a).hinge,'fixed');assert.equal(find(b).hinge,'sliding');
    for(const field of ['niche','fresh','frozen']) assert.equal(find(a)[field],find(b)[field]);
  }
  assert.equal(find('ICBNdi 5163').fresh,104.1);
  assert.equal(find('ICBNdi 5163').chill,71.2);
});

test('filters match documentation groups, intersect and reset',()=>{
  const count=(n,h)=>rows.filter(r=>matchesFridgeShortlist(r,n,h)).length;
  assert.equal(count('',''),17);
  assert.equal(count('1775','fixed'),4);
  assert.equal(count('1775','sliding'),4);
  assert.equal(count('1780','fixed'),0);
  assert.equal(count('1780','sliding'),3);
  assert.equal(count('1940','sliding'),1);
});
