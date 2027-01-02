import {productAnchorIds} from './guide-navigation.mjs';
import {eligibleMarketplaceIdentifier} from './marketplace-eligibility.mjs';
export const ESPRESSO_COMPATIBILITY_SLUG='espresso-coffee-machines-us-uk';
const regionalGuides={US:'espresso-portafilters-and-prep-tools-us',UK:'espresso-portafilters-and-prep-tools-uk-buying-guide'};
// Exact explicit maker fit-list intersections. No inference from diameter
// or from an alternate market. Absence is not proof of incompatibility.
const selected=[
  {"machine": "Breville Bambino BES450 / Sage Bambino BES450", "US": "BES450", "UK": "BES450", "usParts": ["SP0001518", "SP0024834"], "ukParts": ["SP0024834"]},
  {"machine": "Sage Bambino Plus (UK SES500) / Breville Bambino Plus (US BES500)", "US": "BES500", "UK": "SES500", "usParts": ["SP0001518", "SP0024834"], "ukParts": ["SP0024834"]},
  {"machine": "Sage Barista Express (UK SES870) / Breville Barista Express (US BES870)", "US": "BES870", "UK": "SES870", "usParts": ["SP0001519"], "ukParts": ["SP0001518", "SP0001519"]},
  {"machine": "Sage Barista Express Impress SES876 / Breville BES876", "US": "BES876", "UK": "SES876", "usParts": ["SP0001519"], "ukParts": []},
  {"machine": "Sage Barista Pro (UK SES878) / Breville Barista Pro (US BES878)", "US": "BES878", "UK": "SES878", "usParts": ["SP0001518", "SP0001519"], "ukParts": ["SP0001518", "SP0001519"]},
  {"machine": "Sage Barista Touch SES880 / Breville BES880", "US": "BES880", "UK": "SES880", "usParts": ["SP0001518", "SP0001519"], "ukParts": ["SP0001518", "SP0001519"]},
  {"machine": "Sage Barista Touch Impress SES881 / Breville BES881", "US": "BES881", "UK": "SES881", "usParts": ["SP0001518", "SP0001519"], "ukParts": []},
  {"machine": "Breville Dual Boiler BES920XL / Sage Dual Boiler BES920", "US": "BES920XL", "UK": "BES920", "usParts": ["SP0016051"], "ukParts": ["SP0016051"]},
  {"machine": "Sage Oracle Jet (UK SES985) / Breville Oracle Jet (US BES985)", "US": "BES985", "UK": "SES985", "usParts": ["SP0016051"], "ukParts": ["SP0016051"]},
  {"machine": "Breville BEP501BTR1BNA1 Bambino Plus and Baratza Encore ESP US bundle", "US": "BEP501BTR1BNA1", "UK": null, "usParts": ["SP0024834"], "ukParts": []},
  {"machine": "Breville BEP920BSS1BUS1 Dual Boiler and Smart Grinder Pro US bundle", "US": "BEP920BSS1BUS1", "UK": null, "usParts": ["SP0016051"], "ukParts": []},

];
const labels={SP0001518:'54 mm single-wall',SP0001519:'54 mm dual-wall (Barista)',SP0024834:'54 mm dual-wall (Bambino)',SP0016051:'58 mm sandblasted'};
const names={US:{
 SP0001518:'Breville SP0001518 54mm one-cup single-wall filter basket',
 SP0001519:'Breville SP0001519 54mm one-cup dual-wall filter basket',
 SP0024834:'Breville SP0024834 54mm one-cup dual-wall Bambino filter basket',
 SP0016051:'Breville SP0016051 58mm one-cup sandblasted filter basket'
},UK:{
 SP0001518:'Sage SP0001518 54mm one-cup single-wall filter basket',
 SP0001519:'Sage SP0001519 54mm one-cup dual-wall filter basket',
 SP0024834:'Sage SP0024834 54mm one-cup dual-wall Bambino filter basket',
 SP0016051:'Sage SP0016051 58mm one-cup sandblasted filter basket'
}};
/** @typedef {{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}} Product */
/** @typedef {{slug:string,products?:Product[],publicationStatus?:string,editorialStatus?:string}} Guide */
/** @param {Guide} guide @param {string[]} productIds @param {Guide[]} guides */
export function espressoCompatibilityRows(guide,productIds,guides){
 if(guide.slug!==ESPRESSO_COMPATIBILITY_SLUG)return [];
 const regions={};
 for(const market of ['US','UK']){
  const local=guides.find(g=>g.slug===regionalGuides[market]&&g.publicationStatus==='published'&&g.editorialStatus==='Approved for publication');
  if(!local?.products)throw Error('Missing published regional espresso prep guide: '+market);
  const anchors=productAnchorIds(local.products);
  const records=new Map();
  for(const code of Object.keys(labels)){
   const idx=local.products.findIndex(p=>p.name===names[market][code]);
   const p=local.products[idx];
   if(!p?.source||!anchors[idx]||!p[market.toLowerCase()+'_identifier'])throw Error('Missing exact regional espresso basket: '+market+' '+code);
   records.set(code,{code,label:labels[code],href:'/guides/'+local.slug+'/#'+anchors[idx],shopping:!!eligibleMarketplaceIdentifier(p,market.toLowerCase())});
  }
  regions[market]=records;
 }
 return selected.map(r=>{
  const i=guide.products?.findIndex(p=>p.name===r.machine)??-1;
  const p=guide.products?.[i];
  if(!p||!p.source||!productIds[i])throw Error('Missing exact espresso machine: '+r.machine);
  if((r.US&&!p.us_identifier)||(r.UK&&!p.uk_identifier))throw Error('Missing regional espresso machine: '+r.machine);
  const part=(market,code)=>regions[market].get(code);
  return {...r,anchor:productIds[i],USParts:r.usParts.map(c=>part('US',c)),UKParts:r.ukParts.map(c=>part('UK',c))};
 });
}
