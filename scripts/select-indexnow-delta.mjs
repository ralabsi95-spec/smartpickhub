import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { getMarketShoppingChoices } from '../src/data/market-shopping.mjs';

const origin = 'https://smartpickhub.net';
const json = value => JSON.stringify(value);
const published = doc => (doc.guides ?? []).filter(g => g.publicationStatus === 'published' && g.editorialStatus === 'Approved for publication');
const content = g => { const { updatedAt, ...rest } = g; return rest; };
const card = g => [g.slug,g.title,g.summary,g.category,(g.products ?? []).map(p=>[p.name,p.us_identifier,p.uk_identifier])];
const guidePath = s => '/guides/' + s + '/';

/** Select material changes, conservatively covering shared rendering changes.
 * No future URLs, drafts or deleted paths are submitted automatically.
 * A removed/moved guide needs a scoped migration review and explicit handling. */
export function parseRelatedMap(text) {
  if (typeof text !== 'string') return null;
  const match=text.match(/export const relatedGuideSlugs = \{\s*([\s\S]*?)\} as const;/);
  if(!match)return null;
  const out=new Map();
  for(const line of match[1].split('\n').filter(l=>l.trim())) {
    const entry=line.match(/^\s*['"]([a-z0-9-]+)['"]:\s*\[(.*?)\],?\s*$/);
    if(!entry||out.has(entry[1]))return null;
    const ids=[...entry[2].matchAll(/['"]([a-z0-9-]+)['"]/g)].map(x=>x[1]);
    if(entry[2].replace(/['"][a-z0-9-]+['"]/g,'').replace(/[\s,]/g,'')!=='')return null;
    out.set(entry[1],ids);
  }
  return {entries:out,remainder:text.replace(match[0],'export const relatedGuideSlugs = {} as const;')};
}
// Parse only the ordinary static literal used by the decision-brief catalogue:
// quoted slug keys, arrays of {model,decision,detail} string-only records.
// Both historic single-quoted JS and new JSON-style double-quoted entries occur.
// Never execute the baseline. Unsupported syntax, duplicate keys, expressions,
// or trailing unconsumed input force the conservative all-guide fallback.
export function parseDecisionBriefBlocks(text) {
  if(typeof text!=='string')return null;
  const declaration=[...text.matchAll(/^const brief = \{/gm)];
  if(declaration.length!==1)return null;
  const start=declaration[0].index;
  // Only comment/blank lines may precede the declaration. This excludes a
  // fake marker embedded in a comment, string, or other executable context.
  if(!/^(?:[ \t]*(?:\/\/[^\r\n\u2028\u2029]*)?\r?\n)*$/.test(text.slice(0,start)))return null;
  let pos=start+declaration[0][0].length;
  const blocks=new Map(), fields=new Set(['model','decision','detail']);
  const whitespace=()=>{while(/[ \t\r\n]/.test(text[pos]??'!'))pos++;};
  const take=token=>{whitespace();if(text[pos]!==token)return false;pos++;return true;};
  // Only literal, single-line strings; accept familiar safe JS escapes.
  // Preserve raw lexemes: spelling/escaping changes may over-notify, never
  // suppress content changes. Reject unknown escape syntax instead of guessing.
  const string=()=>{
    whitespace();const quote=text[pos];if(quote!=="'"&&quote!=='"')return null;
    const begin=pos++;
    while(pos<text.length){
      const c=text[pos++];
      if(c===quote)return text.slice(begin,pos);
      if(c==='\\'){
        const escape=text[pos++];
        if(!escape||!"'\"\\/bfnrtv".includes(escape))return null;
      } else if(c.charCodeAt(0)<32||c==='\u2028'||c==='\u2029')return null;
    }
    return null;
  };
  const key=()=>{
    whitespace();
    if(text[pos]==="'"||text[pos]==='"'){
      const literal=string();return literal?.slice(1,-1)??null;
    }
    const m=/^[A-Za-z][A-Za-z0-9_]*/.exec(text.slice(pos));
    if(!m)return null;pos+=m[0].length;return m[0];
  };
  whitespace();
  if(text[pos]!=='}')while(true){
    const slugLiteral=string(),slug=slugLiteral?.slice(1,-1);
    if(!slug||!(/^[a-z0-9-]+$/).test(slug)||blocks.has(slug)||['constructor','prototype'].includes(slug)||!take(':'))return null;
    whitespace();const arrayStart=pos;
    if(!take('['))return null;
    whitespace();
    if(text[pos]!==']')while(true){
      if(!take('{'))return null;
      const seen=new Set();
      while(true){
        const field=key();
        if(!fields.has(field)||seen.has(field)||!take(':')||string()===null)return null;
        seen.add(field);
        whitespace();if(text[pos]==='}')break;
        if(!take(','))return null;
        whitespace();if(text[pos]==='}')break;
      }
      if(seen.size!==fields.size||!take('}'))return null;
      whitespace();if(text[pos]===']')break;
      if(!take(','))return null;
      whitespace();if(text[pos]===']')break;
    }
    if(!take(']'))return null;
    blocks.set(slug,text.slice(arrayStart,pos));
    whitespace();if(text[pos]==='}')break;
    if(!take(','))return null;
    whitespace();if(text[pos]==='}')break;
  }
  if(!take('}')||!take(';'))return null;
  // The reviewed renderer reads only the current guide's own key. If it
  // evolves to read other keys or execute transformations, even an unchanged
  // but unfamiliar renderer cannot establish that a per-key diff is safe.
  const knownRenderer = `export function getDecisionBrief(guide) {
  const choices = brief[guide?.slug] ?? [];
  return choices.flatMap(choice => {
    const product = guide.products?.find(p => p.name === choice.model);
    return product?.source ? [{ ...choice, source: product.source }] : [];
  });
}
export const decisionBriefSlugs = Object.keys(brief);`;
  const suffix=text.slice(pos);
  if(suffix.replace(/\r\n/g,'\n').trim()!==knownRenderer)return null;
  return {blocks,remainder:text.slice(0,start)+'const brief = {};'+suffix};
}
export function planIndexNowDelta(before, after, changedPaths,context={}) {
  const previous = new Map(published(before).map(g=>[g.slug,g]));
  const current = new Map(published(after).map(g=>[g.slug,g]));
  const paths = new Set(), reasons = [];
  const allGuides = () => {for(const s of current.keys()) paths.add(guidePath(s));};
  const markAll = reason => {reasons.push(reason);return {mode:'all',paths:[],reasons};};
  const removed = [...previous.keys()].filter(s=>!current.has(s));
  if(removed.length) reasons.push('Removed publication path(s) require explicit migration review: ' + removed.join(', '));
  const changed = [...current.values()].filter(g=>!previous.has(g.slug)||json(content(g))!==json(content(previous.get(g.slug))));
  for(const g of changed) paths.add(guidePath(g.slug));
  const oldCards = [...previous.values()].map(card), newCards = [...current.values()].map(card);
  if(json(oldCards)!==json(newCards))paths.add('/guides/');
  const homeState = gs => [gs.length,gs.reduce((n,g)=>n+(g.products??[]).length,0),gs.slice(0,6).map(g=>[g.slug,g.title,g.summary,g.category])];
  if(json(homeState([...previous.values()]))!==json(homeState([...current.values()])))paths.add('/');
  if(changed.length)reasons.push(changed.length+' materially changed published guide records');
  const oldMap=parseRelatedMap(context.relatedBefore), newMap=parseRelatedMap(context.relatedAfter);
  const oldRelated=oldMap?.entries,newRelated=newMap?.entries;
  if(oldRelated&&newRelated){
    for(const [slug,ids] of newRelated)if(current.has(slug)){
      const oldIds=oldRelated.get(slug)??[];
      const relatedTitleList=(ids,lookup)=>ids.filter(x=>lookup.has(x)).map(x=>[x,lookup.get(x).title]);
      if(json(relatedTitleList(ids,current))!==json(relatedTitleList(oldIds,previous)))paths.add(guidePath(slug));
    }
    for(const [slug] of oldRelated)if(!newRelated.has(slug)&&current.has(slug))paths.add(guidePath(slug));
  }
  if(context.compareQuickMarketChoices){
    const oldGuides=[...previous.values()], newGuides=[...current.values()];
    for(const g of newGuides)if(previous.has(g.slug)&&json(getMarketShoppingChoices(previous.get(g.slug),oldGuides))!==json(getMarketShoppingChoices(g,newGuides)))paths.add(guidePath(g.slug));
  }
  for(const f of changedPaths) {
    if(f==='src/data/products.json')continue;
    if(f==='src/pages/guides/[slug].astro'||f==='src/data/market-shopping.mjs'||f==='src/data/product-safety-holds.mjs'||f==='src/config/affiliate.ts'){
      allGuides();reasons.push('Shared guide rendering or shopping configuration: '+f);continue;
    }
    if(f==='src/data/related-guides.ts'){
      if(!oldRelated||!newRelated||oldMap.remainder!==newMap.remainder){allGuides();reasons.push('Related map code changed or cannot be safely scoped');}
      continue;
    }
    if(f==='src/data/decision-briefs.mjs'){
      const a=parseDecisionBriefBlocks(context.briefBefore), b=parseDecisionBriefBlocks(context.briefAfter);
      if(!a||!b||a.remainder!==b.remainder){allGuides();reasons.push('Shared brief rendering logic changed or map cannot be precisely scoped');}
      else for(const slug of new Set([...a.blocks.keys(),...b.blocks.keys()]))if(current.has(slug)&&a.blocks.get(slug)!==b.blocks.get(slug))paths.add(guidePath(slug));
      continue;
    }
    if(f==='src/data/guide-navigation.mjs'){paths.add('/guides/');allGuides();reasons.push('Shared navigation changed');continue;}
    if(f==='src/pages/guides/index.astro'){paths.add('/guides/');continue;}
    if(f==='src/pages/index.astro'){paths.add('/');continue;}
    if(/^src\/pages\/[^/]+\.astro$/.test(f)&&!f.endsWith('/404.astro')){paths.add('/'+f.split('/').at(-1).replace(/\.astro$/,'')+'/');continue;}
    if(/^src\/(?:layouts|components|styles)\//.test(f))return markAll('Shared site rendering changed: '+f);
    if(/^public\/images\/webp\/[^/]+\.webp$/.test(f)){
      const s=f.split('/').at(-1).replace(/\.webp$/,'');
      if(current.has(s)){paths.add(guidePath(s));paths.add('/guides/');if([...current.keys()].slice(0,6).includes(s))paths.add('/');}
      continue;
    }
    // Scripts, docs, data research files, workflow and sitemap/robots alone do not
    // mean unchanged article contents need to be re-notified.
    if(/^src\//.test(f)&&!/^src\/pages\/(?:rss|robots|sitemap)/.test(f)&&!f.endsWith('/404.astro')&&f!=='src/data/keyword-clusters.json')
      return markAll('Other shared source rendering change; conservative complete scope: '+f);
  }
  return {mode:'selected',paths:[...paths].sort(),reasons};
}

export function selectEligibleUrls(pageUrls, manifest, expectedSha) {
  if (!manifest || manifest.expectedSha!==expectedSha || !/^[a-f0-9]{40}$/.test(manifest.baseSha??'')) throw Error('Invalid or missing exact release delta');
  if (manifest.mode==='all') {
    if(!Array.isArray(manifest.reasons)||!manifest.reasons.length)throw Error('Full sitemap scope requires a real shared rendering reason');
    return pageUrls;
  }
  if(manifest.mode!=='selected'||!Array.isArray(manifest.paths))throw Error('Invalid selected delta');
  for(const route of manifest.paths) {
    if(typeof route!=='string'||!/^\/(?:[a-z0-9-]+\/)*$/.test(route))throw Error('Invalid same-host route in delta');
  }
  const requested=new Set(manifest.paths.map(p=>origin+p));
  return pageUrls.filter(u=>requested.has(u));
}

export function selectTrustedArtifactNames(artifactRows, trustedRunIds) {
  const trusted=new Set(trustedRunIds.map(id=>String(id).trim()).filter(id=>/^[1-9][0-9]*$/.test(id)));
  const names=new Set();
  for(const row of artifactRows){
    const [id,name,...extra]=String(row).trim().split('\t');
    if(!extra.length&&trusted.has(id)&&/^sp-indexnow-(?:confirmed|attempt)-[a-f0-9]{40}$/.test(name??''))names.add(name);
  }
  return [...names].sort();
}
export function chooseConfirmedBase(firstParentNewestFirst, artifactNames, expectedSha) {
  if (firstParentNewestFirst[0]!==expectedSha) throw Error('First-parent chain does not start at expected release');
  const confirmed=new Set(), attempted=new Set();
  for(const name of artifactNames){
    const m=String(name).trim().match(/^sp-indexnow-(confirmed|attempt)-([a-f0-9]{40})$/);
    if(!m)continue;
    (m[1]==='confirmed'?confirmed:attempted).add(m[2]);
  }
  return {
    confirmedBase:firstParentNewestFirst.slice(1).find(sha=>confirmed.has(sha))??null,
    alreadyAttempted:confirmed.has(expectedSha)||attempted.has(expectedSha),
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url)===process.argv[1]){
  if(process.argv[2]==='--filter-ledger'){
    if(process.argv.length!==5)throw Error('Expected artifact rows and trusted workflow-run IDs paths');
    const names=selectTrustedArtifactNames(fs.readFileSync(process.argv[3],'utf8').split('\n'),fs.readFileSync(process.argv[4],'utf8').split('\n'));
    if(names.length)console.log(names.join('\n'));
    process.exit(0);
  }
  const sha=process.env.EXPECTED_DEPLOYMENT_SHA;
  const destination=process.env.INDEXNOW_DELTA_FILE;
  if(!/^[a-f0-9]{40}$/.test(sha??'')||!destination)throw Error('Exact EXPECTED_DEPLOYMENT_SHA and INDEXNOW_DELTA_FILE required');
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:100*1024*1024}).trim();
  if(git('rev-parse','HEAD')!==sha)throw Error('Release checkout mismatch');
  const ledgerFile=process.env.INDEXNOW_LEDGER_FILE;
  if(!ledgerFile)throw Error('Artifact ledger lookup is required to avoid replay or lost deltas');
  const ledger=fs.readFileSync(ledgerFile,'utf8').split('\n').filter(Boolean);
  const selection=chooseConfirmedBase(git('rev-list','--first-parent',sha).split('\n'),ledger,sha);
  const baseSha=selection.confirmedBase??git('rev-parse',sha+'^1');
  const before=JSON.parse(git('show',baseSha+':src/data/products.json'));
  const after=JSON.parse(git('show',sha+':src/data/products.json'));
  const changedPaths=git('diff','--name-only',baseSha,sha).split('\n').filter(Boolean);
  const snapshot=(ref,path)=>{try{return git('show',ref+':'+path);}catch{return null;}};
  const manifest={expectedSha:sha,baseSha,...planIndexNowDelta(before,after,changedPaths,{
    relatedBefore:snapshot(baseSha,'src/data/related-guides.ts'),relatedAfter:snapshot(sha,'src/data/related-guides.ts'),
    briefBefore:snapshot(baseSha,'src/data/decision-briefs.mjs'),briefAfter:snapshot(sha,'src/data/decision-briefs.mjs'),
    compareQuickMarketChoices:!changedPaths.some(f=>['src/data/market-shopping.mjs','src/data/product-safety-holds.mjs'].includes(f)),
  })};
  manifest.baselineConfirmed=Boolean(selection.confirmedBase);
  manifest.alreadyAttempted=selection.alreadyAttempted;
  if(!selection.confirmedBase){manifest.mode='all';manifest.paths=[];manifest.reasons.push('No confirmed ancestor ledger yet; conservative one-time or recovery sitemap scope.');}
  if(process.env.GITHUB_ENV)fs.appendFileSync(process.env.GITHUB_ENV,'INDEXNOW_ALREADY_ATTEMPTED='+String(selection.alreadyAttempted)+'\n');
  fs.writeFileSync(destination,JSON.stringify(manifest,null,2)+'\n');
  console.log('IndexNow material delta: '+manifest.mode+'; '+manifest.paths.length+' explicit route(s); '+manifest.reasons.join('; '));
}
