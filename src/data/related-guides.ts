/**
 * Editorially curated internal guide relationships.
 * Keys and destinations must match approved guide slugs in products.json.
 * Keep this map explicit; do not infer links from title/category similarity.
 */
export const relatedGuideSlugs = {
  'home-office-ergonomics-us-uk': ['webcams-video-calls-streaming-us-uk', '4k-usb-c-monitors-home-office-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk'],
  'portable-power-travel-tech-us-uk': ['usb-c-gan-chargers-us-uk', 'portable-ssd-external-storage-us-uk', 'travel-backpacks-uk-buying-guide'],
  'smart-home-security-cameras-us-uk': ['wifi-7-home-mesh-routers-us-uk', 'home-nas-storage-us-uk', 'smartwatches-us-uk'],
  'wifi-7-home-mesh-routers-us-uk': ['smart-home-security-cameras-us-uk', 'home-nas-storage-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk'],
  'usb-c-gan-chargers-us-uk': ['portable-power-travel-tech-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk', 'tablets-for-work-study-us-uk'],
  'webcams-video-calls-streaming-us-uk': ['home-office-ergonomics-us-uk', '4k-usb-c-monitors-home-office-us-uk', 'noise-cancelling-headphones-us-uk'],
  '4k-usb-c-monitors-home-office-us-uk': ['home-office-ergonomics-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk', 'portable-ssd-external-storage-us-uk'],
  'thunderbolt-usb-c-docking-stations-us-uk': ['4k-usb-c-monitors-home-office-us-uk', 'portable-ssd-external-storage-us-uk', 'usb-c-gan-chargers-us-uk'],
  'portable-ssd-external-storage-us-uk': ['home-nas-storage-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk', 'portable-power-travel-tech-us-uk'],
  'air-fryers-us-uk': ['espresso-coffee-machines-us-uk', 'food-dehydrators-uk-buying-guide'],
  'cordless-vacuum-cleaners-us-uk': ['robot-vacuum-mops-us-uk', 'home-air-purifiers-us-uk'],
  'cordless-drills-us-uk': ['home-office-ergonomics-us-uk'],
  'robot-vacuum-mops-us-uk': ['cordless-vacuum-cleaners-us-uk', 'home-air-purifiers-us-uk', 'smart-home-security-cameras-us-uk'],
  'noise-cancelling-headphones-us-uk': ['wireless-earbuds-us-uk', 'webcams-video-calls-streaming-us-uk', 'gaming-mice-us-uk'],
  'wireless-earbuds-us-uk': ['noise-cancelling-headphones-us-uk', 'smartwatches-us-uk', 'portable-power-travel-tech-us-uk'],
  'home-air-purifiers-us-uk': ['cordless-vacuum-cleaners-us-uk', 'robot-vacuum-mops-us-uk', 'dehumidifiers-uk-buying-guide'],
  'espresso-coffee-machines-us-uk': ['air-fryers-us-uk', 'food-dehydrators-uk-buying-guide'],
  'tablets-for-work-study-us-uk': ['usb-c-gan-chargers-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk', 'portable-ssd-external-storage-us-uk'],
  'dash-cams-us-uk': ['car-battery-chargers-uk-buying-guide', 'tyre-inflators-uk-buying-guide'],
  'portable-projectors-us-uk': ['portable-power-travel-tech-us-uk', '4k-usb-c-monitors-home-office-us-uk'],
  'home-nas-storage-us-uk': ['portable-ssd-external-storage-us-uk', 'wifi-7-home-mesh-routers-us-uk', 'smart-home-security-cameras-us-uk'],
  'electric-toothbrushes-us-uk': ['water-flossers-uk-buying-guide', 'electric-shavers-uk-buying-guide'],
  'gaming-mice-us-uk': ['home-office-ergonomics-us-uk', 'noise-cancelling-headphones-us-uk', 'webcams-video-calls-streaming-us-uk'],
  'smartwatches-us-uk': ['wireless-earbuds-us-uk', 'tablets-for-work-study-us-uk', 'electric-toothbrushes-us-uk'],
  'home-printers-us-uk': ['home-office-ergonomics-us-uk', '4k-usb-c-monitors-home-office-us-uk'],
  'sewing-machines-uk-buying-guide': ['garment-steamers-uk-buying-guide', 'travel-backpacks-uk-buying-guide'],
  'garment-steamers-uk-buying-guide': ['sewing-machines-uk-buying-guide', 'heated-clothes-airers-uk-buying-guide', 'cabin-luggage-uk-airline-size-buying-guide'],
  'electric-shavers-uk-buying-guide': ['electric-toothbrushes-us-uk', 'water-flossers-uk-buying-guide'],
  'car-battery-chargers-uk-buying-guide': ['tyre-inflators-uk-buying-guide', 'dash-cams-us-uk'],
  'tyre-inflators-uk-buying-guide': ['car-battery-chargers-uk-buying-guide', 'dash-cams-us-uk'],
  'travel-backpacks-uk-buying-guide': ['cabin-luggage-uk-airline-size-buying-guide', 'portable-power-travel-tech-us-uk', 'garment-steamers-uk-buying-guide'],
  'cabin-luggage-uk-airline-size-buying-guide': ['travel-backpacks-uk-buying-guide', 'garment-steamers-uk-buying-guide', 'portable-power-travel-tech-us-uk'],
  'dehumidifiers-uk-buying-guide': ['heated-clothes-airers-uk-buying-guide', 'portable-air-conditioners-uk-buying-guide', 'home-air-purifiers-us-uk'],
  'heated-clothes-airers-uk-buying-guide': ['dehumidifiers-uk-buying-guide', 'garment-steamers-uk-buying-guide'],
  'water-flossers-uk-buying-guide': ['electric-toothbrushes-us-uk', 'electric-shavers-uk-buying-guide'],
  'portable-air-conditioners-uk-buying-guide': ['dehumidifiers-uk-buying-guide', 'home-air-purifiers-us-uk'],
  'food-dehydrators-uk-buying-guide': ['air-fryers-us-uk', 'espresso-coffee-machines-us-uk']
} as const;
