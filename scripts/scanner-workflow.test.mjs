import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SCANNER_WORKFLOW_SLUG, scannerWorkflowRows, matchesScannerWorkflow } from '../src/data/scanner-workflow.mjs';
import { eligibleMarketplaceIdentifier } from '../src/data/marketplace-eligibility.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';
const guide=JSON.parse(fs.readFileSync(new URL('../src/data/products.json',import.meta.url))).guides.find(g=>g.slug===SCANNER_WORKFLOW_SLUG);
const ids=productAnchorIds(guide.products);
const rows=scannerWorkflowRows(guide,ids);
test('exact 24 documented catalogue identities; only eligible regional source rows render',()=>{
  assert.ok(guide.products.length>=24);
  assert.equal(new Set(rows.map(r=>r.anchor)).size,rows.length);
  for(const r of rows){
    const i=guide.products.findIndex(p=>p.name===r.name);
    assert.equal(r.anchor,ids[i]);assert.ok(r.sources.length);
    assert.deepEqual(r.markets,r.sources.map(s=>s.market));
    for(const source of r.sources){
      assert.ok(eligibleMarketplaceIdentifier(guide.products[i],source.market.toLowerCase()));
      assert.ok(source.url.startsWith('https://'));
    }
  }
  // All 24 exact candidates in the original cohort must either render or be held.
  for(const p of guide.products.slice(0,24)){
    const expected=['us','uk'].filter(m=>eligibleMarketplaceIdentifier(p,m)).map(m=>m.toUpperCase());
    const row=rows.find(r=>r.name===p.name);
    assert.deepEqual(row?.markets??[],expected,p.name);
  }
  assert.deepEqual(scannerWorkflowRows({slug:'other-guide'},[]),[]);
  assert.throws(()=>scannerWorkflowRows({...guide,products:[]},[]),/Missing exact scanner/);
});
test('principal path differentiates glass, single-sheet, portable ADF and capacities',()=>{
  const names=(market,path)=>rows.filter(r=>matchesScannerWorkflow(r,market,path)).map(r=>r.name);
  assert.deepEqual(names('UK','a3'),['Epson WorkForce DS-51000WN A3 flatbed scanner']);
  assert.deepEqual(names('US','a3'),[]);
  assert.ok(names('US','manual').includes('Ricoh ScanSnap iX100 PA03688-B005 portable scanner'));
  assert.ok(!names('UK','manual').includes('Ricoh ScanSnap iX100 PA03688-B005 portable scanner'));
  assert.ok(names('UK','adf20').includes('Canon imageFORMULA P-215II mobile document scanner'));
  assert.ok(!names('UK','manual').includes('Canon imageFORMULA P-215II mobile document scanner'));
  assert.deepEqual(names('US','adf60'),['Canon imageFORMULA R40II']);
  assert.deepEqual(names('UK','adf60'),['Epson WorkForce DS-530III B11B286401BY document scanner']);
  assert.ok(names('US','hybrid').includes('Epson DS-1730 B11B273201 hybrid document scanner'));
  assert.ok(names('US','adf100').includes('Epson DS-530X B11B286201 document scanner'));
  assert.ok(!names('UK','adf100').includes('Epson DS-530X B11B286201 document scanner'));
  assert.deepEqual(names('UK','hybrid'),[]);
  assert.deepEqual(names('UK','adf80'),['Brother ADS-4300N']);
  for(const row of rows){
    if(row.path.startsWith('adf'))assert.equal(row.capacity,Number(row.path.slice(3)));
    else if(row.path==='hybrid')assert.equal(row.capacity,60);
    else assert.equal(row.capacity,null);
  }
});
test('documented source mapping fails closed if identifier is missing',()=>{
  const bad={...guide,products:guide.products.map(p=>p.name==='Brother ADS-1800W'?{...p,uk_identifier:undefined}:p)};
  assert.throws(()=>scannerWorkflowRows(bad,ids),/Missing exact regional scanner workflow evidence/);
});
