// A category fragment opens the existing guide library in the selected category.
// Fragments do not create additional crawlable URLs or duplicate canonical pages.
/** @param {string} category */
export function categoryFragment(category) {
  return category ? '#category=' + encodeURIComponent(category) : '';
}

/** @param {string} category */
export function categoryHref(category) {
  return '/guides/' + categoryFragment(category);
}

/** @param {string} hash @param {Iterable<string>} available */
export function readCategoryFragment(hash, available) {
  if (!hash.startsWith('#category=')) return '';
  try {
    const category = decodeURIComponent(hash.slice('#category='.length));
    return new Set(available).has(category) ? category : '';
  } catch {
    return '';
  }
}

/** @param {unknown} value */
export function normalizeGuideSearch(value) {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/×/g, 'x')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** @param {{title?: string, category?: string, summary?: string, products?: Array<{ name?: string, us_identifier?: string, uk_identifier?: string }>}} guide */
export function guideSearchText(guide) {
  return normalizeGuideSearch([guide.title, guide.category, guide.summary, ...(guide.products ?? []).flatMap(product => [product.name, product.us_identifier, product.uk_identifier])].filter(Boolean).join(' '));
}

/** @param {string} normalizedText @param {string} query */
export function matchesGuideSearch(normalizedText, query) {
  const words = normalizeGuideSearch(query).split(' ').filter(Boolean);
  // Accept reordered search terms and partial model names without executing or injecting input.
  // Join token forms for common punctuation variants such as Wi-Fi / wifi, USB-C / usbc.
  const compact = normalizedText.replace(/ /g, '');
  return words.every(word => normalizedText.includes(word) || (word.length >= 3 && compact.includes(word)));
}

// Preserve every existing unambiguous fragment and the first target of each
// legacy collision. Reserve all legacy names so a suffix cannot steal one.
const reservedProductAnchors = new Set(['product-reviews', 'product-reviews-title', 'product-comparison']);
/** @param {string} name */
export function legacyProductAnchor(name) {
  return 'product-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
/** @param {Array<{name:string}>} products */
export function productAnchorIds(products) {
  const baseIds = products.map(p => legacyProductAnchor(p.name));
  const reserved = new Set([...baseIds, ...reservedProductAnchors]);
  const used = new Set(reservedProductAnchors);
  return baseIds.map(base => {
    let id = base;
    if (used.has(id)) {
      let suffix = 2;
      do { id = base + '-' + suffix++; } while (reserved.has(id) || used.has(id));
    }
    used.add(id);
    return id;
  });
}
