import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { getMarketShoppingChoices } from '../src/data/market-shopping.mjs';

const validator = fileURLToPath(new URL('./validate-catalogue.mjs', import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sph-regional-validation-'));
const fixtureProduct = {
  name: 'Exact fixture model', bestFor: 'Fixture', verdict: 'Fixture',
  source: 'https://example.com/model', sourceNote: 'Fixture only',
  pros: [], cons: []
};
const makeGuide = (product, slug = 'fixture-us-uk') => ({
  slug, title: 'Fixture', publicationStatus: 'published',
  editorialStatus: 'Approved for publication', products: [product]
});
function check(product, expected, slug) {
  const catalogue = { _meta: { productCount: 1 }, guides: [makeGuide(product, slug)] };
  fs.writeFileSync(path.join(tmp, 'src/data/products.json'), JSON.stringify(catalogue));
  const run = spawnSync(process.execPath, [validator], { cwd: tmp, encoding: 'utf8' });
  assert.equal(run.status, expected ? 0 : 1, run.stdout + run.stderr);
}
try {
  fs.mkdirSync(path.join(tmp, 'src/data'), { recursive: true });
  const uk = { ...fixtureProduct, marketOnly: 'uk', uk_identifier: 'Exact UK fixture model' };
  const us = { ...fixtureProduct, marketOnly: 'us', us_identifier: 'Exact US fixture model' };
  check(uk, true);
  check(us, true);
  check({ ...uk, us_identifier: 'Unverified US fixture' }, false);
  check({ ...us, uk_identifier: 'Unverified UK fixture' }, false);
  check({ ...fixtureProduct, marketOnly: 'xx', uk_identifier: 'Fixture UK' }, false);
  check(uk, false, 'fixture-uk-buying-guide');
  check({ ...fixtureProduct, marketOnly: 'uk' }, false);
  const guide = makeGuide(uk);
  guide.products.push({ ...us, name: 'Exact other fixture model' });
  const choices = getMarketShoppingChoices(guide, [guide]);
  assert.equal(choices.find(c => c.market === 'us').identifier, us.us_identifier);
  assert.equal(choices.find(c => c.market === 'uk').identifier, uk.uk_identifier);
  console.log('Regional market-only fixtures: 7 validator cases and 2 market choices passed.');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
