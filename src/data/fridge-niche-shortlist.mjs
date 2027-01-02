// Editorial examples established from the exact UK catalogue and its maker sources.
// Niche dimensions are documentation categories, not a measured fit calculator.
export const FRIDGE_SHORTLIST_SLUG = 'integrated-fridge-freezers-uk-buying-guide';
export const nicheFamilies = [
  {id:'1775', label:'1775 × 560 × 550 mm'},
  {id:'1780', label:'1780 × 560 × 550 mm'},
  {id:'liebherr-range', label:'1772–1788 × 560–570 × 550 mm'},
  {id:'1940', label:'1940 × 560 × 550 mm'}
];

const examples = [
  ['Bosch KIN86NFE0G','1775','fixed',184,76],
  ['Bosch KIN86NSE0G','1775','sliding',184,76],
  ['Bosch KIN85NFE0G built-in fridge freezer','1775','fixed',150,99],
  ['Bosch KIN85NSE0G built-in fridge freezer','1775','sliding',150,99],
  ['Bosch KIN86VFE0G built-in fridge freezer','1775','fixed',184,76],
  ['Bosch KIN86VSE0G built-in fridge freezer','1775','sliding',184,76],
  ['NEFF KI7851FE0G integrated fridge freezer','1775','fixed',150,99],
  ['NEFF KI7851SE0G integrated fridge freezer','1775','sliding',150,99],
  ['AEG OSC6L185ES integrated 50/50 Low Frost fridge freezer','1780','sliding',158,104],
  ['AEG OSC6L181ES integrated Low Frost fridge freezer','1780','sliding',198,73],
  ['AEG OSC6N181ES integrated frost-free fridge freezer','1780','sliding',195,62],
  ['Liebherr ICe 5103 Pure integrated fridge freezer','liebherr-range','fixed',183.3,81.1],
  ['Liebherr ICNb 5123 Plus NoFrost integrated fridge freezer','liebherr-range','fixed',183.3,69.9],
  ['Liebherr ICBNdi 5163 Prime integrated fridge freezer','liebherr-range','fixed',104.1,70.9,71.2],
  ['NEFF KI7962FD0G tall integrated fridge freezer','1940','fixed',215,75],
  ['Siemens KI96NVFD0G tall integrated fridge freezer','1940','fixed',215,75],
  ['Siemens KI96NNSE0 tall integrated fridge freezer','1940','sliding',215,75]
];

/** @param {{slug?:string,products?:Array<{name:string,source?:string}>}} guide @param {string[]} ids */
export function fridgeShortlistRows(guide, ids) {
  if (guide.slug !== FRIDGE_SHORTLIST_SLUG) return [];
  return examples.map(([name,niche,hinge,fresh,frozen,chill]) => {
    const index = guide.products?.findIndex(p=>p.name === name) ?? -1;
    const product = guide.products?.[index];
    if (!product || !product.source?.startsWith('https://') || !ids[index]) {
      throw new Error('Missing exact UK shortlist model, source or anchor: ' + name);
    }
    return { name: String(name), niche:String(niche), hinge:String(hinge), fresh:Number(fresh),
      frozen:Number(frozen), chill:chill === undefined ? null : Number(chill), source:product.source, anchor:ids[index] };
  });
}
/** @param {{niche:string,hinge:string}} row @param {string} niche @param {string} hinge */
export function matchesFridgeShortlist(row,niche,hinge) {
  return (!niche || row.niche === niche) && (!hinge || row.hinge === hinge);
}
