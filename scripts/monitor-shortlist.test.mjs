import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {MONITOR_SHORTLIST_SLUG,monitorShortlistGroups} from '../src/data/monitor-shortlist.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
import {eligibleMarketplaceIdentifier} from '../src/data/marketplace-eligibility.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const g=guides.find(g=>g.slug===MONITOR_SHORTLIST_SLUG),ids=productAnchorIds(g.products);
const groups=monitorShortlistGroups(g,ids),rows=groups.flatMap(g=>g.items);
test('size groups cover exact 21 existing models and unique anchors, stable guide order',()=>{
 assert.deepEqual(groups.map(g=>[g.label,g.items.length]),[['27-inch',11],['31.5-inch',10]]);
 assert.equal(new Set(rows.map(r=>r.anchor)).size,21);
 for(const group of groups){
  const positions=group.items.map(r=>ids.indexOf(r.anchor));
  assert.deepEqual(positions,[...positions].sort((a,b)=>a-b));
 }
 for(const r of rows){
  const p=g.products[ids.indexOf(r.anchor)];assert.equal(r.name,p.name);assert.equal(r.source,p.source);
  assert.ok(r.specSource.startsWith('https://'));
  const us=!!eligibleMarketplaceIdentifier(p,'us'),uk=!!eligibleMarketplaceIdentifier(p,'uk');
  assert.equal(r.market,us&&uk?'US & UK':us?'US only':uk?'UK only':'Shopping paused');
 }
 assert.deepEqual(monitorShortlistGroups({slug:'tablets-for-work-study-us-uk'},[]),[]);
 const extended={...g,products:[...g.products,{name:'Unverified future monitor'}]};
 assert.equal(monitorShortlistGroups(extended,productAnchorIds(extended.products)).flatMap(g=>g.items).length,21);
});
test('native refresh and upstream power remain distinct, exact market holds',()=>{
 const get=label=>rows.find(r=>r.label===label);
 assert.deepEqual([get('Dell U2725QE').refresh,get('Dell U2725QE').hostPower,get('Dell U2725QE').hostPort],[120,140,'Thunderbolt 4']);
 assert.deepEqual([get('Dell P2723QE').refresh,get('Dell P2723QE').hostPower],[60,90]);
 assert.deepEqual([get('Dell P2725QE').refresh,get('Dell P2725QE').hostPower],[100,90]);
 assert.deepEqual([get('LG 32U721SA-W').refresh,get('LG 32U721SA-W').hostPower],[60,65]);
 assert.deepEqual([get('BenQ PD3226G').refresh,get('BenQ PD3226G').hostPower],[144,90]);
 assert.deepEqual([get('Philips 27B1U7903/01').refresh,get('Philips 27B1U7903/01').market],[60,'UK only']);
 assert.deepEqual([get('BenQ PV2750U').hostPower,get('BenQ PV2750U').market],[96,'US only']);
 assert.ok(rows.every(r=>[60,100,120,144].includes(r.refresh)&&[65,90,96,100,140].includes(r.hostPower)));
});
test('fail closed stale identity, duplicate, source, mismatched anchor; market changes follow eligibility',()=>{
 for(const products of [g.products.slice(1),g.products.map((p,i)=>i===0?{...p,source:'https://example.com/changed'}:p),[...g.products,g.products[0]]]){
  assert.throws(()=>monitorShortlistGroups({...g,products},productAnchorIds(products)),/Missing or ambiguous/);
 }
 assert.throws(()=>monitorShortlistGroups(g,[]),/Missing or ambiguous/);
 for(const [patch,market] of [[{marketOnly:'uk'},'UK only'],[{us_identifier:undefined,uk_identifier:undefined},'Shopping paused']]){
  const products=g.products.map((p,i)=>i===0?{...p,...patch}:p);
  assert.equal(monitorShortlistGroups({...g,products},productAnchorIds(products))[0].items[0].market,market);
 }
});
