import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getMarketShoppingChoices } from '../src/data/market-shopping.mjs';
import { productSafetyHold } from '../src/data/product-safety-holds.mjs';
const all = JSON.parse(fs.readFileSync(new URL('../src/data/products.json', import.meta.url))).guides;
const bySlug = slug => all.find(g => g.slug === slug);
const get = slug => getMarketShoppingChoices(bySlug(slug), all);

for (const guide of all) {
  const choices = getMarketShoppingChoices(guide, all);
  assert.deepEqual(choices.map(c => c.market), ['us','uk'], guide.slug);
  for (const c of choices) {
    assert.ok(c.identifier.trim(), guide.slug);
    if (c.kind === 'category') {
      assert.equal(c.productName, null);
      assert.equal(c.guideSlug, null);
      assert.ok(!/^[A-Z0-9]{10}$/.test(c.identifier));
    } else {
      const source = bySlug(c.guideSlug);
      assert.ok(source);
      assert.ok(source.products.some(p => p.name === c.productName && p[c.market + '_identifier'] === c.identifier));
      if (c.kind === 'paired') {
        assert.notEqual(source.slug, guide.slug);
        assert.equal(source.publicationStatus, 'published');
        assert.equal(source.editorialStatus, 'Approved for publication');
      }
    }
  }
}
const dual = get('air-fryers-us-uk');
assert.deepEqual(dual.map(c=>c.kind), ['current','current']);
const paired = get('coffee-grinders-us');
assert.equal(paired[1].guideSlug, 'coffee-grinders-uk-buying-guide');
assert.equal(paired[1].kind, 'paired');
const oldMixed = get('sewing-machines-uk-buying-guide');
assert.equal(oldMixed[0].guideSlug, 'sewing-machines-us');
const sumpPair = get('primary-sump-pumps-us');
assert.equal(sumpPair[1].kind,'paired');
assert.equal(sumpPair[1].guideSlug,'primary-sump-pumps-uk-buying-guide');
const ervUs = get('whole-house-erv-hrv-systems-us');
const mvhrUk = get('whole-house-mvhr-systems-uk');
assert.equal(ervUs[1].kind,'paired');
assert.equal(ervUs[1].guideSlug,'whole-house-mvhr-systems-uk');
assert.equal(mvhrUk[0].kind,'paired');
assert.equal(mvhrUk[0].guideSlug,'whole-house-erv-hrv-systems-us');
assert.match(ervUs[1].identifier,/499883/);
assert.match(mvhrUk[0].identifier,/FV-15VE1T/);
const unmatched = getMarketShoppingChoices(bySlug('primary-sump-pumps-us'), all.filter(g => g.slug !== 'primary-sump-pumps-uk-buying-guide'));
assert.equal(unmatched[1].kind,'category');
assert.equal(unmatched[1].identifier,'sump pump');
assert.equal(unmatched[1].installerCheck,true);
const mockGuide = {slug:'unreleased-widget-us', products:[{name:'US widget',us_identifier:'Widget US model'}]};
const draft = {slug:'unreleased-widget-uk-buying-guide',publicationStatus:'draft',editorialStatus:'Needs review',products:[{name:'Draft Widget UK',uk_identifier:'Widget UK model'}]};
assert.equal(getMarketShoppingChoices(mockGuide,[mockGuide,draft])[1].kind,'category');
console.log('Market shopping choices passed for ' + all.length + ' catalogue guides, including mixed, paired, unmatched, legacy and unpublished cases.');

const held = all.flatMap(g => g.products).find(p => p.name === 'Branch Ergonomic Chair standard US');
assert.ok(held?.us_identifier, 'original affiliate identifier retained');
assert.ok(productSafetyHold(held)?.source.includes('cpsc.gov'));
assert.equal(productSafetyHold({name:'Branch Ergonomic Chair Pro'}), null, 'do not widen recall scope');
const alternatives = getMarketShoppingChoices({slug:'mock-us-uk',products:[held,{name:'Documented US alternative',us_identifier:'safe alternative US'},{name:'UK alternative',uk_identifier:'UK alternative'}]}, []);
assert.equal(alternatives[0].productName, 'Documented US alternative');
for (const g of all) {
  const selected = getMarketShoppingChoices(g, all);
  assert.ok(selected.every(c => c.productName !== held.name), 'held product never selected in quick actions');
}

import { getDecisionBrief, decisionBriefSlugs } from '../src/data/decision-briefs.mjs';
for(const slug of decisionBriefSlugs){
  const guide=bySlug(slug);assert.ok(guide, slug);
  const choices=getDecisionBrief(guide);
  assert.ok(choices.length>=2 && choices.length<=3, slug);
  for(const choice of choices){assert.ok(guide.products.some(p=>p.name===choice.model&&p.source===choice.source),slug);assert.ok(choice.source.startsWith('https://'));assert.equal(productSafetyHold({name:choice.model}),null);}
}

for (const name of ['GE GFQ14ESSNWW 2.4 cu ft washer condenser dryer combo','Haier HLC1700AXS 2.0 cu ft washer condenser dryer']) {
 const p = bySlug('washer-dryers-us').products.find(x=>x.name===name);
 assert.ok(p?.us_identifier); assert.equal(productSafetyHold(p)?.kind,'availability');
 assert.ok(get('washer-dryers-us').every(x=>x.productName!==name));
}
