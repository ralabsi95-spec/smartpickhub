import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { categoryFragment, categoryHref, readCategoryFragment, guideSearchText, matchesGuideSearch, legacyProductAnchor, productAnchorIds } from '../src/data/guide-navigation.mjs';

test('category deep link uses a fragment and the existing guide index; ampersand/plus round trip', () => {
  const category = 'Coffee & Kitchen + Home';
  const hash = categoryFragment(category);
  assert.equal(categoryHref(category), '/guides/' + hash);
  assert.equal(new URL(categoryHref(category), 'https://smartpickhub.net').pathname, '/guides/');
  assert.equal(new URL(categoryHref(category), 'https://smartpickhub.net').search, '');
  assert.equal(readCategoryFragment(hash, [category, 'Other']), category);
  assert.equal(categoryHref(''), '/guides/');
});
test('malformed and unrecognised category hashes fall back to all guides', () => {
  for (const hash of ['', '#category=%', '#category=wrong', '#other=', '#category=%3Cscript%3E']) {
    assert.equal(readCategoryFragment(hash, ['Travel Essentials']), '');
  }
});
test('discovery searches include title, summary, category and exact product model names', () => {
  const text = guideSearchText({ title:'Travel Coffee Mugs', category:'Travel Essentials', summary:'Compare hot-drink lids.', products:[{name:'Contigo West Loop AUTOSEAL',us_identifier:'Contigo 2173387 16 oz'},{name:'Hydro Flask Flex Sip'}] });
  for (const query of ['coffee travel', 'autoseal 2173387', 'flex sip hydro', 'travel essentials', 'hot drink', 'contigo']) assert.equal(matchesGuideSearch(text,query),true,query);
  assert.equal(matchesGuideSearch(text,'television'),false);
  assert.equal(matchesGuideSearch(text,'coffee television'),false);
  assert.equal(matchesGuideSearch(text,''),true);
});
test('punctuation and diacritics are normalized and whitespace is safe', () => {
  const text=guideSearchText({title:'Kärcher Wi-Fi USB-C 4×6'});
  for (const query of ['karcher wifi','usb c','usbc','4x6','4 6']) assert.equal(matchesGuideSearch(text,query),true,query);
  assert.equal(matchesGuideSearch(text,'  '),true);
});

test('product anchors preserve legacy identity and distinguish plus-name collisions', () => {
  const products = [{name:'Polaroid Now Generation 3'}, {name:'Polaroid Now+ Generation 3'}, {name:'Polaroid Now Generation 3-2'}];
  assert.deepEqual(productAnchorIds(products), ['product-polaroid-now-generation-3','product-polaroid-now-generation-3-3','product-polaroid-now-generation-3-2']);
  assert.deepEqual(productAnchorIds(products.slice(0,2)), ['product-polaroid-now-generation-3','product-polaroid-now-generation-3-2']);
  assert.equal(productAnchorIds([{name:'reviews'}])[0], 'product-reviews-2');
  assert.deepEqual(productAnchorIds([{name:'RØDE PSA1 microphone boom arm'},{name:'RØDE PSA1+ microphone boom arm'}]), ['product-r-de-psa1-microphone-boom-arm','product-r-de-psa1-microphone-boom-arm-2']);
});
test('every catalogue guide has unique product anchors and preserves its first unreserved legacy target', () => {
  const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8'));
  for(const guide of guides) {
    const ids=productAnchorIds(guide.products);
    assert.equal(ids.length,new Set(ids).size,guide.slug);
    const reserved=new Set(['product-reviews','product-reviews-title','product-comparison']);
    for(const [i, product] of guide.products.entries()) {
      const legacy=legacyProductAnchor(product.name);
      if(!reserved.has(legacy)) assert.equal(ids[i],legacy,guide.slug + ' ' + product.name);
      reserved.add(legacy);
    }
  }
});
