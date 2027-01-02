import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { AIR_FRYER_PARTS_SLUG, ownerPartRows, matchesOwnerPart, isOwnerPartEligible } from '../src/data/air-fryer-owner-parts.mjs';
import { eligibleMarketplaceIdentifier } from '../src/data/marketplace-eligibility.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';
const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8')).guides.find(g=>g.slug===AIR_FRYER_PARTS_SLUG);
const ids=productAnchorIds(guide.products);
const rows=ownerPartRows(guide,ids);
test('14 regional owner parts resolve to exact source, local identifier and unique card anchor',()=>{
  assert.equal(rows.length,14);assert.equal(new Set(rows.map(r=>r.anchor)).size,14);
  for(const row of rows){
    const i=guide.products.findIndex(p=>p.name===row.name);
    assert.equal(row.source,guide.products[i].source);assert.equal(row.anchor,ids[i]);
    assert.equal(guide.products[i].marketOnly,row.market.toLowerCase());
    assert.ok(eligibleMarketplaceIdentifier(guide.products[i],row.market.toLowerCase()));
  }
  assert.deepEqual(ownerPartRows({slug:'another-guide'},[]),[]);
  assert.throws(()=>ownerPartRows({...guide,products:[]},[]),/Missing exact regional/);
});
test('exact model groups retain left/right and differing tray shapes, never mix markets',()=>{
  const parts=(market,model)=>rows.filter(r=>matchesOwnerPart(r,market,model)).map(r=>r.part);
  assert.deepEqual(parts('UK','af400uk'),['4412CY400EUUK','4413CY400EUUK']);
  assert.deepEqual(parts('UK','sl400uk'),['4797CY400EUK','4798CY400EUK','4799CY400EUK']);
  assert.deepEqual(parts('UK','sl451uk'),['4798CY400EUK','4799CY400EUK']);
  assert.deepEqual(parts('US','dz550'),['100JN550','101JN550','102JN550']);
  assert.deepEqual(parts('US','dz071'),['133HG070','270CY070','131HG070']);
  assert.deepEqual(parts('US','sl451uk'),[]);
  assert.equal(parts('UK','').length,6);assert.equal(parts('US','').length,8);
  assert.equal(parts('','').length,14);
});

test('regional/global lifecycle holds are never treated as shopping-eligible in an owner shortlist',()=>{
  const data=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8'));
  const product=data.guides.flatMap(g=>g.products).find(p=>p.name==='Epson EF-21G Mini Laser Projector');
  assert.ok(product?.us_identifier && product?.uk_identifier);
  assert.equal(isOwnerPartEligible(product,'US'),false);
  assert.equal(isOwnerPartEligible(product,'UK'),true);
  assert.equal(isOwnerPartEligible(product,'EU'),false);
});
