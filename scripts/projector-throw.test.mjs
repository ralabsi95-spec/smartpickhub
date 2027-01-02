import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PROJECTOR_THROW_SLUG, projectorThrowRows, estimateProjectorThrow, projectorRangeNote } from '../src/data/projector-throw.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';

const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url),'utf8')).guides.find(g=>g.slug===PROJECTOR_THROW_SLUG);
const ids=productAnchorIds(guide.products);

test('all seven exact documented models point to catalogue source and unique card',()=>{
  const rows=projectorThrowRows(guide,ids);
  assert.equal(rows.length,7);
  assert.equal(new Set(rows.map(r=>r.anchor)).size,7);
  assert.ok(rows.some(r=>r.market==='UK'));
  assert.ok(rows.some(r=>r.market==='US'));
  assert.deepEqual([...new Set(rows.map(r=>r.ratio))],[1.2,1.21,1.3,0.78]);
  assert.deepEqual(rows.find(r=>r.ratio===0.78).listedRange,[60,100]);
  for(const row of rows) {
    const i=guide.products.findIndex(p=>p.name===row.name);
    assert.ok(i>=0);assert.equal(row.source,guide.products[i].source);assert.equal(row.anchor,ids[i]);
  }
  assert.deepEqual(projectorThrowRows({slug:'other'},[]),[]);
  assert.throws(()=>projectorThrowRows({...guide,products:[]},[]),/Missing exact projector/);
  assert.throws(()=>projectorThrowRows({...guide,products:guide.products.map(p=>({...p,source:'https://invalid.example/'}))},ids),/Missing exact projector/);
});

test('80 inch 16:9 example and other ratios are derived before rounding',()=>{
  const approx=(a,b)=>assert.ok(Math.abs(a-b)<0.005,`${a} != ${b}`);
  const a=estimateProjectorThrow(80,1.2);
  approx(a.width,69.73);approx(a.height,39.22);approx(a.distance,83.67);approx(a.distanceMetres,2.125);
  const b=estimateProjectorThrow('80',1.3);approx(b.distance,90.64);approx(b.distanceMetres,2.302);
  const short=estimateProjectorThrow(80,0.78);approx(short.distance,54.39);approx(short.distanceMetres,1.382);
  assert.equal(estimateProjectorThrow(100,1.2).distance.toFixed(1),'104.6');
  assert.equal(estimateProjectorThrow(80.5,1.2).diagonal,80.5);
});

test('invalid, nonfinite, malformed and out-of-bounds values fail',()=>{
  for(const input of [null,undefined,{},[],true,'',0,'0','-2','NaN',NaN,Infinity,'Infinity','1e2','0x80','20,5','80 x',301,0.99]) assert.throws(()=>estimateProjectorThrow(input,1.2),/Enter a screen diagonal/);
  for(const ratio of [0,-1,Infinity,NaN]) assert.throws(()=>estimateProjectorThrow(80,ratio),/Invalid documented/);
  assert.equal(estimateProjectorThrow(1,1.2).diagonal,1);
  assert.equal(estimateProjectorThrow(300,1.2).diagonal,300);
});

test('range notes never imply a fit and distinguish listed and recommended',()=>{
  assert.match(projectorRangeNote(20,[40,200],[60,120]),/Outside maker-listed/);
  assert.match(projectorRangeNote(150,[40,200],[60,120]),/Outside maker’s recommended/);
  assert.match(projectorRangeNote(80,[40,200],[60,120]),/not proof/);
  assert.match(projectorRangeNote(80),/Check exact model manual/);
});
