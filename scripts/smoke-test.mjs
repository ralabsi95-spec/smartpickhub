import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { getMarketShoppingChoices } from '../src/data/market-shopping.mjs';
import { productAnchorIds } from '../src/data/guide-navigation.mjs';
import { productSafetyHold } from '../src/data/product-safety-holds.mjs';
import { eligibleMarketplaceIdentifier, productRegionalHolds } from '../src/data/marketplace-eligibility.mjs';
import { hasExactRegionalNotice } from './regional-hold-notice.mjs';

const root = 'dist';
const errors = [];
const warnings = [];
const routeResults = [];
const catalogue = JSON.parse(fs.readFileSync('src/data/products.json', 'utf8'));
const deploymentEnv = process.env.DEPLOYMENT_ENV;
const isPreviewBuild = deploymentEnv
  ? deploymentEnv !== 'production'
  : process.env.CF_PAGES_BRANCH !== 'main';
const productionSite = process.env.PUBLIC_SITE_URL ?? 'https://smartpickhub.pages.dev';
const previewSite = process.env.PREVIEW_SITE_URL ?? 'https://smartpickhub-preview.pages.dev';
const siteUrl = new URL(isPreviewBuild ? previewSite : productionSite);
const allGuides = catalogue.guides ?? [];
const approvedGuides = allGuides.filter(guide => guide.publicationStatus === 'published' && guide.editorialStatus === 'Approved for publication');
const guides = isPreviewBuild ? allGuides : approvedGuides;
const sitemapGuides = guides;
const expectedGuideMap = new Map(guides.map(guide => [guide.slug, guide]));
const htmlFiles = [];
// Only these independently reviewed checklist assets may be published in this
// resource directory. Original artwork remains in the operations archive.
const checklistSlugs = [
  'integrated-fridge-freezers-uk-buying-guide',
  'cabin-luggage-uk-airline-size-buying-guide',
  'colour-product-label-printers-us-uk',
  'standalone-freezers-uk-buying-guide',
  'cordless-window-vacuums-uk-buying-guide',
  'thermal-transfer-asset-label-printers-us-uk',
  'thunderbolt-usb-c-docking-stations-us-uk',
  'espresso-coffee-machines-us-uk',
  'electric-shavers-uk-buying-guide',
  'tablets-for-work-study-us-uk',
  '10gbe-network-switches-us-uk',
  'usb-c-data-cables-us-uk',
  'sd-microsd-memory-cards-us-uk',
  'mechanical-keyboard-keycap-sets-us-uk',
  'home-nas-storage-us-uk'
];
const checklistPrefix = '/resources/buyer-checklists/';
const checklistOrigin = 'https://smartpickhub.net';
const checklistLabel = 'Open/save original checklist (PNG, 1000×1500)';
const checklistFileName = (slug) => slug + '-checklist.png';
const checklistUrl = (slug) => checklistOrigin + checklistPrefix + checklistFileName(slug);
const checklistSlugsSet = new Set(checklistSlugs);
let robotsTxtDisallowAll = false;

function attr(tag, name) {
  const pattern = new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))', 'i');
  const match = tag.match(pattern);
  return match?.[1] ?? match?.[2] ?? match?.[3] ?? '';
}
function hasToken(value, token) {
  return value.toLowerCase().split(/\s+/).includes(token);
}
function matchesIdentifier(url, identifier) {
  if (/^[A-Z0-9]{10}$/.test(identifier)) return url.pathname === '/dp/' + identifier;
  return url.pathname === '/s' && url.searchParams.get('k') === identifier;
}
function writeReport(status) {
  fs.mkdirSync('test-reports', { recursive: true });
  fs.writeFileSync('test-reports/smoke-test.json', JSON.stringify({
    status, generatedAt: new Date().toISOString(),
    scannedHtmlPages: htmlFiles.length, guideCount: guides.length,
    routes: routeResults, robotsTxtDisallowAll, errors, warnings
  }, null, 2));
}

if (!fs.existsSync(root)) {
  errors.push('Build output dist does not exist.');
  writeReport('failed');
  console.error(errors.join('\n'));
  process.exit(1);
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(root);
if (!htmlFiles.length) errors.push('No HTML pages were generated.');

// Check the explicitly approved public, first-party resources offline. A missing
// build file, mismatched byte, invalid PNG or unapproved reference fails closed.
const expectedChecklistFiles = checklistSlugs.map(checklistFileName).sort();
for (const directory of ['public/resources/buyer-checklists', path.join(root, 'resources', 'buyer-checklists')]) {
  try {
    const entries = fs.readdirSync(directory, { withFileTypes: true });
    const names = entries.map(entry => entry.name).sort();
    if (entries.some(entry => !entry.isFile()) || JSON.stringify(names) !== JSON.stringify(expectedChecklistFiles)) {
      errors.push(directory + ' must contain exactly the approved checklist files.');
    }
  } catch (error) {
    errors.push('Checklist resource directory missing/unreadable: ' + directory + ' (' + error.message + ').');
  }
}
for (const slug of checklistSlugs) {
  const guide = approvedGuides.find(item => item.slug === slug);
  const url = checklistUrl(slug);
  const matches = (guide?.decisionSections ?? []).filter(section => section.reference?.url === url);
  if (!guide || !guide.showDecisionSections || matches.length !== 1 || matches[0].reference.label !== checklistLabel ||
      matches[0].points?.length !== 3 || !matches[0].heading || !matches[0].body ||
      !matches[0].points.every(point => typeof point === 'string' && point.trim())) {
    errors.push('Missing or malformed approved accessible checklist decision section: ' + slug + '.');
  }
  if (!fs.existsSync(path.join(root, 'guides', slug, 'index.html'))) {
    errors.push('Missing approved checklist guide HTML: ' + slug + '.');
  }
  const sourceDirectory = ['standalone-freezers-uk-buying-guide', 'cordless-window-vacuums-uk-buying-guide', 'thermal-transfer-asset-label-printers-us-uk', 'thunderbolt-usb-c-docking-stations-us-uk', 'espresso-coffee-machines-us-uk', 'electric-shavers-uk-buying-guide', 'tablets-for-work-study-us-uk', '10gbe-network-switches-us-uk', 'usb-c-data-cables-us-uk', 'sd-microsd-memory-cards-us-uk', 'mechanical-keyboard-keycap-sets-us-uk', 'home-nas-storage-us-uk'].includes(slug) ? 'buyer-checklists-2027-01-02' : 'buyer-checklists-2027-01-01';
  const sourceFile = path.join('docs', 'operations', 'assets', sourceDirectory, checklistFileName(slug));
  const buildFile = path.join(root, 'resources', 'buyer-checklists', checklistFileName(slug));
  const publicFile = path.join('public', 'resources', 'buyer-checklists', checklistFileName(slug));
  try {
    const sourceBytes = fs.readFileSync(sourceFile);
    const publishedBytes = fs.readFileSync(publicFile);
    const builtBytes = fs.readFileSync(buildFile);
    if (!publishedBytes.equals(sourceBytes) || !builtBytes.equals(sourceBytes)) {
      errors.push('Checklist PNG differs from the original archived bytes: ' + slug + '.');
    }
    const metadata = await sharp(builtBytes).metadata();
    if (metadata.format !== 'png' || metadata.width !== 1000 || metadata.height !== 1500) {
      errors.push('Checklist must be a true 1000×1500 PNG: ' + slug + '.');
    } else {
      // Decode the pixels as well, rather than trusting an image header alone.
      const decoded = await sharp(builtBytes).raw().toBuffer({ resolveWithObject: true });
      if (decoded.info.width !== 1000 || decoded.info.height !== 1500) errors.push('Invalid decoded checklist dimensions: ' + slug + '.');
    }
  } catch (error) {
    errors.push('Checklist PNG failed offline read/decode: ' + slug + ' (' + error.message + ').');
  }
}
for (const guide of allGuides) {
  for (const section of guide.decisionSections ?? []) {
    if (typeof section.reference?.url === 'string' && section.reference.url.includes(checklistPrefix) &&
        (!checklistSlugsSet.has(guide.slug) || section.reference.url !== checklistUrl(guide.slug))) {
      errors.push('Unapproved guide checklist reference: ' + guide.slug + '.');
    }
  }
}

const robotsPath = path.join(root, 'robots.txt');
const robotsText = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : '';
robotsTxtDisallowAll = /User-agent:\s*\*/i.test(robotsText) && /Disallow:\s*\//i.test(robotsText);

if (isPreviewBuild && !robotsTxtDisallowAll) errors.push('Preview robots.txt must disallow crawling (User-agent: * / Disallow: /).');
if (!isPreviewBuild && robotsTxtDisallowAll) errors.push('Production robots.txt must allow crawling after owner-approved release.');

// The site must publish one standards-compliant sitemap, not an index/child pair.
const sitemapPath = path.join(root, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  errors.push('Single sitemap dist/sitemap.xml is missing.');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (!sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) errors.push('sitemap.xml must use the standard sitemap urlset namespace.');
  const sitemapLocs = [...sitemap.matchAll(new RegExp('<loc>([^<]+)</loc>', 'gi'))].map(match => match[1].trim());
  const expectedCount = sitemapGuides.length + 8;
  if (sitemapLocs.length !== expectedCount) errors.push('sitemap.xml must contain exactly ' + expectedCount + ' deployment-eligible/static URLs; found ' + sitemapLocs.length + '.');
  if (new Set(sitemapLocs).size !== sitemapLocs.length) errors.push('sitemap.xml contains duplicate URLs.');
  if (!sitemapLocs.some(url => { try { return new URL(url).pathname === '/about/'; } catch { return false; } })) errors.push('sitemap.xml is missing the About page.');
  for (const url of sitemapLocs) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') errors.push('sitemap.xml contains a non-HTTPS URL: ' + url);
      if (parsed.origin !== siteUrl.origin) errors.push('sitemap.xml contains a URL on the wrong site origin: ' + url);
    } catch { errors.push('sitemap.xml contains an invalid URL: ' + url); }
  }
  for (const guide of sitemapGuides) {
    if (!sitemapLocs.some(url => { try { return new URL(url).pathname === '/guides/' + guide.slug + '/'; } catch { return false; } })) {
      errors.push('sitemap.xml is missing approved guide ' + guide.slug + '.');
    }
  }
}
for (const obsolete of ['sitemap-index.xml', 'sitemap-0.xml']) {
  if (fs.existsSync(path.join(root, obsolete))) errors.push('Obsolete generated sitemap file remains: ' + obsolete + '.');
}
if (!isPreviewBuild && !robotsText.includes('Sitemap: ' + new URL('/sitemap.xml', siteUrl).href)) {
  errors.push('Production robots.txt must declare the selected production host sitemap URL.');
}

// Pinterest must receive a parseable RSS 2.0 feed, never Atom-only or unapproved drafts.
const rssPath = path.join(root, 'rss.xml');
if (!fs.existsSync(rssPath)) {
  errors.push('Pinterest RSS feed dist/rss.xml is missing.');
} else {
  const rss = fs.readFileSync(rssPath, 'utf8');
  if (!/<rss\b[^>]*version=["']2\.0["']/i.test(rss)) errors.push('Pinterest feed must use RSS 2.0.');
  if (!rss.includes('xmlns:media="http://search.yahoo.com/mrss/"')) errors.push('Pinterest feed is missing the Media RSS namespace.');
  if (!rss.includes('xmlns:atom="http://www.w3.org/2005/Atom"')) errors.push('Pinterest feed is missing the Atom self-link namespace.');
  if (!/<atom:link\b[^>]*rel=["']self["'][^>]*\/>/i.test(rss)) errors.push('Pinterest feed is missing its RSS self link.');
  const rssItems = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(match => match[1]);
  const approvedGuides = guides.filter(guide => guide.editorialStatus === 'Approved for publication');
  if (rssItems.length !== approvedGuides.length) errors.push('Pinterest RSS item count does not match approved guide count.');
  for (const item of rssItems) {
    if (!/<title>[^<]+<\/title>/i.test(item) || !/<link>https:\/\//i.test(item)) errors.push('Pinterest RSS item is missing a title or absolute HTTPS guide link.');
    if (!/<enclosure\b[^>]*type=["']image\/png["'][^>]*\/>/i.test(item)) errors.push('Pinterest RSS item is missing its PNG enclosure.');
    if (!/<media:content\b[^>]*medium=["']image["'][^>]*\/>/i.test(item)) errors.push('Pinterest RSS item is missing Media RSS image content.');
    if (!/<description>[^<]+<\/description>/i.test(item)) errors.push('Pinterest RSS item is missing its description.');
    if (/Research draft|requires human review/i.test(item)) errors.push('Unapproved research draft was included in Pinterest RSS.');
  }
}


for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const label = path.relative(root, file).split(path.sep).join('/');
  const metaTags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
  const linkTags = [...html.matchAll(/<link\b[^>]*>/gi)].map(match => match[0]);
  const parts = label.split('/');
  const is404 = label === '404.html';
  const isGuideRoute = parts.length === 3 && parts[0] === 'guides' && parts[2] === 'index.html';
  const guide = isGuideRoute ? expectedGuideMap.get(parts[1]) : null;
  const routeErrors = [];
  if (isGuideRoute && !guide) routeErrors.push('unexpected guide route is not eligible for this deployment');
  const checklistHrefs = [...html.matchAll(/<a\b[^>]*>/gi)]
    .map(match => attr(match[0], 'href'))
    .filter(href => href.includes(checklistPrefix));
  if (guide && checklistSlugsSet.has(guide.slug)) {
    if (checklistHrefs.length !== 1 || checklistHrefs[0] !== checklistUrl(guide.slug)) {
      routeErrors.push('approved checklist guide must render exactly one correct first-party checklist href');
    }
  } else if (checklistHrefs.length) {
    routeErrors.push('unexpected checklist resource link on this route');
  }
  const webpImageTags = [...html.matchAll(/<img\b[^>]*src=["'][^"']*\/images\/webp\/[^"']+["'][^>]*>/gi)].map(match => match[0]);
  for (const imageTag of webpImageTags) {
    if (attr(imageTag, 'width') !== '720' || attr(imageTag, 'height') !== '1080') {
      routeErrors.push('WebP cover HTML dimensions must match the generated 720×1080 asset');
    }
  }
  let amazonUsLinks = 0;
  let amazonUkLinks = 0;

  if (label === 'guides/index.html') {
    if (!/class=["']guide-filters["'][^>]*role=["']group["']/i.test(html)) routeErrors.push('guide filter controls must expose a labelled group role');
    if (!html.includes('/images/webp/')) routeErrors.push('guide index does not use optimized WebP card covers');
  }
  if (label === 'index.html' && guides.length > 0 && !html.includes('/images/webp/')) {
    routeErrors.push('homepage featured guides do not use optimized WebP covers');
  }

  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] ?? '';
  if (!attr(htmlTag, 'lang')) routeErrors.push('missing HTML language attribute');
  if (!/<title>[^<]{3,}<\/title>/i.test(html)) routeErrors.push('missing or empty title');

  const description = metaTags.find(tag => attr(tag, 'name').toLowerCase() === 'description');
  if (!is404 && (!description || !attr(description, 'content').trim())) warnings.push(label + ': meta description missing or empty.');

  if (!is404) {
    const robots = metaTags.find(tag => attr(tag, 'name').toLowerCase() === 'robots');
    const hasNoindex = Boolean(robots && attr(robots, 'content').toLowerCase().includes('noindex'));
    if (isPreviewBuild && !hasNoindex) routeErrors.push('preview page missing noindex');
    if (!isPreviewBuild && hasNoindex) routeErrors.push('production page must not retain noindex after owner-approved release');
    const canonical = linkTags.find(tag => hasToken(attr(tag, 'rel'), 'canonical'));
    const canonicalHref = canonical ? attr(canonical, 'href') : '';
    if (!canonicalHref.startsWith('https://')) routeErrors.push('missing HTTPS canonical URL');
    else {
      try {
        if (new URL(canonicalHref).origin !== siteUrl.origin) routeErrors.push('canonical URL uses the wrong deployment host');
      } catch { routeErrors.push('canonical URL is invalid'); }
    }
    const ogUrl = metaTags.find(tag => attr(tag, 'property').toLowerCase() === 'og:url');
    if (!ogUrl || attr(ogUrl, 'content') !== canonicalHref) routeErrors.push('Open Graph URL must match the canonical URL');
  }

  const scriptTags = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(match => match[0]);
  const parsedJsonLd = [];
  for (const script of scriptTags) {
    const openEnd = script.indexOf('>') + 1;
    const openTag = script.slice(0, openEnd);
    if (!attr(openTag, 'type').toLowerCase().includes('application/ld+json')) continue;
    try { parsedJsonLd.push(JSON.parse(script.slice(openEnd, -9))); }
    catch { routeErrors.push('invalid JSON-LD syntax'); }
  }

  if (guide) {
    const coverPath = path.join(root, 'images', 'pinterest', guide.slug + '.png');
    if (!fs.existsSync(coverPath)) routeErrors.push('missing generated Pinterest PNG ' + coverPath);
    else {
      const png = fs.readFileSync(coverPath);
      if (png.length < 24 || png.toString('hex', 0, 8) !== '89504e470d0a1a0a' || png.readUInt32BE(16) !== 1000 || png.readUInt32BE(20) !== 1500) routeErrors.push('Pinterest image must be a valid 1000×1500 PNG');
    }
    if (!html.includes('/images/pinterest/' + guide.slug + '.png')) routeErrors.push('guide page does not reference its generated Pinterest cover in social metadata');
    const webpPath = path.join(root, 'images', 'webp', guide.slug + '.webp');
    if (!fs.existsSync(webpPath)) routeErrors.push('missing optimized WebP cover ' + webpPath);
    else {
      const webpMetadata = await sharp(webpPath).metadata();
      if (webpMetadata.format !== 'webp' || webpMetadata.width !== 720 || webpMetadata.height !== 1080) routeErrors.push('optimized guide cover must be a valid 720×1080 WebP');
    }
    if (!html.includes('/images/webp/' + guide.slug + '.webp')) routeErrors.push('guide page does not use its optimized WebP cover');
    if (!html.includes('og:image')) routeErrors.push('guide page missing Open Graph image metadata');
    if (!parsedJsonLd.length) routeErrors.push('guide page missing JSON-LD structured data');
    const graph = parsedJsonLd.flatMap(item => Array.isArray(item['@graph']) ? item['@graph'] : [item]);
    const article = graph.find(item => item['@type'] === 'Article');
    const itemLists = graph.filter(item => item['@type'] === 'ItemList');
    const itemList = itemLists[0];
    if (!article) routeErrors.push('guide JSON-LD missing Article type');
    else {
      const updated = guide.updatedAt ?? guide.publishedAt;
      if (article.author?.name !== 'SmartPickHub' || article.author?.url !== new URL('/about/', siteUrl).href) routeErrors.push('Article must identify the visible publishing organisation');
      if (article.datePublished !== guide.publishedAt || article.dateModified !== updated) routeErrors.push('Article dates must match the actual catalogue dates, not build time');
      if (!article.image?.includes(new URL('/images/pinterest/' + guide.slug + '.png', siteUrl).href)) routeErrors.push('Article image must match its original editorial cover');
      const byline = html.match(/<p class="guide-meta">([\s\S]*?)<\/p>/i)?.[1] ?? '';
      if (!byline.includes('href="/about/"') || !byline.includes('rel="author"') || !byline.includes('href="/how-we-research/"') || !byline.includes('datetime="' + updated + '"')) routeErrors.push('Visible author, research method and actual update time missing');
    }
    if (itemLists.length !== 1) routeErrors.push('guide JSON-LD must expose exactly one ItemList node (avoid duplicate comparison lists)');
    if (!itemList) routeErrors.push('guide JSON-LD missing ItemList type');
    if (itemList) {
      const entries = itemList.itemListElement ?? [];
      if (entries.length !== guide.products.length) routeErrors.push('JSON-LD ItemList count does not match catalogue products');
      if (entries.some(entry => entry.item?.['@type'] !== 'Thing')) routeErrors.push('JSON-LD comparison entries must use descriptive Thing items, not Product rich-result entities');
      if (entries.some(entry => !entry.item?.name)) routeErrors.push('JSON-LD comparison item is missing its product name');
      if (graph.some(item => item['@type'] === 'Product')) routeErrors.push('Editorial comparison guide must not emit Product rich-result entities without verified offer/review data');
      if (article?.mainEntity?.['@id'] !== itemList['@id']) routeErrors.push('Article mainEntity must reference the single ItemList node by @id');
    }

    const amazonLinks = [];
    const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(match => match[0]);
    for (const anchor of anchors) {
      const href = attr(anchor, 'href');
      if (!href) continue;
      let url;
      try { url = new URL(href.replace(/&amp;/g, '&').replace(/&#38;/g, '&')); } catch { continue; }
      const host = url.hostname.toLowerCase();
      if (host === 'www.amazon.com' || host === 'amazon.com') {
        amazonLinks.push({ market: 'us', url, rel: attr(anchor, 'rel'), quickMarket: attr(anchor, 'data-market-shopping'), shoppingKind: attr(anchor, 'data-shopping-kind') });
      } else if (host === 'www.amazon.co.uk' || host === 'amazon.co.uk') {
        amazonLinks.push({ market: 'uk', url, rel: attr(anchor, 'rel'), quickMarket: attr(anchor, 'data-market-shopping'), shoppingKind: attr(anchor, 'data-shopping-kind') });
      }
    }
    const usLinks = amazonLinks.filter(link => link.market === 'us');
    const ukLinks = amazonLinks.filter(link => link.market === 'uk');
    amazonUsLinks = usLinks.length;
    amazonUkLinks = ukLinks.length;
    const expectedUsLinks = guide.products.filter(product => eligibleMarketplaceIdentifier(product,'us')).length * 2;
    const productUsLinks = usLinks.filter(link => !link.quickMarket);
    if (productUsLinks.length !== expectedUsLinks) routeErrors.push('expected early and lower Amazon US product links (' + expectedUsLinks + '); found ' + productUsLinks.length);
    const expectedUkLinks = guide.products.filter(product => eligibleMarketplaceIdentifier(product,'uk')).length * 2;
    const productUkLinks = ukLinks.filter(link => !link.quickMarket);
    if (productUkLinks.length !== expectedUkLinks) routeErrors.push('expected early and lower Amazon UK product links (' + expectedUkLinks + '); found ' + productUkLinks.length);
    const earlyStart = html.indexOf('id="quick-shopping"');
    const earlyEnd = earlyStart < 0 ? -1 : html.indexOf('</section>', earlyStart);
    const introductionStart = html.indexOf('class="guide-introduction"');
    const coverStart = html.indexOf('class="guide-cover"');
    if (!(earlyStart >= 0 && earlyEnd > earlyStart && coverStart > earlyEnd && (introductionStart === -1 || introductionStart > earlyEnd))) routeErrors.push('both-market quick shopping must precede guide introduction and cover');
    const quickHtml = earlyStart >= 0 && earlyEnd > earlyStart ? html.slice(earlyStart, earlyEnd) : '';
    if (!quickHtml.includes('Paid Amazon links')) routeErrors.push('quick marketplace panel must identify paid links');
    const choices = getMarketShoppingChoices(guide, allGuides);
    const quickLinks = amazonLinks.filter(link => link.quickMarket);
    if (quickLinks.length !== 2) routeErrors.push('expected exactly two early marketplace actions; found ' + quickLinks.length);
    for (const choice of choices) {
      const matching = quickLinks.filter(link => link.market === choice.market && link.quickMarket === choice.market);
      if (matching.length !== 1 || matching[0].shoppingKind !== choice.kind || !matchesIdentifier(matching[0].url, choice.identifier)) {
        routeErrors.push('early marketplace action does not match reviewed ' + choice.market + ' selection');
      }
      if (!quickHtml.includes('id="quick-market-' + choice.market + '"')) routeErrors.push('quick market region anchor missing: ' + choice.market);
      if (choice.kind === 'paired' && !quickHtml.includes('/guides/' + choice.guideSlug + '/')) routeErrors.push('paired regional guide link missing');
      if (choice.kind === 'category' && !quickHtml.includes('Category search')) routeErrors.push('unreviewed other-market category search not explicitly labelled');
    }
    for (const link of usLinks) {
      if (link.url.searchParams.get('tag') !== 'smartpickh0bc-20') routeErrors.push('Amazon US tracking ID mismatch; expected smartpickh0bc-20, received ' + String(link.url.searchParams.get('tag')));
      if (!hasToken(link.rel, 'sponsored') || !hasToken(link.rel, 'nofollow')) routeErrors.push('Amazon US affiliate link missing sponsored/nofollow rel attributes');
      if (!(link.url.pathname.startsWith('/s') && link.url.searchParams.has('k')) && !/^\/dp\/[A-Z0-9]{10}$/.test(link.url.pathname)) routeErrors.push('Amazon US link is neither a search URL nor a verified ASIN URL');
    }
    for (const link of ukLinks) {
      if (link.url.searchParams.get('tag') !== 'smartpickhubu-21') routeErrors.push('Amazon UK tracking ID mismatch; expected smartpickhubu-21, received ' + String(link.url.searchParams.get('tag')));
      if (!hasToken(link.rel, 'sponsored') || !hasToken(link.rel, 'nofollow')) routeErrors.push('Amazon UK affiliate link missing sponsored/nofollow rel attributes');
      if (!(link.url.pathname.startsWith('/s') && link.url.searchParams.has('k')) && !/^\/dp\/[A-Z0-9]{10}$/.test(link.url.pathname)) routeErrors.push('Amazon UK link is neither a search URL nor a verified ASIN URL');
    }
    const productIds = productAnchorIds(guide.products);
    const productSectionTags = [...html.matchAll(/<section\b[^>]*>/gi)].map(match => match[0]).filter(tag => hasToken(attr(tag,'class'),'product-detail'));
    const actualProductIds = productSectionTags.map(tag => attr(tag, 'id'));
    if (actualProductIds.length !== productIds.length || new Set(actualProductIds).size !== actualProductIds.length ||
        actualProductIds.some((id, index) => id !== productIds[index])) routeErrors.push('product detail anchors must be unique and match the catalogue order');
    const compareStart = html.indexOf('id="quick-comparison"');
    const compareEnd = compareStart < 0 ? -1 : html.indexOf('</section>', compareStart);
    const compareHtml = compareStart >= 0 && compareEnd > compareStart ? html.slice(compareStart,compareEnd) : '';
    const compareProductIds = [...compareHtml.matchAll(/<a\b[^>]*>/gi)]
      .map(match => attr(match[0], 'href')).filter(href => href.startsWith('#product-')).map(href=>href.slice(1));
    if (compareProductIds.length !== productIds.length || compareProductIds.some((id,index) => id !== productIds[index])) {
      routeErrors.push('quick comparison links must target each corresponding unique product card');
    }
    for (const [productIndex, product] of guide.products.entries()) {
      const hold = productSafetyHold(product);
      if (hold) {
        const id = 'id="' + productIds[productIndex] + '"';
        const start = html.indexOf(id);
        const end = start >= 0 ? html.indexOf('</section>', start) : -1;
        const heldSection = start >= 0 && end > start ? html.slice(start, end) : '';
        if (!heldSection.includes('data-product-safety-hold') || !heldSection.includes(hold.source) || !html.includes('data-product-safety-notice')) routeErrors.push('missing visible official purchase hold notice for ' + product.name);
        if (amazonLinks.some(link => product[link.market + '_identifier'] && matchesIdentifier(link.url, product[link.market + '_identifier']))) routeErrors.push('held product must have no marketplace link: ' + product.name);
        if (heldSection.includes('class="early-product-actions"') || heldSection.includes('class="affiliate-context"')) routeErrors.push('held product must not expose purchase buttons: ' + product.name);
        continue;
      }
      const usIdentifier = eligibleMarketplaceIdentifier(product,'us');
      const ukIdentifier = eligibleMarketplaceIdentifier(product,'uk');
      const regionalHolds = productRegionalHolds(product);
      for (const regional of regionalHolds) {
        const identifier = product[regional.market + '_identifier'];
        // A held local search must disappear from every affiliate surface, including quick choices.
        if (identifier && amazonLinks.some(link => link.market === regional.market && matchesIdentifier(link.url, identifier))) {
          routeErrors.push('region-held product must not have a ' + regional.market + ' marketplace link: ' + product.name);
        }
        const rowNeedle = 'data-market-eligibility-summary="' + regional.market + '"';
        const rowLinkIndex = compareHtml.indexOf('href="#' + productIds[productIndex] + '"');
        const rowEnd = compareHtml.indexOf('</tr>',rowLinkIndex);
        const comparisonRow = rowLinkIndex >= 0 && rowEnd >= 0 ? compareHtml.slice(rowLinkIndex,rowEnd) : '';
        if (!comparisonRow.includes(rowNeedle)) routeErrors.push('missing regional eligibility notice in comparison: ' + product.name);
      }
      if (usIdentifier && !productUsLinks.some(link => matchesIdentifier(link.url, usIdentifier))) routeErrors.push('Amazon US URL does not match catalogue identifier for ' + product.name);
      if (ukIdentifier && !productUkLinks.some(link => matchesIdentifier(link.url, ukIdentifier))) routeErrors.push('Amazon UK URL does not match catalogue identifier for ' + product.name);
      const productSectionId = 'id="' + productIds[productIndex] + '"';
      const productSectionStart = html.indexOf(productSectionId);
      const productSectionEnd = productSectionStart >= 0 ? html.indexOf('</section>', productSectionStart) : -1;
      const productSection = productSectionStart >= 0 && productSectionEnd >= 0 ? html.slice(productSectionStart, productSectionEnd) : '';
      if (!productSection) {
        routeErrors.push('missing product detail section for ' + product.name);
      } else {
        for (const regional of regionalHolds) {
          if (!hasExactRegionalNotice(productSection, regional)) {
            routeErrors.push('missing exact regional eligibility notice/source on card: ' + product.name);
          }
          if (productSection.includes('data-product-safety-hold')) routeErrors.push('regional eligibility hold must not globally pause product: ' + product.name);
          // JSON-LD's descriptive Thing must not imply a globally eligible recommendation.
          const itemList = graph.find(item => item['@type'] === 'ItemList');
          const description = itemList?.itemListElement?.[productIndex]?.item?.description ?? '';
          if (!description.includes(regional.notice)) routeErrors.push('JSON-LD must describe actual regional hold: ' + product.name);
        }
        const earlyActionsStart = productSection.indexOf('class="early-product-actions"');
        const earlyActionsEnd = productSection.indexOf('class="product-verdict"', earlyActionsStart);
        const earlyActions = earlyActionsStart >= 0
          ? productSection.slice(earlyActionsStart, earlyActionsEnd >= 0 ? earlyActionsEnd : undefined)
          : '';
        if (usIdentifier && !earlyActions.includes('Search Amazon US')) routeErrors.push('early Amazon US button is missing before the product verdict for ' + product.name);
        if (ukIdentifier && !earlyActions.includes('Search Amazon UK')) routeErrors.push('early Amazon UK button is missing before the product verdict for ' + product.name);
        const lowerActionsStart = productSection.indexOf('class="affiliate-context"');
        const lowerActions = lowerActionsStart >= 0 ? productSection.slice(lowerActionsStart) : '';
        if (usIdentifier && !lowerActions.includes('Search Amazon US')) routeErrors.push('lower Amazon US button is missing for ' + product.name);
        if (ukIdentifier && !lowerActions.includes('Search Amazon UK')) routeErrors.push('lower Amazon UK button is missing for ' + product.name);
        for (const regional of regionalHolds) {
          const other = regional.market === 'us' ? 'uk' : 'us';
          const identifier = eligibleMarketplaceIdentifier(product,other);
          const expectedHost = other === 'us' ? 'www.amazon.com' : 'www.amazon.co.uk';
          const expectedTag = other === 'us' ? 'smartpickh0bc-20' : 'smartpickhubu-21';
          if (identifier) for (const [placement, actions] of [['early',earlyActions],['lower',lowerActions]]) {
            const matchingLinks = [...actions.matchAll(/<a\b[^>]*>/gi)].map(match => {
              try { return new URL(attr(match[0],'href').replace(/&amp;/g,'&').replace(/&#38;/g,'&')); }
              catch { return null; }
            }).filter(url => url && url.hostname===expectedHost && url.searchParams.get('tag')===expectedTag && matchesIdentifier(url,identifier));
            if (matchingLinks.length !== 1) routeErrors.push('region-limited product must retain exactly one correct opposite-market '+placement+' link: '+product.name);
          }
        }

        // A scoped hold can affect the sole stored market (e.g. Opal XPIO13SWSS).
        // In that case neither purchase-button placement may link to Amazon,
        // but the local-market alternatives anchor must remain (checked below).
        if (regionalHolds.length && !usIdentifier && !ukIdentifier) {
          const cardLinks = [...productSection.matchAll(/<a\b[^>]*>/gi)].map(match => {
            try { return new URL(attr(match[0],'href').replace(/&amp;/g,'&').replace(/&#38;/g,'&')); }
            catch { return null; }
          });
          if (cardLinks.some(url => url && ['www.amazon.com','www.amazon.co.uk','amazon.com','amazon.co.uk'].includes(url.hostname))) {
            routeErrors.push('region-held sole-market card must expose no Amazon link: ' + product.name);
          }
        }

        for (const market of ['us','uk']) {
          const other = market === 'us' ? 'uk' : 'us';
          if (!eligibleMarketplaceIdentifier(product,market) && (eligibleMarketplaceIdentifier(product,other) || regionalHolds.some(hold => hold.market === market))) {
            for (const [placement, actions] of [['early',earlyActions],['lower',lowerActions]]) {
              if (!actions.includes('data-market-alternative="' + market + '"') || !actions.includes('href="#quick-market-' + market + '"')) {
                routeErrors.push(placement + ' alternative market button missing for ' + product.name + ' (' + market + ')');
              }
            }
          }
        }
      }
      if (productSection && product.image?.reviewStatus === 'approved' && product.image?.url) {
        if (!productSection.includes(product.image.url)) routeErrors.push('verified product image is not rendered for ' + product.name);
        if (!productSection.includes(product.image.alt || product.name)) routeErrors.push('verified product image alt text is missing for ' + product.name);
      } else if (productSection.includes('Product photo under verification')) {
        routeErrors.push('unverified product-image placeholder should not displace the existing product information card for ' + product.name);
      }
    }
  }

  for (const match of html.matchAll(/href=["']([^"'#]+)["']/g)) {
    const href = match[1].trim();
    if (/^(https?:|mailto:|tel:|javascript:|data:)/i.test(href) || !href.startsWith('/')) continue;
    const target = path.join(root, href.split(/[?#]/)[0].slice(1));
    if (![target, target + '.html', path.join(target, 'index.html')].some(fs.existsSync)) {
      routeErrors.push('broken internal link ' + href);
    }
  }

  for (const error of routeErrors) errors.push(label + ': ' + error + '.');
  routeResults.push({
    route: '/' + label.replace(/index\.html$/, ''),
    isGuide: Boolean(guide), jsonLdBlocks: parsedJsonLd.length,
    amazonUsLinks, amazonUkLinks,
    status: routeErrors.length ? 'failed' : 'passed', errors: routeErrors
  });
}

writeReport(errors.length ? 'failed' : 'passed');
console.log('Smoke test scanned ' + htmlFiles.length + ' HTML pages, including ' + guides.length + ' deployment-eligible guide routes.');
for (const warning of warnings) console.warn('WARNING: ' + warning);
if (errors.length) {
  console.error('Smoke test failed:');
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}
console.log('Smoke test passed: deployment indexing policy, robots.txt, host-matched sitemap/canonicals, internal links, guide JSON-LD, and Amazon US/UK destinations.');
