import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {SHAVER_COMPATIBILITY_SLUGS,shaverCompatibilityRows} from '../src/data/shaver-compatibility.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
import {eligibleMarketplaceIdentifier,regionalMarketplaceHold} from '../src/data/marketplace-eligibility.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const uk=guides.find(g=>g.slug==='electric-shavers-uk-buying-guide'),us=guides.find(g=>g.slug==='electric-shavers-us');
const rows=g=>shaverCompatibilityRows(g,productAnchorIds(g.products));
const codes=(g,m)=>rows(g).find(r=>r.model===m).parts.map(p=>p.code);
test('exact anchors and local product identities, no routes added',()=>{
 assert.deepEqual(SHAVER_COMPATIBILITY_SLUGS,[uk.slug,us.slug]);
 assert.deepEqual(shaverCompatibilityRows({slug:'other'},[]),[]);
 for(const [g,count,partsCount,market] of [[uk,8,5,'uk'],[us,11,6,'us']]){
  const ids=productAnchorIds(g.products),actual=rows(g),parts=new Set();
  assert.equal(actual.length,count);
  assert.equal(new Set(actual.map(r=>r.anchor)).size,count);
  for(const r of actual){
   assert.equal(g.products[ids.indexOf(r.anchor)].name,r.name);
   for(const p of r.parts){
    const product=g.products[ids.indexOf(p.anchor)];
    assert.equal(product.name,p.name);assert.ok(product[market+'_identifier'].includes(p.code));assert.ok(product.source);
    parts.add(p.anchor);
   }
  }
  assert.equal(parts.size,partsCount);
 }
});
test('exact manufacturer-listed pairs and explicit omissions, no series assumptions',()=>{
 for(const [m,c] of [['52-N1200s',['54B']],['72-G7200cc',['74S']],['9610s',['96M']],['8517s',['83M']],['S1142/00',['SH30/50']],['S3144/00',['SH30/50']],['X9000/30',[]],['ES-LV97',[]]]) assert.deepEqual(codes(uk,m),c);
 for(const [m,c] of [['S5880/81',['SH71/52']],['S9987/85',['SH91/52','CC12/52']],['9597cc',['94M']],['ES-LV67-K',[]],['ES-LT67-A',['WES9068PC']],['8567cc',['83M']],['S7887/82',['SH71/52']],['ES-LV97-K',[]],['S791/98',['SH91/52']],['7085cc',[]],['ES-LS9A-K',[]]]) assert.deepEqual(codes(us,m),c);
 assert.ok(rows(us).find(r=>r.model==='S9987/85').parts[1].type.includes('not a cutting part'));
 assert.ok(!rows(us).some(r=>r.parts.some(p=>p.code==='WES9032PC'||p.code==='SH50/52')));
});
test('fail closed on stale name, wrong market, duplicate record or mismatched anchor; shopping holds stay reference only',()=>{
 const names=us.products.map(p=>p.name);
 const index=names.indexOf('Philips Norelco SH71/52 replacement shaving heads');
 for(const products of [us.products.filter((p,i)=>i!==index),us.products.map((p,i)=>i===index?{...p,us_identifier:undefined}:p),[...us.products,us.products[index]]]){
  assert.throws(()=>rows({...us,products}),/Missing or ambiguous/);
 }
 assert.throws(()=>shaverCompatibilityRows(us,[]),/Missing or ambiguous/);
 const held={...us,products:us.products.map((p,i)=>i===index?{...p,marketOnly:'uk'}:p)};
 assert.equal(rows(held).find(r=>r.model==='S5880/81').parts[0].shopping,false);
});

test('three historical ARC5 PC references preserve stored identifiers but pause only shopping',()=>{
 for(const suffix of ['WES9173PC','WES9170PC','WES9032PC']){
  const p=us.products.find(x=>x.name.includes(suffix));
  assert.ok(p?.us_identifier.includes(suffix));
  assert.equal(eligibleMarketplaceIdentifier(p,'us'),undefined);
  assert.equal(regionalMarketplaceHold(p,'us')?.kind,'unverified');
  assert.equal(regionalMarketplaceHold(p,'uk'),null);
  assert.ok(!rows(us).some(r=>r.parts.some(x=>x.code===suffix)));
 }
 assert.ok(eligibleMarketplaceIdentifier(us.products.find(x=>x.name.includes('WES9068PC')),'us'));
});
