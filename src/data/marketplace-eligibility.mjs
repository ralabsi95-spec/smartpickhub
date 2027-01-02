import { productSafetyHold } from './product-safety-holds.mjs';

// Exact catalogue-name + region holds preserve the stored identifiers. These
// are lifecycle/evidence holds, not recalls or assertions of retailer stock.
const regionalHolds = new Map([
  ['Epson EF-21G Mini Laser Projector', {
    us: {
      kind: 'discontinued',
      reason: 'discontinued model',
      notice: 'Epson US labels EF21 models V11HB35320 (Opal Green) and V11HB35020 (Diamond White) discontinued. The documented UK EF-21G V11HB35340 is a separate regional model. US shopping links are paused; this is a lifecycle notice, not a recall.',
      sources: [
        { label: 'Epson US EF21 V11HB35320 notice', url: 'https://epson.com/For-Home/Projectors/Home-Cinema/Epson-EpiqVision-Mini-EF21-Portable-Smart-Laser-Projector-%E2%80%93-Opal-Green/p/V11HB35320' },
        { label: 'Epson US EF21 V11HB35020 notice', url: 'https://epson.com/For-Home/Projectors/Home-Cinema/Epson-EpiqVision-Mini-EF21-Portable-Smart-Laser-Projector-%E2%80%93-Diamond-White/p/V11HB35020' }
      ]
    }
  }],
  ['Epson EF-30 Smart Personal Projector', {
    uk: {
      kind: 'unverified',
      reason: 'regional model not verified',
      notice: 'Epson US documents EF-30 SKU V11HC43920, but an exact UK regional SKU and current local seller have not been verified. UK shopping links are paused pending evidence; this is not a discontinued-model or recall finding.',
      sources: [
        { label: 'Epson US EF-30 V11HC43920 specifications', url: 'https://epson.com/For-Home/Projectors/Streaming-Entertainment/EF-30-Smart-Personal-Projector/p/V11HC43920' }
      ]
    }
  }]
]);

/** @param {{name?: string}} product @param {'us'|'uk'} market */
export function regionalMarketplaceHold(product, market) {
  return regionalHolds.get(product?.name ?? '')?.[market] ?? null;
}

/** @param {{name?: string}} product */
export function productRegionalHolds(product) {
  return (/** @type {const} */ (['us','uk'])).flatMap(market => {
    const hold = regionalMarketplaceHold(product, market);
    return hold ? [{market, ...hold}] : [];
  });
}

/** @param {{name?: string, us_identifier?:string, uk_identifier?:string, marketOnly?:string}} product @param {'us'|'uk'} market */
export function eligibleMarketplaceIdentifier(product, market) {
  if (market !== 'us' && market !== 'uk') return undefined;
  if (productSafetyHold(product) || regionalMarketplaceHold(product, market) ||
      (product?.marketOnly && product.marketOnly !== market)) return undefined;
  const identifier = product?.[market + '_identifier'];
  return typeof identifier === 'string' && identifier.trim() ? identifier : undefined;
}

/** @param {{name?: string, verdict?:string, bestFor?:string}} product */
export function marketplaceDescription(product) {
  const global = productSafetyHold(product);
  if (global) return global.notice; // exact prior global semantics
  const description = product.verdict ?? product.bestFor ?? '';
  const notes = productRegionalHolds(product).map(hold => hold.notice);
  return [description, ...notes].filter(Boolean).join(' ') || undefined;
}

/** Undifferentiated external product lists cannot represent a region-limited hold. */
export function hasRegionalMarketplaceHold(product) {
  return productRegionalHolds(product).length > 0;
}
