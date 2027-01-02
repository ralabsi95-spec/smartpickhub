import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import data from '../src/data/products.json' with { type: 'json' };
import { productSafetyHold } from '../src/data/product-safety-holds.mjs';
import { hasRegionalMarketplaceHold } from '../src/data/marketplace-eligibility.mjs';

const productionSite = 'https://smartpickhub.net';
const previewSite = 'https://smartpickhub-preview.pages.dev';
const deploymentEnv = process.env.DEPLOYMENT_ENV;
const isPreviewBuild = deploymentEnv
  ? deploymentEnv !== 'production'
  : process.env.CF_PAGES_BRANCH !== 'main';
const configuredSite = isPreviewBuild
  ? (process.env.PREVIEW_SITE_URL ?? previewSite)
  : (process.env.PUBLIC_SITE_URL ?? productionSite);
const site = new URL(configuredSite);
const eligible = (data.guides ?? []).filter((guide) =>
  guide.publicationStatus === 'published' &&
  guide.editorialStatus === 'Approved for publication'
);
const errors = [];
const fail = (message) => errors.push(message);
const guideMap = new Map(eligible.map(guide => [guide.slug, guide]));
const heldNames = slug => (guideMap.get(slug)?.products ?? []).filter(product =>
  productSafetyHold(product) || hasRegionalMarketplaceHold(product)).map(product => product.name);
const escapeXml = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
function checkRSSProductTerms(slug, block) {
  const description = block.match(/<description>([^<]*)<\/description>/i)?.[1] ?? '';
  const terms = description.split(' Products covered: ')[1]?.split('. Research-led buying guidance')[0] ?? '';
  for (const name of heldNames(slug)) if (terms.includes(escapeXml(name))) {
    fail('Held or region-limited product named in undifferentiated RSS product terms: ' + slug + ' / ' + name);
  }
}


// Enforce the same route-generation policy as src/pages/guides/[slug].astro.
// Preview may contain draft routes for review; production must contain approved routes only.
const expectedGuideSlugs = new Set((isPreviewBuild ? (data.guides ?? []) : eligible).map((guide) => guide.slug));
let generatedGuideSlugs = [];
try {
  const guideEntries = await fs.readdir('dist/guides', { withFileTypes: true });
  for (const entry of guideEntries) {
    if (!entry.isDirectory()) continue;
    const indexPath = path.join('dist', 'guides', entry.name, 'index.html');
    try {
      await fs.access(indexPath);
      generatedGuideSlugs.push(entry.name);
    } catch {
      // Ignore non-route directories under /guides.
    }
  }
} catch (error) {
  fail(`Generated guides directory is missing or unreadable: ${error.message}`);
}
for (const slug of expectedGuideSlugs) {
  try {
    await fs.access(path.join('dist', 'guides', slug, 'index.html'));
  } catch {
    fail(`Expected guide route was not generated: /guides/${slug}/`);
  }
}
for (const slug of generatedGuideSlugs) {
  if (!expectedGuideSlugs.has(slug)) fail(`Unexpected guide route was generated: /guides/${slug}/`);
}

// Verify the full original cover set, including draft guides not yet eligible for distribution.
for (const guide of data.guides ?? []) {
  const coverPath = path.join('dist', 'images', 'pinterest', `${guide.slug}.png`);
  try {
    const meta = await sharp(coverPath).metadata();
    if (meta.format !== 'png' || meta.width !== 1000 || meta.height !== 1500) fail(`Pinterest cover is not a 1000×1500 PNG: ${guide.slug}`);
  } catch (error) {
    fail(`Pinterest cover is missing or unreadable: ${guide.slug} (${error.message})`);
  }
}

const rss = await fs.readFile('dist/rss.xml', 'utf8');
if (!/^<\?xml[^>]+\?>\s*<rss version="2\.0"/i.test(rss)) fail('Pinterest feed must be a valid RSS 2.0 document.');
const itemBlocks = [...rss.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map((match) => match[1]);
if (itemBlocks.length !== eligible.length) fail(`RSS has ${itemBlocks.length} items but ${eligible.length} guides pass the publication gate.`);

for (const [index, block] of itemBlocks.entries()) {
  const link = block.match(/<link>([^<]+)<\/link>/i)?.[1];
  const image = block.match(/<enclosure\s+[^>]*url="([^"]+)"/i)?.[1];
  const media = block.match(/<media:content\s+[^>]*url="([^"]+)"/i)?.[1];
  if (!link || !image || !media) { fail(`RSS item ${index + 1} is missing a guide link or image metadata.`); continue; }
  if (image !== media) fail(`RSS item ${index + 1} has inconsistent enclosure and media image URLs.`);
  try {
    const pageUrl = new URL(link);
    const imageUrl = new URL(image);
    const slug = pageUrl.pathname.match(/^\/guides\/([^/]+)\/$/)?.[1];
    if (slug) checkRSSProductTerms(slug,block);
    if (pageUrl.origin !== site.origin || imageUrl.origin !== site.origin) fail(`RSS item ${index + 1} links outside the selected site origin.`);
    const imagePath = path.join('dist', imageUrl.pathname.replace(/^\//, ''));
    const meta = await sharp(imagePath).metadata();
    if (meta.format !== 'png' || meta.width !== 1000 || meta.height !== 1500) fail(`RSS item ${index + 1} image must be a 1000×1500 PNG.`);
  } catch (error) {
    fail(`RSS item ${index + 1} image could not be verified: ${error.message}`);
  }
}

// Existing Pinterest board feeds are intentionally curated, not a copy of the full catalogue.
const boardNames = ['home-office', 'smart-home', 'kitchen-home-tech', 'travel-tech', 'computing-gaming'];
const approvedSlugs = new Set(eligible.map(guide => guide.slug));
const boardGuids = new Set();
for (const board of boardNames) {
  const file = path.join('dist', 'rss', board + '.xml');
  let boardRss;
  try { boardRss = await fs.readFile(file, 'utf8'); }
  catch (error) { fail(`Board RSS missing: ${board} (${error.message})`); continue; }
  if (!/^<\?xml[^>]+\?>\s*<rss version="2\.0"/i.test(boardRss)) fail(`Invalid board RSS: ${board}`);
  const blocks = [...boardRss.matchAll(/<item>([\s\S]*?)<\/item>/gi)].map(match => match[1]);
  if (!blocks.length) fail(`Empty board RSS: ${board}`);
  for (const block of blocks) {
    const link = block.match(/<link>([^<]+)<\/link>/i)?.[1];
    const guid = block.match(/<guid isPermaLink="true">([^<]+)<\/guid>/i)?.[1];
    const image = block.match(/<enclosure\s+[^>]*url="([^"]+)"/i)?.[1];
    const media = block.match(/<media:content\s+[^>]*url="([^"]+)"/i)?.[1];
    if (!link || link !== guid || !image || image !== media) { fail(`Invalid board item metadata: ${board}`); continue; }
    if (boardGuids.has(guid)) fail(`Duplicate board RSS GUID: ${guid}`);
    boardGuids.add(guid);
    try {
      const page = new URL(link);
      const slug = page.pathname.match(/^\/guides\/([^/]+)\/$/)?.[1];
      if (slug) checkRSSProductTerms(slug,block);
      if (!slug || !approvedSlugs.has(slug) || page.origin !== site.origin) fail(`Unapproved or incorrect board guide: ${link}`);
      if (image !== new URL(`/images/pinterest/${slug}.png`, site).href) fail(`Incorrect board cover: ${link}`);
    } catch (error) { fail(`Invalid board URL: ${board} (${error.message})`); }
  }
}

const snippets = JSON.parse(await fs.readFile('dist/social-snippets.json', 'utf8'));
if (snippets.guideCount !== eligible.length || snippets.items.length !== eligible.length) fail('Social bundle does not match the explicitly approved guide count.');
for (const item of snippets.items) {
  const productSection = item.mediumSubstack.content.split('## Products covered')[1]?.split('## Read the complete buying guide')[0] ?? '';
  for (const name of heldNames(item.slug)) if (productSection.includes('- ' + name + '\n')) fail('Held or region-limited product named in social product list: ' + item.slug + ' / ' + name);
  if (item.x.characterCount > 259) fail(`X snippet exceeds the 259-character limit: ${item.slug}`);
  if (item.canonicalUrl !== item.mediumSubstack.canonicalUrl) fail(`Canonical URL mismatch in social bundle: ${item.slug}`);
  if (!item.mediumSubstack.content.includes(`Canonical source: ${item.canonicalUrl}`)) fail(`Medium/Substack draft is missing its canonical source: ${item.slug}`);
}

if (errors.length) {
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Distribution checks passed: RSS 2.0, ${eligible.length} approved guides, original vertical covers, ${boardGuids.size} unique approved board items, and matching social snippets.`);
