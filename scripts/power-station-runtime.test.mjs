import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {powerStationRuntimeRows,estimatePowerStationRuntime,runtimeInputs,runtimeLabel,POWER_STATION_RUNTIME_SLUG} from '../src/data/power-station-runtime.mjs';
import {productAnchorIds} from '../src/data/guide-navigation.mjs';
const {guides}=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url)));
const guide=guides.find(g=>g.slug===POWER_STATION_RUNTIME_SLUG);
test('exact approved regional product cards and sources',()=>{
 const ids=productAnchorIds(guide.products), rows=powerStationRuntimeRows(guide,ids);
 assert.deepEqual(rows.map(r=>[r.wh,r.watts]),[[256,300],[286,600],[512,500],[1070,1500]]);
 assert.equal(new Set(rows.map(r=>r.anchor)).size,4);
 assert.equal(rows.filter(r=>r.ukWaveform==='Pure sine wave').length,4);
 assert.equal(rows.filter(r=>!!r.us).length,3);
 assert.ok(rows.every(r=>ids.includes(r.anchor)&&(!r.us||r.us.startsWith('https://'))&&r.uk.startsWith('https://')));
 assert.deepEqual(powerStationRuntimeRows({...guide,slug:'unrelated'},ids),[]);
 assert.throws(()=>powerStationRuntimeRows({...guide,products:[]},ids),/Missing exact/);
 assert.throws(()=>powerStationRuntimeRows(guide,[]),/Missing exact/);
});
test('illustrative arithmetic, exact boundary, over rating and model ratings',()=>{
 assert.equal(estimatePowerStationRuntime(512,500,100,80).hours,4.096);
 assert.equal(runtimeLabel(estimatePowerStationRuntime(512,500,100,80)),'4.1 h (illustrative)');
 assert.equal(runtimeLabel(estimatePowerStationRuntime(512,500,500,80)),'0.8 h (illustrative)');
 assert.equal(estimatePowerStationRuntime(512,500,501,80).hours,null);
 assert.match(runtimeLabel(estimatePowerStationRuntime(512,500,501,80)),/^No estimate/);
 assert.match(runtimeLabel(estimatePowerStationRuntime(256,300,300,1)),/^Less than/);
 assert.throws(()=>estimatePowerStationRuntime(0,500,100,80),/Invalid manufacturer rating/);
});
test('reject unsafe arithmetic and ambiguous inputs; decimal numeric inputs supported',()=>{
 for(const bad of ['',undefined,null,0,-1,2501,'1e2','0x10',NaN,Infinity])assert.throws(()=>runtimeInputs(bad,80),/steady load/);
 for(const bad of ['',undefined,null,0,-1,101,'1e2','0x10',NaN,Infinity])assert.throws(()=>runtimeInputs(100,bad),/percentage/);
 assert.deepEqual(runtimeInputs('100.5','72.5'),{load:100.5,fraction:72.5});
 assert.deepEqual(runtimeInputs(2500,100),{load:2500,fraction:100});
});
