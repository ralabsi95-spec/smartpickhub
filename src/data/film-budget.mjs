/** Convert entered money to integer minor units. @param {string|number} value @param {string} name */
function money(value, name) {
  const input = String(value ?? '').trim();
  if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(input)) throw new Error(`${name}: enter a non-negative amount with up to 2 decimal places.`);
  const [whole, decimal = ''] = input.split('.');
  return Number(whole) * 100 + Number(decimal.padEnd(2, '0'));
}
/** @param {string|number} value @param {string} name @param {number} min @param {number} max */
function count(value, name, min, max) {
  const input = String(value ?? '').trim();
  if (!/^\d+$/.test(input) || !Number.isSafeInteger(Number(input)) || Number(input) < min || Number(input) > max) throw new Error(`${name}: enter a whole number from ${min} to ${max}.`);
  return Number(input);
}
/** Calculate a buyer-entered instant-film budget in minor units.
 * @param {{plannedExposures:string|number, spareExposures?:string|number, includedExposures?:string|number, packExposures:string|number, cameraPrice:string|number, packPrice:string|number}} input
 */
export function filmBudget({ plannedExposures, spareExposures = '0', includedExposures = '0', packExposures, cameraPrice, packPrice }) {
  const planned = count(plannedExposures, 'Planned exposures', 1, 10000);
  const spare = count(spareExposures, 'Optional spare exposures', 0, 10000);
  const required = planned + spare;
  const included = count(includedExposures, 'Included exposures', 0, 10000);
  const perPack = count(packExposures, 'Exposures per pack or multipack', 1, 500);
  const cameraCost = money(cameraPrice, 'Camera or bundle price');
  const packCost = money(packPrice, 'Film pack price');
  const packsToBuy = Math.ceil(Math.max(0, required - included) / perPack);
  const usableExposures = included + packsToBuy * perPack;
  const extraFilmCost = packsToBuy * packCost;
  const totalCost = cameraCost + extraFilmCost;
  return { planned, spare, required, included, perPack, packsToBuy, usableExposures, unusedExposures: usableExposures - required, extraFilmCost, totalCost, filmCostPerExposure: packCost / perPack, totalCostPerPlannedExposure: totalCost / planned };
}
