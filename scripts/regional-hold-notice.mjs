// Verify literal source destinations in rendered HTML, not raw URL substrings.
// Decode HTML character references once; never remove or reorder query data.
function decodeHtml(value) {
  const named = { amp:'&', quot:'"', apos:"'", lt:'<', gt:'>' };
  return value.replace(/&(?:amp|quot|apos|lt|gt|#(?:[0-9]+|x[0-9a-f]+));/gi, entity => {
    const token = entity.slice(1,-1).toLowerCase();
    if (token in named) return named[token];
    const hex = token.startsWith('#x');
    const code = Number.parseInt(token.slice(hex ? 2 : 1),hex ? 16 : 10);
    return Number.isInteger(code) && code > 0 && code <= 0x10ffff && !(code >= 0xd800 && code <= 0xdfff)
      ? String.fromCodePoint(code) : entity;
  });
}
// Match a real attribute name with whitespace boundary (not data-href).
function attribute(tag, name) {
  const pattern = new RegExp('(?:^|\\s)' + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))', 'i');
  const match = tag.match(pattern);
  return decodeHtml(match?.[1] ?? match?.[2] ?? match?.[3] ?? '');
}

/** A scoped regional notice must contain its reason and all exact linked sources. */
export function hasExactRegionalNotice(productSection, regional) {
  if (!['us','uk'].includes(regional.market) || !regional.reason || !regional.sources?.length) return false;
  const notices = [...productSection.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)]
    .filter(match => attribute(match[1], 'data-product-regional-hold') === regional.market);
  if (notices.length !== 1 || !decodeHtml(notices[0][2]).includes(regional.reason)) return false;
  const hrefs = [...notices[0][2].matchAll(/<a\b[^>]*>/gi)].map(match => attribute(match[0], 'href'));
  return regional.sources.every(source => source.url && hrefs.includes(source.url));
}
