import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { selectEligibleUrls } from './select-indexnow-delta.mjs';

const siteValue = process.env.PUBLIC_SITE_URL ?? process.env.SITE_URL ?? 'https://smartpickhub.net';
const apiKey = process.env.INDEXNOW_KEY ?? 'smartpickhub-20261119-7f3c9a2d4b6e8a1c';
const distDir = path.resolve(process.env.DIST_DIR ?? 'dist');

const skip = (reason) => {
  console.log(`IndexNow skipped: ${reason}`);
  process.exit(0);
};

if (!siteValue || !apiKey) skip('PUBLIC_SITE_URL/SITE_URL or INDEXNOW_KEY is not configured.');
if (!/^[A-Za-z0-9-]{8,128}$/.test(apiKey)) throw new Error('INDEXNOW_KEY must be 8–128 letters, numbers or hyphens.');

const site = new URL(siteValue);
const approvedProductionOrigin = 'https://smartpickhub.net';
if (site.origin !== approvedProductionOrigin || site.username || site.password || site.pathname !== '/' || site.search || site.hash) {
  skip('IndexNow is permitted only for the exact approved production origin https://smartpickhub.net.');
}
if (site.protocol !== 'https:' || site.hostname !== 'smartpickhub.net') {
  skip('the configured host is not the approved HTTPS production host.');
}

const robotsPath = path.join(distDir, 'robots.txt');
const homePath = path.join(distDir, 'index.html');
let robots = '';
let homepage = '';
try {
  [robots, homepage] = await Promise.all([
    fs.readFile(robotsPath, 'utf8'),
    fs.readFile(homePath, 'utf8'),
  ]);
} catch {
  skip('dist/robots.txt or dist/index.html is missing; build the site first.');
}
const blocksCrawling = (text) => /Disallow:\s*\/(?:[ \t]*#.*)?\s*(?:\r?\n|$)/i.test(text);
const blocksIndexing = (html) => (html.match(/<meta\b[^>]*>/gi) ?? []).some(tag =>
  /\bname\s*=\s*["']?robots\b/i.test(tag) && /\b(?:noindex|none)\b/i.test(tag));
if (blocksCrawling(robots)) skip('robots.txt blocks crawling.');
if (blocksIndexing(homepage)) skip('the built homepage contains a noindex directive.');

const sitemapCandidates = ['sitemap-index.xml', 'sitemap.xml'];
let sitemapText = '';
let sitemapFile = '';
for (const name of sitemapCandidates) {
  try {
    sitemapFile = path.join(distDir, name);
    sitemapText = await fs.readFile(sitemapFile, 'utf8');
    break;
  } catch {}
}
if (!sitemapText) skip('no sitemap XML was found in dist/.');

const parseLocs = (xml) => [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map((match) => match[1].trim().replaceAll('&amp;', '&'));
const sitemapUrls = parseLocs(sitemapText);
const approvedUrl = (url) => url.origin === site.origin && !url.username && !url.password;
const sitemapFiles = new Map([['/sitemap.xml', sitemapText]]);
const nestedSitemaps = sitemapUrls.filter((url) => /sitemap[^/]*\.xml(?:$|\?)/i.test(url));
let pageUrls = nestedSitemaps.length ? [] : sitemapUrls;
for (const nestedUrl of nestedSitemaps) {
  const nested = new URL(nestedUrl);
  if (!approvedUrl(nested)) skip('unapproved child sitemap origin.');
  const relative = nested.pathname.replace(/^\//, '');
  const nestedXml = await fs.readFile(path.join(distDir, relative), 'utf8');
  sitemapFiles.set(nested.href, nestedXml);
  pageUrls.push(...parseLocs(nestedXml));
}
pageUrls = [...new Set(pageUrls)].filter((value) => {
  try {
    const url = new URL(value);
    return approvedUrl(url) && !url.pathname.endsWith('.xml') && !url.pathname.endsWith('.png');
  } catch { return false; }
});

if (pageUrls.length === 0) skip('the sitemap contains no eligible same-host page URLs.');
if (pageUrls.length > 10000) throw new Error('IndexNow accepts at most 10,000 URLs per request; split the sitemap before submission.');

const keyFile = path.join(distDir, `${apiKey}.txt`);
await fs.writeFile(keyFile, apiKey, 'utf8');
if (process.env.INDEXNOW_PREPARE_ONLY === 'true') {
  console.log(`IndexNow key file prepared at dist/${apiKey}.txt. Deploy this build before running the notification step.`);
  process.exit(0);
}

const expectedDeploymentSha = process.env.EXPECTED_DEPLOYMENT_SHA;
if (!/^[a-f0-9]{40}$/.test(expectedDeploymentSha ?? '')) skip('a full EXPECTED_DEPLOYMENT_SHA is required.');
const keyLocation = new URL(`/${apiKey}.txt`, site);

// Only GETs are retried. A fresh query helps with default edge cache keys,
// but the contents must still pass verification even if queries are ignored.
async function readLive(resource, signal) {
  const url = new URL(resource, site);
  if (!approvedUrl(url)) skip('unapproved verification origin.');
  url.searchParams.set('_verify', randomUUID());
  const response = await fetch(url, {
    signal, redirect: 'error', cache: 'no-store',
    headers: { 'Cache-Control': 'no-cache' },
  });
  if (response.status !== 200) throw new Error(`${resource === keyLocation ? 'key file' : url.pathname} returned HTTP ${response.status}`);
  if (url.pathname === '/' && /\b(noindex|none)\b/i.test(response.headers.get('x-robots-tag') ?? '')) {
    skip('the live homepage has a noindex header.');
  }
  return response.text();
}

async function checkMarker(signal) {
  const text = await readLive('/deployment.json', signal);
  let marker;
  try { marker = JSON.parse(text); } catch { throw new Error('invalid deployment marker'); }
  if (marker?.commit !== expectedDeploymentSha) {
    const observed = /^[a-f0-9]{40}$/.test(marker?.commit) ? marker.commit : 'unknown';
    throw new Error(`live commit ${observed} differs from ${expectedDeploymentSha}`);
  }
}

// These files are deterministic build outputs. Compare the full sitemap,
// including lastmod changes on releases that keep the same set of URLs.
const normalized = (text) => text.trim().replaceAll('\r\n', '\n');
async function verifyRelease(signal) {
  await checkMarker(signal);
  const liveRobots = await readLive('/robots.txt', signal);
  if (blocksCrawling(liveRobots)) skip('live robots.txt blocks crawling.');
  if (!liveRobots.trim() || normalized(liveRobots) !== normalized(robots)) {
    throw new Error('live robots.txt differs from this build');
  }
  const liveHome = await readLive('/', signal);
  if (blocksIndexing(liveHome)) skip('the live production homepage contains noindex.');
  if (!/<html\b/i.test(liveHome)) throw new Error('live homepage is missing');
  for (const [resource, xml] of sitemapFiles) {
    if (normalized(await readLive(resource, signal)) !== normalized(xml)) {
      throw new Error('live sitemap differs from this build');
    }
  }
  if ((await readLive(keyLocation, signal)).trim() !== apiKey) throw new Error('live key mismatch');
  await checkMarker(signal);
}

const attempts = 6;
for (let attempt = 1; attempt <= attempts; attempt++) {
  try {
    await verifyRelease(AbortSignal.timeout(15_000));
    break;
  } catch (error) {
    const reason = `verification ${attempt}/${attempts}: ${error.message}`;
    if (attempt === attempts) skip(reason);
    console.log(`IndexNow waiting for production ${reason}`);
    await new Promise(resolve => setTimeout(resolve, 10_000));
  }
}

// Verify the complete live release, then notify only actual material changes.
let delta;
try {
  delta = JSON.parse(await fs.readFile(process.env.INDEXNOW_DELTA_FILE ?? '', 'utf8'));
  pageUrls = selectEligibleUrls(pageUrls, delta, expectedDeploymentSha);
} catch (error) {
  throw new Error('Missing or invalid release delta: ' + error.message);
}

// A release-level attempt ledger is written by the workflow before this CLI.
if (delta.alreadyAttempted) skip('exact production verified; prior attempt or confirmed checkpoint already recorded for this SHA, no replay.');
const confirmPath = process.env.INDEXNOW_CONFIRMATION_FILE;
async function writeConfirmation(status,count) {
  if (confirmPath) await fs.writeFile(confirmPath, JSON.stringify({sha:expectedDeploymentSha,status,count})+'\n','utf8');
}
if (!pageUrls.length) {
  await writeConfirmation('verified-no-delta',0);
  skip('verified production, no material changed eligible URLs in the release delta.');
}

// Never replay a POST, including redirects or an ambiguous transport failure.
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  redirect: 'error',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: site.hostname,
    key: apiKey,
    keyLocation: keyLocation.href,
    urlList: pageUrls,
  }),
});
if (!response.ok) {
  const body = await response.text();
  throw new Error(`IndexNow returned HTTP ${response.status}: ${body.slice(0, 500)}`);
}
await writeConfirmation('accepted',pageUrls.length);
console.log(`IndexNow accepted notification for ${pageUrls.length} URLs on ${site.hostname}. Acceptance is not a guarantee of crawling or indexing.`);
