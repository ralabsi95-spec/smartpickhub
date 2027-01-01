import test from 'node:test';
import assert from 'node:assert/strict';
import { categoryFragment, categoryHref, readCategoryFragment, guideSearchText, matchesGuideSearch } from '../src/data/guide-navigation.mjs';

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
