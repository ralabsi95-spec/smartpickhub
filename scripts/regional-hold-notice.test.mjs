import test from 'node:test';
import assert from 'node:assert/strict';
import {hasExactRegionalNotice} from './regional-hold-notice.mjs';
const url = 'https://business.currys.co.uk/catalogue/computing/pc-monitors/lg-ultragear-34gn850-quad-hd-34-curved-nano-ips-lcd-gaming-monitor-black/N766323W?from=category&heat=title';
const uk = {market:'uk',reason:'current UK new-unit purchase not verified',sources:[
  {url:'https://www.lg.com/uk/monitors/gaming/34gn850-b/'},
  {url},
  {url:'https://www.watercoolinguk.co.uk/product/lg-ultragear-34gn850-b-86-36-cm-34-160hz-freesync-g-sync-comp-ips-dp-hdmi/'}
]};
const us = {market:'us',reason:'discontinued US model',sources:[{url:'https://www.lg.com/us/monitors/lg-34gn850-b-gaming-monitor'}]};
const links = sources => sources.map(u=>'<a href="'+u+'">Manufacturer source</a>').join(' ');
const notice = (h,html = links(h.sources.map(s=>s.url))) =>
  '<p class="disclosure" data-product-regional-hold="'+h.market+'"><strong>'+h.reason+'.</strong> '+html+'</p>';
test('exact raw and HTML-escaped query hrefs pass only after one decoding pass',()=>{
  for (const entity of ['&','&amp;','&#38;','&#x26;','&#X26;']) {
    const card = notice(us)+notice(uk,links(uk.sources.map(s=>s.url.replaceAll('&',entity))));
    assert.equal(hasExactRegionalNotice(card,uk),true);
    assert.equal(hasExactRegionalNotice(card,us),true);
  }
  assert.equal(hasExactRegionalNotice(notice(uk,links(uk.sources.map(s=>s.url.replaceAll('&','&amp;amp;')))),uk),false);
});
test('missing, changed, query-stripped and wrongly ordered destination fail',()=>{
  for (const invalid of [url.replace('title','wrong'),url.split('?')[0],url.replace('from=category&heat=title','heat=title&from=category'),null]){
    const sources=uk.sources.map(s=>s.url===url?invalid:s.url).filter(Boolean);
    assert.equal(hasExactRegionalNotice(notice(uk,links(sources)),uk),false);
  }
});
test('other-region or outside-notice source, text-only and data-href do not satisfy check',()=>{
  const without = links(uk.sources.filter(s=>s.url!==url).map(s=>s.url));
  const outside = notice(uk,without)+notice(us,links([us.sources[0].url,url]));
  assert.equal(hasExactRegionalNotice(outside,uk),false);
  assert.equal(hasExactRegionalNotice(notice(uk,without)+'<a href="'+url+'">Other section</a>',uk),false);
  assert.equal(hasExactRegionalNotice(notice(uk,without+url),uk),false);
  assert.equal(hasExactRegionalNotice(notice(uk,without+'<a data-href="'+url+'" href="https://example.com">Wrong source</a>'),uk),false);
  assert.equal(hasExactRegionalNotice(notice({...uk,reason:'wrong reason'}),uk),false);
  assert.equal(hasExactRegionalNotice(notice(uk)+notice(uk),uk),false);
});
