/** A purchase hold retains the full catalogue record and affiliate identifiers.
 * It prevents promotion while the exact unit cannot be verified against a dated
 * official recall. Release only when documented exact-unit eligibility is established.
 */
const holds = new Map([
  // These exact cards have only a US destination; an availability hold does not imply recall.
  ['GE APFA08YBMW 5,300 SACC', {kind:'availability', source:'https://www.geappliances.com/appliance/GE-5-300-SACC-Portable-Air-Conditioner-for-Small-Rooms-up-to-150-sq-ft-8-000-BTU-ASHRAE-APFA08YBMW', label:'GE US APFA08YBMW legacy model notice', notice:'GE states the exact US APFA08YBMW model is no longer being manufactured. Retained as a legacy comparison record; purchase links paused, current seller and service not verified. This is a lifecycle notice, not a recall.'}],
  ['GE APHS08WWF 8,000 DOE SACC', {kind:'availability', source:'https://www.geappliances.com/appliance/GE-8-000-BTU-DOE-SACC-Portable-Air-Conditioner-for-Medium-Rooms-up-to-350-sq-ft-APHS08WWF', label:'GE US APHS08WWF legacy model notice', notice:'GE states the exact US APHS08WWF model is no longer being manufactured. Retained as a legacy comparison record; purchase links paused, current seller and service not verified. This is a lifecycle notice, not a recall.'}],
  ['GE GFQ14ESSNWW 2.4 cu ft washer condenser dryer combo', {kind:'availability', source:'https://www.geappliances.com/appliance/GE-24-2-4-cu-ft-Capacity-Front-Load-Washer-Condenser-Dryer-Combo-GFQ14ESSNWW', label:'GE manufacturer legacy model notice', notice:'Manufacturer states this model is no longer being manufactured. Retained for existing appliance fit comparison; new purchase links paused, current seller and service not verified.'}],
  ['Haier HLC1700AXS 2.0 cu ft washer condenser dryer', {kind:'availability', source:'https://www.haierappliances.com/appliance/24-2-0-cu-ft-Front-Load-Washer-Dryer-Combo-HLC1700AXS', label:'Haier manufacturer legacy model notice', notice:'Manufacturer states this model is no longer being manufactured. Retained for existing appliance fit comparison; new purchase links paused, current seller and service not verified.'}],
  ['Branch Ergonomic Chair standard US', {
    source: 'https://www.cpsc.gov/Recalls/2026/Branch-Recalls-Ergonomic-Chairs-Due-to-Fall-Hazard',
    label: 'CPSC recall 26-735 (September 3, 2026)',
    notice: 'Purchase links are paused for the standard Branch Ergonomic Chair. The US CPSC recall covers specified V5/V6 SKUs manufactured September 10, 2025 through April 22, 2026 with incorrectly installed backrest anchors. Do not buy or use an affected chair; check the official SKU/date criteria and contact Branch for the recall remedy. A general marketplace search cannot establish whether an individual unit is unaffected. This is not a recall of every Branch chair or a safety guarantee for other models.'
  }]
]);
/** @param {{name?: string}} product */
export function productSafetyHold(product) {
  return holds.get(product?.name ?? '') ?? null;
}
