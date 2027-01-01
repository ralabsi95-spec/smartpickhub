import test from 'node:test';
import assert from 'node:assert/strict';
import { previewUrls, verifyPreviews } from './verify-cloudflare-previews.mjs';
const branch='editorial/example-guide', sha='a'.repeat(40), stale='b'.repeat(40);
const noop=async()=>{};
const marker=(commit=sha,b=branch)=>new Response(JSON.stringify({commit,branch:b,generatedAt:'2026-12-30T18:00:00Z'}));
test('only both configured preview aliases and valid non-production branch',()=>{
  const u=previewUrls(branch,sha).map(x=>x.url.href);
  assert.deepEqual(u,['https://editorial-example-guide.smartpickhub.pages.dev/deployment.json','https://editorial-example-guide.smartpickhub-preview.pages.dev/deployment.json']);
  for(const b of ['main','https://example.com','../main','foo.bar','']) assert.throws(()=>previewUrls(b,sha));
  assert.throws(()=>previewUrls(branch,'abc'));
});
test('exact checks use unique cache keys and return both projects',async()=>{
  const calls=[];
  const result=await verifyPreviews({branch,sha,delay:noop,fetcher:async (url,init)=>{calls.push([url,init]);return marker();}});
  assert.equal(result.verified,true); assert.equal(calls.length,2);
  assert.ok(calls.every(([u,i])=>u.searchParams.has('_verify')&&i.redirect==='error'&&i.cache==='no-store'));
  assert.notEqual(calls[0][0].search,calls[1][0].search);
});
test('stale marker later converges',async()=>{
  let calls=0;
  const result=await verifyPreviews({branch,sha,delay:noop,fetcher:async()=>marker(++calls<=2?stale:sha)});
  assert.equal(result.verified,true); assert.equal(calls,4);
});
test('one stale alias never counts as verified',async()=>{
  let calls=0;
  const result=await verifyPreviews({branch,sha,delay:noop,fetcher:async url=>{calls++;return marker(url.hostname.includes('smartpickhub-preview')?stale:sha)}});
  assert.equal(result.verified,false); assert.equal(calls,26);
});
test('wrong branch and unavailable marker fail closed',async()=>{
  const result=await verifyPreviews({branch,sha,delay:noop,attempts:1,fetcher:async url=>url.hostname.includes('smartpickhub-preview')?new Response('Denied',{status:403}):marker(sha,'other')});
  assert.equal(result.verified,false); assert.equal(result.observations.filter(o=>o.matched).length,0);
});
test('transport errors or non-JSON not evidence, bounded attempts',async()=>{
  let calls=0;const result=await verifyPreviews({branch,sha,delay:noop,attempts:2,fetcher:async()=>{if(++calls%2)throw new Error('unavailable');return new Response('not json');}});
  assert.equal(result.verified,false);assert.equal(calls,4);
});

test('observed long-branch alias uses fixed approved hosts and still requires full original branch and SHA', async()=>{
  const full='editorial/portable-monitors-ready';
  const urls=previewUrls(full,sha).map(x=>x.url.href);
  assert.deepEqual(urls,['https://editorial-portable-monitors.smartpickhub.pages.dev/deployment.json','https://editorial-portable-monitors.smartpickhub-preview.pages.dev/deployment.json']);
  const good=await verifyPreviews({branch:full,sha,delay:noop,fetcher:async()=>marker(sha,full)});
  assert.equal(good.verified,true);
  const wrong=await verifyPreviews({branch:full,sha,delay:noop,attempts:1,fetcher:async()=>marker(sha,'editorial/portable-monitors')});
  assert.equal(wrong.verified,false);
  const staleMarker=await verifyPreviews({branch:full,sha,delay:noop,attempts:1,fetcher:async()=>marker(stale,full)});
  assert.equal(staleMarker.verified,false);
});


test('PR 220 observed alias verifies exact original branch and both full hashes', async()=>{
  const full='editorial/office-tools-discovery';
  const urls=previewUrls(full,sha).map(x=>x.url.href);
  assert.deepEqual(urls,['https://editorial-office-tools-disco.smartpickhub.pages.dev/deployment.json','https://editorial-office-tools-disco.smartpickhub-preview.pages.dev/deployment.json']);
  const good=await verifyPreviews({branch:full,sha,delay:noop,fetcher:async()=>marker(sha,full)});
  assert.equal(good.verified,true);
  const wrongBranch=await verifyPreviews({branch:full,sha,delay:noop,attempts:1,fetcher:async()=>marker(sha,'editorial-office-tools-disco')});
  assert.equal(wrongBranch.verified,false);
  const wrongSha=await verifyPreviews({branch:full,sha,delay:noop,attempts:1,fetcher:async url=>marker(url.hostname.includes('smartpickhub-preview')?stale:sha,full)});
  assert.equal(wrongSha.verified,false);
});


test('both exact markers can converge after more than four pending polls',async()=>{
  let calls=0; const delays=[];
  const result=await verifyPreviews({branch,sha,delay:async ms=>delays.push(ms),fetcher:async url=>{
    const poll=Math.floor(calls++/2)+1;
    if(poll<=5) return url.hostname.includes('smartpickhub-preview')?new Response('Pending',{status:404}):marker(stale);
    return marker();
  }});
  assert.equal(result.verified,true);
  assert.equal(calls,12);
  assert.deepEqual(delays,Array(5).fill(15000));
  assert.equal(result.observations.filter(o=>o.matched).length,2);
});

test('403 or 429 stops polling after the current pair even when the other marker matches',async()=>{
  for(const status of [403,429]){
    let calls=0; const delays=[];
    const result=await verifyPreviews({branch,sha,delay:async ms=>delays.push(ms),fetcher:async url=>{
      calls++;
      return url.hostname.includes('smartpickhub-preview')?new Response('Denied',{status}):marker();
    }});
    assert.equal(result.verified,false);
    assert.equal(calls,2);
    assert.deepEqual(delays,[]);
    assert.equal(result.observations.find(o=>o.project==='smartpickhub-preview').status,status);
  }
});

test('rate limit following a pending poll terminates without waiting or continuing',async()=>{
  let calls=0; const delays=[];
  const result=await verifyPreviews({branch,sha,delay:async ms=>delays.push(ms),fetcher:async url=>{
    const poll=Math.floor(calls++/2)+1;
    if(poll===1) return new Response('Pending',{status:404});
    return url.hostname.includes('smartpickhub-preview')?new Response('Rate limit',{status:429}):marker();
  }});
  assert.equal(result.verified,false);
  assert.equal(calls,4);
  assert.deepEqual(delays,[15000]);
});

test('default retry limit permits at most 13 pairs and 12 delays; rejects overrides outside bounds',async()=>{
  let calls=0;const delays=[];
  const fetcher=async()=>{calls++; return new Response('Pending',{status:404});};
  const result=await verifyPreviews({branch,sha,delay:async ms=>delays.push(ms),fetcher});
  assert.equal(result.verified,false);
  assert.equal(calls,26);
  assert.deepEqual(delays,Array(12).fill(15000));
  for(const attempts of [0,-1,14,13.5,Infinity]){
    await assert.rejects(verifyPreviews({branch,sha,attempts,delay:noop,fetcher}),/Invalid retry bound/);
  }
  assert.equal(calls,26);
});
