import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const origin = 'https://smartpickhub.net';
const sha = 'a'.repeat(40);
const key = 'fixture-key';
const robots = 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml';
const home = '<html><head></head></html>';
const sitemap = '<urlset><url><loc>' + origin + '/</loc><lastmod>2026-12-30</lastmod></url></urlset>';

// Execute the real CLI with a fake transport installed before the import.
// The child records calls even when the CLI deliberately exits via skip().
function run(t, overrides = {}) {
  const dist = mkdtempSync(join(tmpdir(), 'indexnow-'));
  t.after(() => rmSync(dist, { recursive: true, force: true }));
  const files = { '/robots.txt': robots, '/index.html': home, '/sitemap.xml': sitemap, ...overrides.files };
  for (const [name, value] of Object.entries(files)) writeFileSync(join(dist, name), value);
  const deltaFile=join(dist,'indexnow-delta.json');
  writeFileSync(deltaFile,JSON.stringify(overrides.delta ?? {expectedSha:sha,baseSha:'b'.repeat(40),mode:'selected',paths:['/']}));
  const responses = {
    '/deployment.json': JSON.stringify({ commit: sha }),
    '/robots.txt': robots, '/': home, '/sitemap.xml': sitemap,
    ['/' + key + '.txt']: key, ...overrides.live,
  };
  const mock = `
    const responses = ${JSON.stringify(responses)};
    globalThis.setTimeout = fn => { fn(); };
    globalThis.fetch = async (input, init = {}) => {
      const url = new URL(input);
      const post = init.method === 'POST';
      console.log('CALL ' + JSON.stringify({ url, method: init.method ?? 'GET',
        redirect: init.redirect, cache: init.cache, body: post && JSON.parse(init.body) }));
      const fixture = post ? ${JSON.stringify(overrides.post ?? 202)} : responses[url.pathname];
      const value = Array.isArray(fixture) ? (fixture.length > 1 ? fixture.shift() : fixture[0]) : fixture;
      if (value === undefined || value === 'disconnect') throw new Error('mock transport failed');
      if (typeof value === 'number') return new Response('mock response', {status: value});
      return new Response(value, {headers: url.pathname === '/' ? ${JSON.stringify(overrides.headers ?? {})} : {}});
    };
    await import(${JSON.stringify(new URL('./ping-indexnow.mjs', import.meta.url).href)});
  `;
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', mock], {
    env: { DIST_DIR: dist, PUBLIC_SITE_URL: origin, INDEXNOW_KEY: key,
      EXPECTED_DEPLOYMENT_SHA: sha, INDEXNOW_DELTA_FILE: deltaFile, ...overrides.env },
    encoding: 'utf8', timeout: 5000,
  });
  assert.equal(result.status, overrides.failure ? 1 : 0, result.stderr + result.stdout);
  const calls = result.stdout.split('\n').filter(line => line.startsWith('CALL ')).map(line => JSON.parse(line.slice(5)));
  const reads = calls.filter(call => call.method === 'GET');
  const posts = calls.filter(call => call.method === 'POST');
  assert.equal(posts.length, overrides.submit ? 1 : 0, result.stdout);
  const tokens = new Set();
  for (const call of reads) {
    const url = new URL(call.url);
    assert.equal(url.origin, origin);
    assert.equal(call.redirect, 'error');
    assert.equal(call.cache, 'no-store');
    assert.ok(url.searchParams.get('_verify'));
    tokens.add(url.searchParams.get('_verify'));
  }
  assert.equal(tokens.size, reads.length);
  if (overrides.submit) {
    const post = posts[0];
    assert.equal(calls.at(-1), post);
    assert.equal(post.redirect, 'error');
    assert.equal(post.url, 'https://api.indexnow.org/indexnow');
    assert.deepEqual(post.body, { host: 'smartpickhub.net', key, keyLocation: origin + '/' + key + '.txt', urlList: overrides.expectedUrls ?? [origin + '/'] });
    assert.match(result.stdout + result.stderr, overrides.failure ? /mock transport failed|IndexNow returned HTTP/ : /accepted notification/);
  } else {
    assert.match(result.stdout + result.stderr, overrides.failure ? /Missing or invalid release delta/ : /IndexNow skipped|key file prepared/);
  }
  return reads.map(call => new URL(call.url).pathname);
}

const marker = '/deployment.json';
const fresh = JSON.stringify({ commit: sha });
const stale = JSON.stringify({ commit: 'b'.repeat(40) });
const cycle = [marker, '/robots.txt', '/', '/sitemap.xml', '/' + key + '.txt', marker];

test('stale, missing, malformed and transient markers converge before one submission', t => {
  assert.deepEqual(run(t, { live: { [marker]: [stale, 404, '{', 'disconnect', fresh] }, submit: true }),
    [marker, marker, marker, marker, ...cycle]);
});
test('final marker changes: revalidate everything before posting', t => {
  assert.deepEqual(run(t, { live: { [marker]: [fresh, stale, fresh] }, submit: true }), [...cycle, ...cycle]);
});
test('never fresh: bounded skip even with legacy descendant flag', t => {
  assert.deepEqual(run(t, { live: { [marker]: stale }, env: { ALLOW_DESCENDANT_DEPLOYMENT: 'true' } }), Array(6).fill(marker));
});
test('missing and stale sitemap including changed lastmod retry as a unit', t => {
  const reads = run(t, { live: { '/sitemap.xml': [404, '<urlset/>', sitemap.replace('12-30','12-29'), sitemap] }, submit: true });
  assert.equal(reads.filter(path => path === '/sitemap.xml').length, 4);
});
test('nested sitemap must match, without following a foreign URL', t => {
  const index = '<sitemapindex><sitemap><loc>' + origin + '/sitemap-0.xml</loc></sitemap></sitemapindex>';
  const files = { '/sitemap.xml': index, '/sitemap-0.xml': sitemap };
  run(t, { files, live: files, submit: true });
  run(t, { files, live: { ...files, '/sitemap-0.xml': '<urlset/>' } });
  run(t, { files, live: { '/sitemap.xml': index.replace(origin, 'https://example.org') } });
});
for (const [name, options] of Object.entries({
  'invalid origin': { env: { PUBLIC_SITE_URL: 'https://preview.example.org' } },
  'missing SHA': { env: { EXPECTED_DEPLOYMENT_SHA: '' } },
  'prepare only': { env: { INDEXNOW_PREPARE_ONLY: 'true' } },
  'local noindex': { files: { '/index.html': '<meta name="robots" content="noindex">' } },
  'local robots': { files: { '/robots.txt': 'Disallow: /' } },
})) test(name + ' makes no requests', t => assert.deepEqual(run(t, options), []));
for (const [name, options] of Object.entries({
  'live robots': { live: { '/robots.txt': 'User-agent: *\nDisallow: /' } },
  'live noindex': { live: { '/': '<html><meta content="noindex" name="robots"></html>' } },
  'noindex header': { headers: { 'X-Robots-Tag': 'noindex' } },
  'missing sitemap': { live: { '/sitemap.xml': 404 } },
  'unavailable homepage': { live: { '/': 503 } },
  'wrong key': { live: { ['/' + key + '.txt']: 'not-the-key' } },
  'missing key': { live: { ['/' + key + '.txt']: 404 } },
})) test(name + ' blocks submission', t => run(t, options));
for (const post of [307, 403, 429, 503, 'disconnect']) {
  test('never replay POST after ' + post, t => run(t, { submit: true, failure: true, post }));
}

test('a newer deployment at the final check cannot use the old release checks', t => {
  const reads = run(t, { live: { [marker]: [fresh, stale] } });
  assert.deepEqual(reads, [...cycle, ...Array(5).fill(marker)]);
});
test('partial response and missing marker are never deployment evidence', t => {
  assert.deepEqual(run(t, { live: { [marker]: [206, 404] } }), Array(6).fill(marker));
});
test('local child sitemap on a foreign origin fails before any network access', t => {
  const index = '<sitemapindex><sitemap><loc>https://example.org/sitemap-0.xml</loc></sitemap></sitemapindex>';
  assert.deepEqual(run(t, { files: { '/sitemap.xml': index } }), []);
});

test('verified exact release with no material changed URLs does not post', t => run(t,{delta:{expectedSha:sha,baseSha:'b'.repeat(40),mode:'selected',paths:[]}}));

test('valid two-URL sitemap sends just the changed URL', t => {
  const xml='<urlset><url><loc>'+origin+'/</loc></url><url><loc>'+origin+'/guides/alpha/</loc></url></urlset>';
  run(t,{files:{'/sitemap.xml':xml},live:{'/sitemap.xml':xml},delta:{expectedSha:sha,baseSha:'b'.repeat(40),mode:'selected',paths:['/guides/alpha/']},expectedUrls:[origin+'/guides/alpha/'],submit:true});
});
test('missing or stale delta fails closed after exact live verification; no POST',t=>{
  run(t,{env:{INDEXNOW_DELTA_FILE:''},failure:true});
  run(t,{delta:{expectedSha:'c'.repeat(40),baseSha:'b'.repeat(40),mode:'selected',paths:['/']},failure:true});
});

test('known exact prior attempt verifies live but never replays POST',t=>run(t,{delta:{expectedSha:sha,baseSha:'b'.repeat(40),mode:'selected',paths:['/'],alreadyAttempted:true}}));
