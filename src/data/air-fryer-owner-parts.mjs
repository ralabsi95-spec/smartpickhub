import { eligibleMarketplaceIdentifier } from "./marketplace-eligibility.mjs";

// Exact manufacturer-documented owner replacement parts from the approved catalogue.
// Groups represent the listed regional models only, never an assertion of interchangeability.
export const AIR_FRYER_PARTS_SLUG = 'air-fryers-us-uk';
export const partGroups = [
  {id:'af400uk',market:'UK',label:'AF400UK'},
  {id:'sl400uk',market:'UK',label:'SL400UK'},
  {id:'sl451uk',market:'UK',label:'SL451UK'},
  {id:'af500uk',market:'UK',label:'AF500UK'},
  {id:'dz550',market:'US',label:'DZ550 / DZ550C'},
  {id:'dz071',market:'US',label:'DZ070 / DZ071 / DZ070C / DZ071C'},
  {id:'af140',market:'US',label:'AF140 / AF141 / AF140C / AF141C / AF141H / AF142 / AF142C'},
  {id:'odorerase',market:'US',label:'Instant 140-3089-01'}
];
/** @type {Array<[string,string,string,string[]]>} */
const entries = [
  ['Ninja AF400UK 4412CY400EUUK Replacement Left Drawer','4412CY400EUUK','Left drawer',['af400uk']],
  ['Ninja AF400UK 4413CY400EUUK Replacement Right Drawer','4413CY400EUUK','Right drawer',['af400uk']],
  ['Ninja SL400UK 4797CY400EUK Replacement Drawer','4797CY400EUK','Drawer (plate excluded)',['sl400uk']],
  ['Ninja SL400UK 4798CY400EUK Crisper Plate','4798CY400EUK','Crisper plate',['sl400uk','sl451uk']],
  ['Ninja SL400UK 4799CY400EUK Air Fryer Rack','4799CY400EUK','Rack',['sl400uk','sl451uk']],
  ['Ninja AF500UK OEM replacement drawer 4902HG500EUK','4902HG500EUK','Drawer (divider and plates excluded)',['af500uk']],
  ['Ninja DZ550 100JN550 Replacement Left Basket','100JN550','Left basket',['dz550']],
  ['Ninja DZ550 101JN550 Replacement Right Basket','101JN550','Right basket',['dz550']],
  ['Ninja DZ550 102JN550 DualZone XL Crisper Plate','102JN550','Crisper plate',['dz550']],
  ['Ninja DZ071 133HG070 Middle Basket Divider','133HG070','Middle divider',['dz071']],
  ['Ninja DZ071 270CY070 Crisper Tray With Side Indents','270CY070','Tray with side indents',['dz071']],
  ['Ninja DZ071 OEM crisper tray 131HG070 without side indents','131HG070','Tray without side indents',['dz071']],
  ['Ninja 337CY140 Replacement Air Fryer Basket','337CY140','Replacement basket',['af140']],
  ['Instant OdorErase 6qt Replacement Four Filter Set','Four-filter set','Filters (not a generic six-quart filter)',['odorerase']]
];

/** @param {{slug?:string,products?:Array<{name:string,source?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}>}} guide @param {string[]} ids */
export function ownerPartRows(guide,ids) {
  if (guide.slug !== AIR_FRYER_PARTS_SLUG) return [];
  return entries.flatMap(([name,part,kind,groups]) => {
    const i = guide.products?.findIndex(p=>p.name===name) ?? -1;
    const p=guide.products?.[i];
    const g=groups.map(id=>partGroups.find(x=>x.id===id));
    const market=g[0]?.market;
    if(!p || !p.source?.startsWith('https://') || !ids[i] || !market || g.some(x=>!x || x.market!==market) || !(market==='UK'?p.uk_identifier:p.us_identifier) || p.marketOnly!==market.toLowerCase()) throw Error('Missing exact regional owner part, source or anchor: '+name);
    if (!isOwnerPartEligible(p,market)) return [];
    return [{name:String(name),part:String(part),kind:String(kind),groups:groups.map(String),market,models:g.map(x=>x?.label).join('; '),source:p.source,anchor:ids[i]}];
  });
}
/** @param {{name?:string,us_identifier?:string,uk_identifier?:string,marketOnly?:string}} product @param {string} market */
export function isOwnerPartEligible(product,market) {
  return (market==='UK'||market==='US') && Boolean(eligibleMarketplaceIdentifier(product,market==='UK'?'uk':'us'));
}
/** @param {{market:string,groups:string[]}} row @param {string} market @param {string} group */
export function matchesOwnerPart(row,market,group) {
  return (!market || market===row.market) && (!group || row.groups.includes(group));
}
