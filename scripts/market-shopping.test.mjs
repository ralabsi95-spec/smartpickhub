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

// Regional eligibility must preserve original IDs and the opposite documented
// marketplace, while preserving the former all-market legacy/recall holds.
import { eligibleMarketplaceIdentifier, regionalMarketplaceHold, productRegionalHolds, marketplaceDescription, hasRegionalMarketplaceHold } from '../src/data/marketplace-eligibility.mjs';
const projectorGuide = bySlug('portable-projectors-us-uk');
const ef21 = projectorGuide.products.find(p => p.name === 'Epson EF-21G Mini Laser Projector');
const ef30 = projectorGuide.products.find(p => p.name === 'Epson EF-30 Smart Personal Projector');
const fh02 = projectorGuide.products.find(p => p.name === 'Epson CO-FH02 Full HD Smart Projector');
assert.equal(ef21.us_identifier,'Epson EpiqVision Mini EF21 Laser Projector');
assert.equal(ef21.uk_identifier,'Epson EF-21G');
assert.equal(ef30.us_identifier,'Epson EF-30 Smart Personal Projector');
assert.equal(ef30.uk_identifier,'Epson EF-30 Smart Personal Projector');
assert.equal(productSafetyHold(ef21),null);
assert.equal(productSafetyHold(ef30),null);
assert.equal(eligibleMarketplaceIdentifier(ef21,'us'),undefined);
assert.equal(eligibleMarketplaceIdentifier(ef21,'uk'),ef21.uk_identifier);
assert.equal(regionalMarketplaceHold(ef21,'us').kind,'discontinued');
assert.equal(regionalMarketplaceHold(ef21,'uk'),null);
assert.deepEqual(regionalMarketplaceHold(ef21,'us').sources.map(s=>new URL(s.url).pathname.split('/').pop()),['V11HB35320','V11HB35020']);
assert.equal(eligibleMarketplaceIdentifier(ef30,'us'),ef30.us_identifier);
assert.equal(eligibleMarketplaceIdentifier(ef30,'uk'),undefined);
assert.equal(regionalMarketplaceHold(ef30,'uk').kind,'unverified');
assert.ok(regionalMarketplaceHold(ef30,'uk').sources[0].url.endsWith('/V11HC43920'));
assert.equal(regionalMarketplaceHold(ef30,'us'),null);
assert.equal(eligibleMarketplaceIdentifier(fh02,'us'),fh02.us_identifier);
assert.equal(eligibleMarketplaceIdentifier(fh02,'uk'),fh02.uk_identifier);
assert.equal(fh02.sourceNote.includes('V11HA85020'),true);
assert.equal(fh02.sourceNote.includes('V11HA85040'),true);
assert.ok(projectorGuide.decisionSections.some(s=>s.reference?.url.endsWith('/V11HA85020')));
assert.equal(hasRegionalMarketplaceHold(fh02),false);
for (const p of [ef21,ef30]) {
  assert.equal(productRegionalHolds(p).length,1);
  assert.ok(marketplaceDescription(p).includes(productRegionalHolds(p)[0].notice));
  assert.ok(hasRegionalMarketplaceHold(p));
}
// Do not broaden the exact lifecycle hold to other names or suffixes.
assert.equal(regionalMarketplaceHold({name:'Epson EF-21W Mini Laser Projector'},'us'),null);
const mock = getMarketShoppingChoices({slug:'mock-us-uk', products:[ef21,ef30,fh02]},[]);
assert.deepEqual(mock.map(c=>[c.market,c.productName,c.identifier]),[['us',ef30.name,ef30.us_identifier],['uk',ef21.name,ef21.uk_identifier]]);
assert.ok(get('portable-projectors-us-uk').every(c => !(c.market==='us' && c.productName===ef21.name) && !(c.market==='uk' && c.productName===ef30.name)));
const alternate = getMarketShoppingChoices({slug:'mock-us-uk',products:[ef21]},[]);
assert.equal(alternate[0].kind,'category');
assert.equal(alternate[1].productName,ef21.name);
for (const name of ['GE APFA08YBMW 5,300 SACC','GE APHS08WWF 8,000 DOE SACC']) {
  const p = bySlug('portable-air-conditioners-us').products.find(p => p.name === name);
  assert.ok(p.us_identifier);
  assert.equal(p.uk_identifier,undefined);
  assert.equal(productSafetyHold(p).kind,'availability');
  assert.match(productSafetyHold(p).source,/geappliances\.com/);
  assert.equal(eligibleMarketplaceIdentifier(p,'us'),undefined);
  assert.equal(eligibleMarketplaceIdentifier(p,'uk'),undefined);
  assert.equal(productRegionalHolds(p).length,0);
  assert.ok(get('portable-air-conditioners-us').every(choice=>choice.productName!==p.name));
}
for (const p of [held,...bySlug('washer-dryers-us').products.filter(p=>productSafetyHold(p))]) {
  assert.equal(eligibleMarketplaceIdentifier(p,'us'),undefined);
  assert.equal(eligibleMarketplaceIdentifier(p,'uk'),undefined);
  assert.equal(marketplaceDescription(p),productSafetyHold(p).notice);
  assert.equal(productRegionalHolds(p).length,0);
}
for (const guide of all) {
  for (const product of guide.products) {
    if (productSafetyHold(product) || hasRegionalMarketplaceHold(product)) continue;
    for (const market of ['us','uk']) {
      assert.equal(eligibleMarketplaceIdentifier(product,market),product[market+'_identifier'] || undefined,guide.slug+' '+product.name);
    }
  }
}
console.log('Exact regional and US-only lifecycle holds preserve identifiers, surviving market links, descriptions and global-hold semantics.');

// Conflicting exact storefront/support records pause only affected US recommendations.
const dockGuide = bySlug('thunderbolt-usb-c-docking-stations-us-uk');
const dock = dockGuide.products.find(p=>p.name==='Kensington SD5780T Thunderbolt 4 Dock');
const iceGuide = bySlug('countertop-ice-makers-us-uk');
const opal = iceGuide.products.find(p=>p.name==='GE Profile Opal 2.0 Ultra XPIO13SWSS');
const filter = iceGuide.products.find(p=>p.name==='GE Profile Opal P4INKFILTR carbon filter');
for (const [guide, product] of [[dockGuide,dock],[iceGuide,opal]]) {
  const hold = regionalMarketplaceHold(product,'us');
  assert.equal(hold.kind,'unverified');
  assert.equal(hold.sources.length,2);
  assert.equal(hold.sources[0].url,product.source);
  assert.equal(productRegionalHolds(product).length,1);
  assert.equal(regionalMarketplaceHold(product,'uk'),null);
  assert.equal(productSafetyHold(product),null);
  assert.equal(eligibleMarketplaceIdentifier(product,'us'),undefined);
  assert.ok(marketplaceDescription(product).includes(hold.notice));
  assert.ok(get(guide.slug).every(c=>c.market!=='us' || c.productName!==product.name));
  assert.ok(get(guide.slug).some(c=>c.market==='us' && c.kind==='current' && c.productName!==product.name));
}
assert.equal(dock.us_identifier,'Kensington SD5780T Thunderbolt 4 Dock');
assert.equal(eligibleMarketplaceIdentifier(dock,'uk'),dock.uk_identifier);
assert.ok(dock.sourceNote.includes('one host-facing and two downstream'));
assert.ok(dock.sourceNote.includes('2026-12-31'));
assert.match(regionalMarketplaceHold(dock,'us').sources[1].url,/k33040na/);
assert.equal(opal.us_identifier,'GE Profile Opal 2.0 Ultra XPIO13SWSS nugget ice maker side tank US');
assert.equal(opal.uk_identifier,undefined);
assert.equal(eligibleMarketplaceIdentifier(opal,'uk'),undefined);
assert.equal(regionalMarketplaceHold(opal,'us').sources[1].url,'https://products.geappliances.com/appliance/gea-specs/XPIO13SWSS/parts');
assert.equal(eligibleMarketplaceIdentifier(filter,'us'),filter.us_identifier);
assert.equal(hasRegionalMarketplaceHold(filter),false);
assert.equal(regionalMarketplaceHold({name:'Kensington SD5760T Thunderbolt 4 Dock'},'us'),null);
assert.equal(regionalMarketplaceHold({name:'GE Profile Opal 2.0 Ultra XPIO13SCSS'},'us'),null);

// Scoped exact lifecycle discoveries from cohort 291: preserve raw IDs and
// nonaffected regional choices, never call technical availability a recall.
const catalogPart=(slug,name)=>bySlug(slug).products.find(p=>p.name===name);
const cohort291=[
  ['best-wet-dry-floor-cleaners-us','BISSELL CrossWave OmniForce 3882','us','unverified'],
  ['robot-vacuum-mops-us-uk','Roborock Saros 10R Robot Vacuum','uk','unverified'],
  ['electric-kettles-uk-buying-guide','Bosch Styline TWK86103GB','uk','unverified'],
  ['induction-hobs-uk-buying-guide','Bosch PIB375FB1E 30cm domino induction hob','uk','unverified'],
  ['gaming-monitors-us-uk','LG UltraGear 34GN850-B 34 inch ultrawide','us','discontinued'],
  ['gaming-monitors-us-uk','LG UltraGear 34GN850-B 34 inch ultrawide','uk','unverified']
];
for(const [slug,name,market,kind] of cohort291){
  const p=catalogPart(slug,name);assert.ok(p[market+'_identifier']);
  const h=regionalMarketplaceHold(p,market);assert.equal(h.kind,kind);assert.equal(productSafetyHold(p),null);
  assert.ok(h.sources.every(s=>s.url.startsWith('https://')));
  assert.equal(eligibleMarketplaceIdentifier(p,market),undefined);
  assert.ok(marketplaceDescription(p).includes(h.notice));
  assert.ok(get(slug).every(c=>c.market!==market||c.productName!==name));
  assert.ok(get(slug).some(c=>c.market===market && c.productName!==name));
}
const saros=catalogPart('robot-vacuum-mops-us-uk','Roborock Saros 10R Robot Vacuum');
assert.equal(eligibleMarketplaceIdentifier(saros,'us'),saros.us_identifier);
assert.equal(regionalMarketplaceHold({name:'Roborock Saros 10 Robot Vacuum'},'uk'),null);
const lg=catalogPart('gaming-monitors-us-uk','LG UltraGear 34GN850-B 34 inch ultrawide');
assert.equal(productRegionalHolds(lg).length,2);assert.equal(regionalMarketplaceHold({name:'LG 34GN850P-B'},'uk'),null);
const sony=catalogPart('noise-cancelling-headphones-us-uk','Sony ULT WEAR Wireless Noise Cancelling Headphones');
assert.equal(productRegionalHolds(sony).length,0);assert.equal(productSafetyHold(sony),null);
assert.ok(sony.sourceNote.includes('00347413')&&sony.sourceNote.includes('00349835'));
assert.ok(sony.cons.some(t=>t.includes('serial- and colour-specific')));
console.log('Cohort 291 exact regional lifecycle and serial-program fixtures passed.');

// Cohort 294 exact UK lifecycle hold; retain the older model for existing owners.
const oldFreezer=catalogPart('standalone-freezers-uk-buying-guide','Bosch GSN36VWEPG');
assert.equal(oldFreezer.uk_identifier,'Bosch GSN36VWEPG 242L upright freezer UK');
const freezerHold=regionalMarketplaceHold(oldFreezer,'uk');
assert.equal(freezerHold.kind,'unverified');
assert.equal(freezerHold.sources.length,2);
assert.equal(productSafetyHold(oldFreezer),null);
assert.equal(eligibleMarketplaceIdentifier(oldFreezer,'uk'),undefined);
assert.ok(get('standalone-freezers-uk-buying-guide').every(c=>c.productName!==oldFreezer.name));
for (const name of ['Bosch GSN29VWEVG 200L upright freezer','NEFF GI7815CE0G tall built-in freezer','Bosch GIV21AFE0 96L built-in freezer']){
 const p=catalogPart('standalone-freezers-uk-buying-guide',name);
 assert.equal(eligibleMarketplaceIdentifier(p,'uk'),p.uk_identifier);
 assert.equal(regionalMarketplaceHold(p,'uk'),null);
}

// Exact maker-direct-only UK workstand; preserve raw ID and source while pausing affiliate CTA.
const ownStand=catalogPart('bicycle-repair-stands-us-uk','Decathlon Bike Workstand 500 8891344 (UK)');
assert.ok(ownStand.uk_identifier);
assert.equal(regionalMarketplaceHold(ownStand,'uk').kind,'unverified');
assert.equal(eligibleMarketplaceIdentifier(ownStand,'uk'),undefined);
assert.equal(productSafetyHold(ownStand),null);
assert.ok(get('bicycle-repair-stands-us-uk').every(c=>c.productName!==ownStand.name));
const eup=catalogPart('bicycle-repair-stands-us-uk','Topeak PrepStand eUP Pro TW031');
for(const m of ['us','uk'])assert.equal(eligibleMarketplaceIdentifier(eup,m),eup[m+'_identifier']);

// Historical exact UK label printer only: current documented US C6500P survives.
const widePeel=catalogPart('colour-product-label-printers-us-uk','Epson ColorWorks CW-C6500P gloss peel present printer');
assert.equal(widePeel.uk_identifier,'Epson ColorWorks CW-C6500Pe BK peel present printer UK');
assert.equal(regionalMarketplaceHold(widePeel,'uk').kind,'discontinued');
assert.equal(eligibleMarketplaceIdentifier(widePeel,'uk'),undefined);
assert.equal(eligibleMarketplaceIdentifier(widePeel,'us'),widePeel.us_identifier);
assert.equal(productSafetyHold(widePeel),null);
assert.ok(get('colour-product-label-printers-us-uk').every(c=>c.market!=='uk'||c.productName!==widePeel.name));

// Cohort316 exact UK new-unit holds preserve older dishwasher records without
// conflating a distinct newer model or asserting a recall.
for(const name of ['Bosch SMV6ZCX01G Series 6 integrated dishwasher','Miele G 7185 SCVi XXL AutoDos integrated dishwasher']){
 const p=catalogPart('dishwashers-uk-buying-guide',name);
 assert.ok(p.uk_identifier);
 assert.equal(regionalMarketplaceHold(p,'uk')?.kind,'unverified');
 assert.equal(regionalMarketplaceHold(p,'us'),null);
 assert.equal(productSafetyHold(p),null);
 assert.equal(eligibleMarketplaceIdentifier(p,'uk'),undefined);
 assert.ok(marketplaceDescription(p).includes(regionalMarketplaceHold(p,'uk').notice));
 assert.ok(get('dishwashers-uk-buying-guide').every(c=>c.productName!==name));
}
for(const name of ['Bosch SMV6ZCX10G Series 6 integrated TimeLight dishwasher','Miele G 7655 SCVi XXL AutoDos 12423980 integrated dishwasher']){
 const p=catalogPart('dishwashers-uk-buying-guide',name);
 assert.equal(eligibleMarketplaceIdentifier(p,'uk'),p.uk_identifier);
 assert.equal(regionalMarketplaceHold(p,'uk'),null);
}

// C357 retired exact XS2000 2TB; identifiers retained, current alternatives unaffected.
const xs2000=catalogPart('portable-ssd-external-storage-us-uk','Kingston XS2000 Portable SSD');
for(const market of ['us','uk']){
 assert.equal(xs2000[market+'_identifier'],'Kingston XS2000 Portable SSD 2TB');
 assert.equal(regionalMarketplaceHold(xs2000,market).kind,'discontinued');
 assert.equal(eligibleMarketplaceIdentifier(xs2000,market),undefined);
 assert.ok(get('portable-ssd-external-storage-us-uk').every(c=>c.market!==market||c.productName!==xs2000.name));
 assert.ok(get('portable-ssd-external-storage-us-uk').some(c=>c.market===market&&c.productName!==xs2000.name));
}
assert.equal(productSafetyHold(xs2000),null);
assert.equal(regionalMarketplaceHold({name:'Kingston XS1000 Portable SSD'},'us'),null);
