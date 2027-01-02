import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {guideRelevanceData,orderGuideMatches} from '../src/data/guide-search-relevance.mjs';
import {guideSearchText,matchesGuideSearch} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const cards=guides.map((g,index)=>({slug:g.slug,category:g.category,index,search:guideSearchText(g),...guideRelevanceData(g)}));
const matching=(q,category='')=>cards.filter(c=>matchesGuideSearch(c.search,q)&&(!category||c.category===category));
const order=(q,cat='')=>orderGuideMatches(matching(q,cat),q).map(c=>c.slug);
test('actual catalogue: exact topic and product code outrank incidental substring or subtitle',()=>{
 const assertAhead=(query,strong,weak)=>{const ranked=order(query);assert.ok(ranked.includes(strong));assert.ok(ranked.includes(weak));assert.ok(ranked.indexOf(strong)<ranked.indexOf(weak),query);};
 assertAhead('tablet','tablets-for-work-study-us-uk','webcams-video-calls-streaming-us-uk');
 assertAhead('tablet','tablets-for-work-study-us-uk','desktop-tablet-stands-us-uk');
 assertAhead('printer','home-printers-us-uk','monitor-colour-calibrators-us-uk');
 // Previously the noise-cancelling guide matched DAC only through the
 // compacted phrase "wired accessories"; its accurate updated summary
 // no longer contains that accidental substring.
 const dacResults=order('headphone dac');
 assert.equal(dacResults[0],'headphone-dac-amplifiers-us-uk');
 assert.ok(!dacResults.includes('noise-cancelling-headphones-us-uk'));
 assertAhead('headphone','noise-cancelling-headphones-us-uk','headphone-dac-amplifiers-us-uk');
 assertAhead('headphone','noise-cancelling-headphones-us-uk','desktop-computer-speakers-us-uk');
 assertAhead('dac','headphone-dac-amplifiers-us-uk','dash-cams-us-uk');
 assertAhead('24C','document-file-organizers-us-uk','ice-coolers-us');
 assertAhead('S11','tablets-for-work-study-us-uk','thunderbolt-usb-c-docking-stations-us-uk');
 assertAhead('USB hub','usb-data-hubs-us-uk','4k-usb-c-monitors-home-office-us-uk');
});
test('order changes only existing matches, keeps stable ties, restores original ordering on clear',()=>{
 for(const q of ['tablet','printer','usb hub','headphone dac','24C','S11','a16','karcher','BES920XL','EF-DX725BWEGGB','   ','🧪','doesnotmatch_x927']){
  const subset=matching(q),ranked=orderGuideMatches(subset,q);
  assert.equal(ranked.length,subset.length);assert.deepEqual(new Set(ranked.map(c=>c.slug)),new Set(subset.map(c=>c.slug)));
  assert.deepEqual(subset.map(c=>c.index),subset.map(c=>c.index).sort((a,b)=>a-b));
  assert.deepEqual(orderGuideMatches(ranked,''),subset);
 }
 const tied=[{index:5,titleText:'USB hubs'},{index:1,titleText:'USB hubs'},{index:3,titleText:'USB hubs'}];
 assert.deepEqual(orderGuideMatches(tied,'usb hub').map(c=>c.index),[1,3,5]);
});
test('category remains caller-owned and limits the same set, including no results',()=>{
 for(const category of [cards[0].category,cards.find(c=>c.slug==='document-file-organizers-us-uk').category]){
  const subset=matching('24C',category);assert.deepEqual(new Set(order('24C',category)),new Set(subset.map(c=>c.slug)));
  assert.deepEqual(order('',category),matching('',category).map(c=>c.slug));
 }
 assert.deepEqual(order('zzx-no-results-123xy'),[]);
});
test('synthetic token boundaries and punctuation; model-like substring is not exact model',()=>{
 const make=(index,title,products)=>({index,search:guideSearchText({title,products}),...guideRelevanceData({title,products})});
 const broad=make(0,'Accessories for offices: printer notes',[{name:'A1234 tabletop'}]),exact=make(1,'Office printers',[{name:'Maker A123'}]);
 assert.deepEqual(orderGuideMatches([broad,exact],'printer').map(c=>c.index),[1,0]);
 assert.deepEqual(orderGuideMatches([broad,exact],'A123').map(c=>c.index),[1,0]);
 const x=make(2,'Keyboard',[{name:'Maker EF-DX725BWEGGB 12 inch'}]);
 assert.ok(x.modelTokens.split(' ').includes('efdx725bweggb'));
 assert.ok(!x.modelTokens.split(' ').includes('12inch'));
 assert.deepEqual(orderGuideMatches([exact,broad,x],'').map(c=>c.index),[0,1,2]);
});

test('recent dedicated topic paths are discoverable through ordinary guide search',()=>{
 for(const [q,slug] of [
  ['10G switch','10gbe-network-switches-us-uk'],
  ['10 Gigabit switch','10gbe-network-switches-us-uk'],
  ['10GbE switch','10gbe-network-switches-us-uk'],
  ['2.5GbE switch','2-5gbe-network-switches-us-uk'],
  ['POS printer','desktop-thermal-receipt-printers-us-uk'],
  ['receipt printer','desktop-thermal-receipt-printers-us-uk'],
  ['record player','home-vinyl-record-turntables-us-uk'],
  ['optical disc drive','external-optical-disc-drives-us-uk'],
  ['portable blu ray writer','external-optical-disc-drives-us-uk'],
  ['conference speakerphone','conference-speakerphones-us-uk'],
  ['USB Wi-Fi adapter','usb-wifi-network-adapters-us-uk'],
  ['Bluetooth audio receiver','bluetooth-audio-receivers-us-uk'],
  ['Bluetooth audio transmitter','tv-bluetooth-audio-transmitters-us-uk'],
  ['HDMI switch','hdmi-switches-splitters-us-uk'],
  ['USB-C to HDMI','usb-c-display-adapters-us-uk'],
 ])assert.equal(order(q)[0],slug,q);
});

test('new cable and stationery guides are discoverable without swallowing adjacent intents',()=>{
 for(const [q,slug] of [
  ['USB C data cable','usb-c-data-cables-us-uk'],
  ['HDMI cable','hdmi-cables-us-uk'],
  ['Ethernet patch cable','ethernet-patch-cables-us-uk'],
  ['desktop stationery organizer','desktop-stationery-organizers-us-uk'],
  ['HDMI switch','hdmi-switches-splitters-us-uk'],
  ['Ethernet cable tester','ethernet-cable-testers-us-uk'],
 ])assert.equal(order(q)[0],slug,q);
});

test('new specific accessories remain discoverable apart from adjacent guides',()=>{
 for(const [q,slug] of [
  ['USB Bluetooth computer adapter','usb-bluetooth-computer-adapters-us-uk'],
  ['optical audio cable','optical-audio-cables-us-uk'],
  ['bookends','desk-shelf-bookends-us-uk'],
  ['eyeglass storage case','eyeglass-storage-cases-us-uk'],
  ['plant pot saucer','plant-pot-saucers-drip-trays-us-uk'],
  ['desktop cable identification labels','desktop-cable-identification-labels-us-uk'],
 ])assert.equal(order(q)[0],slug,q);
});

test('new storage-media routes are distinct from reader and case guides',()=>{
 for(const [q,slug] of [
  ['USB flash drive','usb-flash-drives-us-uk'],
  ['microSD memory card','sd-microsd-memory-cards-us-uk'],
  ['memory card reader','memory-card-readers-us-uk'],
  ['camera memory card case','camera-memory-card-cases-us-uk'],
 ])assert.equal(order(q)[0],slug,q);
});

test('keycap sets are discoverable as a separate accessory choice',()=>{
 assert.equal(order('mechanical keyboard keycap set')[0],'mechanical-keyboard-keycap-sets-us-uk');
});

test('replacement headphone cable intent reaches separate buyer guide',()=>{
 assert.equal(order('headphone replacement cable')[0],'headphone-replacement-cables-us-uk');
 assert.equal(order('headphone dac')[0],'headphone-dac-amplifiers-us-uk');
});

test('reusable cooler packs are a distinct accessory purchase rather than a cooler',()=>{
 assert.equal(order('reusable cooler ice packs')[0],'reusable-cooler-ice-packs-us-uk');
 assert.equal(order('passive cool box')[0],'passive-cool-boxes-uk-buying-guide');
});

test('manual cold brew vessels are independently discoverable from espresso machines',()=>{
 assert.equal(order('manual cold brew coffee maker')[0],'manual-cold-brew-coffee-makers-us-uk');
 assert.equal(order('espresso coffee machine')[0],'espresso-coffee-machines-us-uk');
});
