import { productSafetyHold } from './product-safety-holds.mjs';

// Exact catalogue-name + region holds preserve the stored identifiers. These
// are lifecycle/evidence holds, not recalls or assertions of retailer stock.
const regionalHolds = new Map([
  ["Kingston XS2000 Portable SSD", {"us": {"kind": "discontinued", "reason": "discontinued exact 2TB model", "notice": "Kingston explicitly lists the exact 2TB SXS2000/2000G discontinued; existing owner information and stored identifiers are retained. Remaining retail stock is not evidence of current production. This lifecycle notice is not a recall or all-seller stock assertion.", "sources": [{"label": "Kingston exact 2TB discontinued lookup", "url": "https://www.kingston.com/en/memory/search/discontinuedmodels?partId=SXS2000%2F2000G"}, {"label": "US DigiKey lifecycle", "url": "https://www.digikey.com/en/products/detail/kingston-technology/SXS2000-2000G/21705094"}]}, "uk": {"kind": "discontinued", "reason": "discontinued exact 2TB model", "notice": "Kingston explicitly lists the exact 2TB SXS2000/2000G discontinued; existing owner information and stored identifiers are retained. Remaining retail stock is not evidence of current production. This lifecycle notice is not a recall or all-seller stock assertion.", "sources": [{"label": "Kingston exact UK 2TB discontinued lookup", "url": "https://www.kingston.com/unitedkingdom/en/memory/search/discontinuedmodels?partId=SXS2000%2F2000G"}]}}],
  ["Bosch SMV6ZCX01G Series 6 integrated dishwasher", {"uk": {"kind": "unverified", "reason": "Exact UK new-unit purchase route not established", "notice": "Manufacturer says product no longer available; Ruislip labels discontinued and Appliance City substitutes SMV6ZCX10G. Exact original new stock not established, leave original as owner reference without shopping promotion.", "sources": [{"label": "Bosch exact old model", "url": "https://www.bosch-home.co.uk/en/product/dishwashers/built-in-dishwashers/built-in-dishwashers-60cm-width/SMV6ZCX01G"}, {"label": "Ruislip old model discontinued", "url": "https://www.ruislipappliances.com/products/SMV6ZCX01G.htm"}, {"label": "Appliance City substitution notice", "url": "https://www.appliancecity.co.uk/dishwashers/fully-integrated-dishwashers/bosch-60cm-series-6-fully-integrated-dishwasher-smv6zcx01g/"}]}}],
  ["Miele G 7185 SCVi XXL AutoDos integrated dishwasher", {"uk": {"kind": "unverified", "reason": "Exact UK new-unit purchase route not established", "notice": "Manufacturer says permanently out of stock; Appliance Superstore labels discontinued, RGB Direct out of stock. Exact original new stock not established, leave original as owner reference and compare verified current G7655.", "sources": [{"label": "Miele exact old model", "url": "https://www.miele.co.uk/product/12423770/fully-integrated-dishwasher-xxl-g-7185-scvi-xxl-autodos-stainless-steel"}, {"label": "Appliance Superstore discontinuation", "url": "https://www.appliancesuperstore.co.uk/miele-g7185scvi-xxl-built-in-dishwasher/"}, {"label": "RGB Direct old model unavailable", "url": "https://rgbdirect.co.uk/product/miele_g7185scvi_built-in_fully_integrated_dishwasher.html"}]}}],
  ["Panasonic WES9173PC ARC5 replacement outer foil", {"us": {"kind": "unverified", "reason": "exact US part suffix not verified", "notice": "Panasonic current maker page SKU/body identifies WES9173P, while the indexed title and historical catalogue record use WES9173PC. Exact PC identity, host compatibility and current independent US purchase evidence remain unresolved; US shopping is paused, original identifier and source retained. Do not assume P and PC are interchangeable. This is not a confirmed discontinuation, recall or all-seller stock claim.", "sources": [{"label": "Panasonic current US part page", "url": "https://shop.panasonic.com/products/replacement-outer-foil-for-arc5-shavers"}, {"label": "Panasonic manufacturer foil/blade support", "url": "https://help.na.panasonic.com/answers/how-to-replace-the-foils-and-or-blades-on-shaving-and-grooming-products/"}]}}],
  ["Panasonic WES9170PC ARC5 replacement inner blade set", {"us": {"kind": "unverified", "reason": "exact US part suffix not verified", "notice": "Panasonic current maker page SKU/body identifies WES9170P, while the indexed title and historical catalogue record use WES9170PC. Exact PC identity, host compatibility and current independent US purchase evidence remain unresolved; US shopping is paused, original identifier and source retained. Do not assume P and PC are interchangeable. This is not a confirmed discontinuation, recall or all-seller stock claim.", "sources": [{"label": "Panasonic current US part page", "url": "https://shop.panasonic.com/products/replacement-inner-blades-for-arc5-shavers"}, {"label": "Panasonic manufacturer foil/blade support", "url": "https://help.na.panasonic.com/answers/how-to-replace-the-foils-and-or-blades-on-shaving-and-grooming-products/"}]}}],
  ["Panasonic WES9032PC ARC5 blade and foil combo", {"us": {"kind": "unverified", "reason": "exact US part suffix not verified", "notice": "Panasonic current maker page SKU/body identifies WES9032P, while the indexed title and historical catalogue record use WES9032PC. Exact PC identity, host compatibility and current independent US purchase evidence remain unresolved; US shopping is paused, original identifier and source retained. Do not assume P and PC are interchangeable. This is not a confirmed discontinuation, recall or all-seller stock claim.", "sources": [{"label": "Panasonic current US part page", "url": "https://shop.panasonic.com/products/replacement-blade-foil-set-for-arc5-shavers-wes9032"}, {"label": "Panasonic manufacturer foil/blade support", "url": "https://help.na.panasonic.com/answers/how-to-replace-the-foils-and-or-blades-on-shaving-and-grooming-products/"}]}}],
  ["Buffalo CS950 10-Tray Stainless Steel Food Dehydrator", {"uk": {"kind": "unverified", "reason": "current UK CS950 new-unit purchase not verified", "notice": "Two sampled UK retailers label exact Buffalo CS950 discontinued; manufacturer still documents this model. UK new-unit shopping is paused pending current exact local seller evidence. Existing owner documentation and compatible separate accessories remain; no manufacturer discontinuation, recall or all-retailer stock claim. One sampled legacy listing remains nominally orderable; actual new unit availability has not been confirmed.", "sources": [{"label": "Buffalo exact CS950 retained documentation", "url": "https://buffalo-appliances.com/product/buffalo-10-tray-stainless-steel-food-dehydrator-cs950/"}, {"label": "Go for Green exact CS950 discontinued listing", "url": "https://www.goforgreenuk.com/shop-dehydrators/buffalo-stainless-steel-food-dehydrator-cs950"}, {"label": "Catering Appliance exact CS950 discontinued context", "url": "https://www.catering-appliance.com/buffalo-cs950-stainless-steel-10-tray-food-dehydrator"}, {"label": "Caterkwik exact CS950 discontinued listing", "url": "https://www.caterkwik.co.uk/equipment/food-dehydrators-multi-tray-food-dehydrators/cs950"}]}}],
  ['Samsung Galaxy Tab S10 FE Book Cover Keyboard EF-DX725BWEGGB UK / EF-DX725UWEGUJ US', {
    us: {
      kind: 'unverified',
      reason: 'current exact US keyboard purchase not verified',
      notice: 'Samsung US exact EF-DX725UWEGUJ displays out of stock and not available; the sampled Best Buy exact listing reports no new condition availability. An academic seller listing was identified but current availability is not established. US shopping is paused while exact compatibility and UK shopping remain; not confirmed discontinuation or recall and not an all-seller stock claim.',
      sources: [{label: 'Samsung US exact EF-DX725UWEGUJ',url:'https://www.samsung.com/us/mobile-accessories/galaxy-tab-s9-book-cover-keyboard-ai-key-white-sku-ef-dx725uweguj/'},{label:'Best Buy exact keyboard',url:'https://www.bestbuy.com/product/samsung-galaxy-tab-s9-s9-fe-s10-fe-book-cover-keyboard-white/J3ZYG24SL4'},{label:'HiEd exact regional listing',url:'https://store.hied.com/item/Samsung/Laptop%20Bag/2046210'}]
    }
  }],
  ['Epson ColorWorks CW-C6500P gloss peel present printer', {
    uk: {
      kind: 'discontinued',
      reason: 'historical exact UK model discontinued',
      notice: 'Epson UK explicitly marks the historical exact product/source C31CH77202 discontinued. The newer UK C31CH77202BK is separately listed but its source has conflicting C6000-series copy; actual width and variant not established. This hold applies only to the old documented model, not the newer model, whole family or US C31CH77A9971. No recall finding.',
      sources: [{ label: 'Epson UK historical C31CH77202 exact status', url: 'https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-c6500pe-%28bk%29/p/28379' },{ label: 'Epson UK separately listed C31CH77202BK', url: 'https://www.epson.co.uk/en_GB/products/printers/colour-label-printer/colorworks-cw-c6500pe-%28bk%29/p/57435' }]
    }
  }],
  ['Decathlon Bike Workstand 500 8891344 (UK)', {
    uk: {
      kind: 'unverified',
      reason: 'exact UK independent marketplace evidence not verified',
      notice: 'Decathlon UK still documents exact article 8891344. Independent UK seller or exact Amazon offering not established; the marketplace link is paused while the manufacturer reference remains available. No claim of product discontinuation, recall or all-seller unavailability.',
      sources: [{ label: 'Decathlon UK exact 8891344 manufacturer product', url: 'https://www.decathlon.co.uk/p/bike-workstand-500/342419/c1m8891344' }]
    }
  }],
  ["Epson WorkForce ES-580W", {"uk": {"kind": "discontinued", "reason": "discontinued UK model", "notice": "Epson UK explicitly marks B11B258401BY discontinued. New-unit shopping is paused for the exact local model; owner documentation remains. This is a lifecycle notice, not a recall or all-retailer stock assertion.", "sources": [{"label": "Epson UK exact B11B258401BY status", "url": "https://www.epson.co.uk/en_GB/products/scanners/consumer/workforce-es-580w-a4-auto-duplex-scanner-with-wi-fi-and-easy-to-use-touchscreen/p/30514"}]}}],
  ["Epson DS-1630 B11B239201 flatbed and ADF scanner", {"us": {"kind": "discontinued", "reason": "discontinued US model", "notice": "Epson US explicitly marks B11B239201 discontinued. New-unit shopping is paused for the exact local model; owner documentation remains. This is a lifecycle notice, not a recall or all-retailer stock assertion.", "sources": [{"label": "Epson US exact B11B239201 status", "url": "https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-1630-Flatbed-Color-Document-Scanner/p/B11B239201"}]}}],
  ["Epson WorkForce DS-1660W flatbed and ADF scanner", {"uk": {"kind": "discontinued", "reason": "discontinued UK model", "notice": "Epson UK explicitly marks B11B244401BY discontinued. New-unit shopping is paused for the exact local model; owner documentation remains. This is a lifecycle notice, not a recall or all-retailer stock assertion.", "sources": [{"label": "Epson UK exact B11B244401BY status", "url": "https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-1660w/p/18804"}]}}],
  ["Epson WorkForce DS-530II 50-sheet duplex scanner", {"us": {"kind": "discontinued", "reason": "discontinued US model", "notice": "Epson US explicitly marks B11B261202 discontinued. New-unit shopping is paused for the exact local model; owner documentation remains. This is a lifecycle notice, not a recall or all-retailer stock assertion.", "sources": [{"label": "Epson US exact B11B261202 status", "url": "https://epson.com/For-Work/Scanners/Document-Scanners/Epson-DS-530-II-Color-Duplex-Document-Scanner/p/B11B261202"}]}, "uk": {"kind": "discontinued", "reason": "discontinued UK model", "notice": "Epson UK explicitly marks B11B261401BY discontinued. New-unit shopping is paused for the exact local model; owner documentation remains. This is a lifecycle notice, not a recall or all-retailer stock assertion.", "sources": [{"label": "Epson UK exact B11B261401BY status", "url": "https://www.epson.co.uk/en_GB/products/scanners/document-scanner/workforce-ds-530ii/p/30511"}]}}],
  ['Bosch GSN36VWEPG', {
    uk: {
      kind: 'unverified',
      reason: 'current UK new-unit purchase not verified',
      notice: 'Bosch UK marks exact GSN36VWEPG no longer available; sampled John Lewis exact listing is out of stock. UK new-unit shopping is paused pending verified local seller evidence. This is not a confirmed discontinuation, recall or all-retailer stock finding.',
      sources: [{ label: 'Bosch UK exact GSN36VWEPG product status', url: 'https://www.bosch-home.co.uk/en/product/cooling-and-freezing/freezers/freestanding-upright-freezers/GSN36VWEPG' }, { label: 'John Lewis exact GSN36VWEPG listing', url: 'https://www.johnlewis.com/bosch-series-4-gsn36vwepg-freestanding-freezer-white/p111123806' }]
    }
  }],
  ['BISSELL CrossWave OmniForce 3882', {
    us: {
      kind: 'unverified',
      reason: 'current US purchase eligibility not verified',
      notice: 'BISSELL US model 3882 product page displayed No Longer Available on 2 January 2027; owner resources remain. US new-unit shopping is paused until exact current local seller evidence. This is not a confirmed discontinuation, recall or all-retailer stock finding.',
      sources: [{ label: 'BISSELL exact US model 3882 status and owner resources', url: 'https://www.bissell.com/en-us/product/crosswave-omniforce-allinone-multisurface-cleaner-3882.html' }]
    }
  }],
  ['Roborock Saros 10R Robot Vacuum', {
    uk: {
      kind: 'unverified',
      reason: 'exact UK model purchase not verified',
      notice: 'Roborock documents Saros 10R on its US product page; its proposed exact UK 10R route redirects to the homepage. UK Saros 10 is separately named, not an equivalent model. UK shopping is paused awaiting exact local product and seller evidence, not a recall or discontinuation finding.',
      sources: [{ label: 'Roborock exact US Saros 10R', url: 'https://us.roborock.com/pages/roborock-saros-10r' },{ label: 'Roborock UK homepage and model references', url: 'https://uk.roborock.com/' }]
    }
  }],
  ['Bosch Styline TWK86103GB', {
    uk: {
      kind: 'unverified',
      reason: 'current UK purchase eligibility not verified',
      notice: 'Bosch UK marks exact TWK86103GB no longer available. UK new-unit shopping is paused pending exact local seller evidence; specifications remain available for owner reference, not a recall or confirmed end of support.',
      sources: [{ label: 'Bosch UK exact kettle TWK86103GB page', url: 'https://www.bosch-home.co.uk/en/product/TWK86103GB' }]
    }
  }],
  ['Bosch PIB375FB1E 30cm domino induction hob', {
    uk: {
      kind: 'unverified',
      reason: 'current UK purchase eligibility not verified',
      notice: 'Bosch UK marks exact PIB375FB1E no longer available. UK new-unit shopping is paused pending exact local seller evidence. Existing technical dimensions remain an owner reference; this is not a recall or all-retailer stock assertion.',
      sources: [{ label: 'Bosch UK exact PIB375FB1E page', url: 'https://www.bosch-home.co.uk/en/product/PIB375FB1E?country=GB' }]
    }
  }],
  ['LG UltraGear 34GN850-B 34 inch ultrawide', {
    us: {
      kind: 'discontinued',
      reason: 'discontinued US model',
      notice: 'LG US explicitly marks the exact 34GN850-B discontinued; US new-unit shopping is paused. The separate UK technical listing is not proof of current seller or stock. This is a lifecycle notice, not a recall.',
      sources: [{ label: 'LG US exact 34GN850-B discontinued notice', url: 'https://www.lg.com/us/monitors/lg-34gn850-b-gaming-monitor' }]
    },
    uk: {
      kind: 'unverified',
      reason: 'current UK new-unit purchase not verified',
      notice: 'LG UK retains technical information but no current exact new-unit purchase was established; sampled Currys Business and other exact UK seller pages were unavailable or end-of-life-listed. UK shopping is paused pending current new-unit evidence; this is not a manufacturer UK discontinuation or recall finding.',
      sources: [
        { label: 'LG UK exact family technical page', url: 'https://www.lg.com/uk/monitors/gaming/34gn850-b/' },
        { label: 'Currys Business exact 34GN850-B product page', url: 'https://business.currys.co.uk/catalogue/computing/pc-monitors/lg-ultragear-34gn850-quad-hd-34-curved-nano-ips-lcd-gaming-monitor-black/N766323W?from=category&heat=title' },
        { label: 'Watercooling UK exact 34GN850-B listing', url: 'https://www.watercoolinguk.co.uk/product/lg-ultragear-34gn850-b-86-36-cm-34-160hz-freesync-g-sync-comp-ips-dp-hdmi/' }
      ]
    }
  }],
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
  }],
  ['Kensington SD5780T Thunderbolt 4 Dock', {
    us: {
      kind: 'unverified',
      reason: 'US purchase eligibility not verified',
      notice: 'Kensington US K33040NA storefront reports the model unavailable while retaining ordering controls; exact owner support remains documented. Current US purchase eligibility is unverified, not a discontinued-model or recall finding. UK shopping remains separate; verify local SKU and current security-update support.',
      sources: [
        { label: 'Kensington US K33040NA product page', url: 'https://www.kensington.com/p/products/device-docking-connectivity-products/laptop-docks-usb-accessories/sd5780t-thunderbolt-4-dual-4k-docking-station-with-96w-pd-winmac/' },
        { label: 'Kensington US K33040NA support', url: 'https://customer.kensington.com/us/us/s/k33040na/sd5780t_thunderbolt__4_dual_4k_6k_docking_station_with_96w_pd___windows_macos' }
      ]
    }
  }],
  ['GE Profile Opal 2.0 Ultra XPIO13SWSS', {
    us: {
      kind: 'unverified',
      reason: 'US model lifecycle not verified',
      notice: 'GE storefront reports production has stopped, but the exact XPIO13SWSS owner center lists manufacturing from May 2024 to present. US new-unit shopping is paused until the conflict is clarified. This is not a confirmed discontinued-model or recall finding; documented compatible accessories remain separate choices for existing owners.',
      sources: [
        { label: 'GE exact XPIO13SWSS storefront', url: 'https://www.geappliances.com/appliance/GE-Profile-Opal-2-0-Ultra-Nugget-Ice-Maker-with-Side-Tank-and-Scale-Inhibiting-Filter-XPIO13SWSS' },
        { label: 'GE exact XPIO13SWSS owner center and parts', url: 'https://products.geappliances.com/appliance/gea-specs/XPIO13SWSS/parts' }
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
