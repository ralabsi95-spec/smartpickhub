import {normalizeGuideSearch} from './guide-navigation.mjs';

const words=s=>s.split(' ').filter(Boolean);
// Restrict to token-like product codes, not typical capacity or dimensions.
// A candidate only influences result order, never matching or compatibility.
const codeLike=s=>s.length>=3&&/[a-z]/.test(s)&&/\d/.test(s)&&!/^\d+(?:ml|cl|dl|l|kg|mg|lb|oz|qt|gal|mm|cm|ft|in|hz|khz|mhz|ghz|gb|tb|mb|w|wh|kw|mah|ah|va|v|a|k|mp|p|x\d+)$/.test(s);

/** @param {{title?:string,products?:Array<{name?:string,us_identifier?:string,uk_identifier?:string}>}} guide */
export function guideRelevanceData(guide) {
  const codes=new Set();
  for(const p of guide.products??[]) for(const value of [p.name,p.us_identifier,p.uk_identifier]){
    // Treat a hyphenated/slashed model as one candidate, while retaining the
    // individual letter/digit components where they themselves look like codes.
    for(const raw of String(value??'').match(/[\p{L}\p{N}]+(?:[-/.][\p{L}\p{N}]+)*/gu)??[]){
      const norm=normalizeGuideSearch(raw);
      for(const token of [...words(norm),norm.replace(/ /g,'')])if(codeLike(token))codes.add(token);
    }
  }
  const titleText=normalizeGuideSearch(guide.title);
  const topicLength=normalizeGuideSearch(String(guide.title??'').split(':')[0]).length;
  return {titleText,topicLength,modelTokens:[...codes].join(' ')};
}
const whole=(set,q)=>set.has(q);
// A deliberately narrow plural variant for title ordering only. The existing
// matching semantics are unchanged and no additional card becomes visible.
function titleWord(set,q) {
  if(whole(set,q))return true;
  if(!/^[a-z]{3,}$/.test(q))return false;
  if(set.has(q+'s')||set.has(q+'es'))return true;
  if(q.endsWith('y')&&set.has(q.slice(0,-1)+'ies'))return true;
  if(q.endsWith('ies')&&set.has(q.slice(0,-3)+'y'))return true;
  if(q.endsWith('s')&&!/(ss|us|is)$/.test(q)&&set.has(q.slice(0,-1)))return true;
  return false;
}
/** @typedef {{titleText?:string,topicLength?:number,modelTokens?:string,search?:string,index:number}} RelevanceCard */
/** @param {RelevanceCard} card @param {string} normalizedQuery */
function relevance(card,normalizedQuery) {
  const queryWords=[...new Set(words(normalizedQuery))];
  const title=card.titleText??'',titleWords=new Set(words(title));
  const topic=title.slice(0,card.topicLength??title.length),topicWords=new Set(words(topic));
  const topicCount=queryWords.filter(q=>titleWord(topicWords,q)).length;
  const titleCount=queryWords.filter(q=>titleWord(titleWords,q)).length;
  const exactTopicPhrase=queryWords.length>1&&(' '+topic+' ').includes(' '+normalizedQuery+' ');
  const allTopic=topicCount===queryWords.length;
  const allTitle=titleCount===queryWords.length;
  const codes=new Set(words(card.modelTokens??''));
  const compact=normalizedQuery.replace(/ /g,'');
  const codeQueries=queryWords.filter(codeLike);
  const exactModel=(codeLike(compact)&&codes.has(compact))||(codeQueries.length>0&&codeQueries.every(q=>codes.has(q)));
  // Main topic (title before a colon) beats incidental subtitle wording.
  // Treat singular/plural variants alike for one-word searches so an
  // accessory's singular title doesn't outrank the earlier core guide.
  // Exact product codes and full-title words precede fallback partial matches.
  const bounded=' '+(card.search??'')+' ';
  const exactSearchCount=queryWords.filter(q=>titleWord({has:word=>bounded.includes(' '+word+' ')},q)).length;
  return [exactTopicPhrase?1:0,allTopic?1:0,exactModel?1:0,allTitle?1:0,topicCount,titleCount,exactSearchCount];
}
/** @template {RelevanceCard} T @param {T[]} matchingCards @param {string} query
 * @returns {T[]} Reorders only the supplied matching cards; never filters.
 */
export function orderGuideMatches(matchingCards,query) {
  const normalized=normalizeGuideSearch(query);
  // One character is usually a broad partial match. Keep it cheap and stable.
  if(normalized.length<2)return [...matchingCards].sort((a,b)=>a.index-b.index);
  const ranked=matchingCards.map(card=>({card,score:relevance(card,normalized)}));
  ranked.sort((a,b)=>{
    for(let i=0;i<a.score.length;i++)if(a.score[i]!==b.score[i])return b.score[i]-a.score[i];
    return a.card.index-b.card.index;
  });
  return ranked.map(x=>x.card);
}
