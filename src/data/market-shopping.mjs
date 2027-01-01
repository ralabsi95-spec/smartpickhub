import { productSafetyHold } from './product-safety-holds.mjs';
// Explicit subject equivalences, not product or voltage equivalences.
// Exact same-subject regional suffix pairs are resolved automatically below.
const alternateSubjects = [
  ['cooker-hoods-uk-buying-guide', 'range-hoods-us'],
  ['built-in-ovens-uk-buying-guide', 'wall-ovens-us'],
  ['induction-hobs-uk-buying-guide', 'induction-cooktops-us'],
  ['microwaves-uk-buying-guide', 'countertop-microwaves-us'],
  ['home-printers-us-uk', 'small-office-laser-printers-us'],
  ['hand-blenders-uk-buying-guide', 'immersion-blenders-us'],
  ['tyre-pressure-gauges-uk-buying-guide', 'tire-pressure-gauges-us'],
  ['electric-tin-openers-uk-buying-guide', 'electric-can-openers-us'],
  ['cabin-luggage-uk-airline-size-buying-guide', 'carry-on-luggage-us'],
  ['tyre-inflators-uk-buying-guide', 'tire-inflators-us'],
  ['electric-blankets-uk-buying-guide', 'heated-blankets-us'],
  ['mini-ovens-uk-buying-guide', 'toaster-ovens-us'],
  ['bean-to-cup-coffee-machines-uk-buying-guide', 'automatic-espresso-machines-us'],
  ['exercise-bikes-uk-buying-guide', 'stationary-exercise-bikes-us'],
  ['wall-scanners-uk-buying-guide', 'stud-finders-us'],
  ['water-filter-jugs-uk-buying-guide', 'water-filter-pitchers-us'],
  ['passive-cool-boxes-uk-buying-guide', 'ice-coolers-us'],
  ['portable-electric-heaters-uk-buying-guide', 'portable-electric-space-heaters-us'],
  ['tabletop-dishwashers-uk-buying-guide', 'countertop-dishwashers-us'],
  ['emergency-radios-uk-buying-guide', 'emergency-weather-radios-us'],
  ['power-cut-torches-lanterns-uk-buying-guide', 'power-outage-flashlights-lanterns-us'],
  ['unheated-clothes-airers-uk-buying-guide', 'clothes-drying-racks-us'],
  ['whole-house-mvhr-systems-uk', 'whole-house-erv-hrv-systems-us'],
];
const explicit = new Map(alternateSubjects.flatMap(([a,b]) => [[a,b],[b,a]]));

/** Category searches are deliberately not product recommendations.
 * Only the opposite market of a single-region guide lacking a comparable guide uses these.
 * Future single-market topics use the readable subject slug if not listed here.
 */
const categorySearch = {
  'best-wet-dry-floor-cleaners-us': 'wet dry hard floor cleaner',
  'small-office-laser-printers-us': 'office laser printer',
  'washer-dryers-uk-buying-guide': 'washer dryer combo',
  'fridge-freezers-uk-buying-guide': 'freestanding refrigerator freezer',
  'integrated-fridge-freezers-uk-buying-guide': 'built in refrigerator freezer',
  'american-style-fridge-freezers-uk-buying-guide': 'French door refrigerator freezer',
  'standalone-freezers-uk-buying-guide': 'chest upright freezer',
  'primary-sump-pumps-us': 'sump pump',
  'battery-backup-sump-pumps-us': 'battery backup sump pump system',
  'heat-pump-water-heaters-us': 'heat pump water heater',
  'electric-tank-water-heaters-us': 'electric storage water heater',
  'gas-storage-water-heaters-us': 'gas storage water heater',
  'gas-tankless-water-heaters-us': 'gas instantaneous water heater',
  'electric-tankless-water-heaters-us': 'electric instantaneous water heater',
  'mini-tank-water-heaters-us': 'small under sink electric storage water heater',
  'indirect-water-heaters-us': 'indirect hot water cylinder',
  'garage-door-openers-us': 'garage door opener',
  'smart-garage-door-controllers-us': 'smart garage door controller',
  'manual-lever-espresso-makers-us': 'manual lever espresso maker',
  'espresso-portafilters-and-prep-tools-us': 'espresso portafilter and preparation tools',
  'water-powered-backup-sump-pumps-us': 'water powered backup sump pump',
  'sump-pit-high-water-alarms-us': 'sump water level alarm',
  'backup-sump-pump-batteries-us': 'sump pump backup battery',
  'cordless-window-vacuums-uk-buying-guide': 'cordless window vacuum',
  'white-noise-machines-us': 'white noise machine',
  'under-sink-water-filters-us': 'under sink water filter',
  'heated-clothes-airers-uk-buying-guide': 'electric heated clothes drying rack',
};

const focus = slug => slug === 'cabin-luggage-uk-airline-size-buying-guide'
  ? 'uk'
  : slug.endsWith('-us-uk') ? null : /-uk(?:-buying-guide)?$/.test(slug)
    ? 'uk' : /-us(?:-buying-guide)?$/.test(slug) ? 'us' : null;
const stem = slug => slug.replace(/-(?:us|uk)(?:-buying-guide)?$/, '');
const published = guide => guide.publicationStatus === 'published' && guide.editorialStatus === 'Approved for publication';
const usable = (product, market) =>
  !productSafetyHold(product) && Boolean(product?.[market + '_identifier']?.trim()) &&
  (!product.marketOnly || product.marketOnly === market);

/** Pick known regional models, never transplant an unverified opposite-market product identifier.
 * A UK-focused guide with historical US search links sends the US shopper to a matching US guide
 * if available; if not, offer a transparently unreviewed category search. Existing per-product
 * affiliate destinations are left intact. Other guides may use the currently documented identifiers.
 */
export function getMarketShoppingChoices(guide, guides) {
  const local = focus(guide.slug);
  const available = guides.filter(published);
  return ['us', 'uk'].map(market => {
    const label = market.toUpperCase();
    const currentProducts = guide.products.filter(p => usable(p, market));
    const other = local !== null && local !== market;
    if (!other && currentProducts.length) {
      return {market,label,kind:'current',identifier:currentProducts[0][market+'_identifier'],
        productName:currentProducts[0].name,guideSlug:guide.slug,guideTitle:guide.title};
    }
    const explicitSlug = explicit.get(guide.slug);
    const pair = available.find(g => g.slug === explicitSlug && g.products.some(p => usable(p,market))) ??
      available.find(g => g.slug !== guide.slug && focus(g.slug) === market &&
        stem(g.slug) === stem(guide.slug) && g.products.some(p => usable(p,market)));
    if (pair) {
      const p = pair.products.find(p => usable(p,market));
      return {market,label,kind:'paired',identifier:p[market+'_identifier'],productName:p.name,
        guideSlug:pair.slug,guideTitle:pair.title};
    }
    // If the page is explicitly one-country focused, an opposite-market search phrase
    // from a historical record isn't evidence of an equivalent electrical variant.
    const subject = categorySearch[guide.slug] ??
      stem(guide.slug).replace(/-us-uk$/, '').replace(/^best-/, '').replace(/-/g, ' ').trim();
    return {market,label,kind:'category',identifier:subject,productName:null,guideSlug:null,guideTitle:null,
      installerCheck: /water heater|hot water cylinder|sump pump|garage door opener|garage door controller/.test(subject)};
  });
}
