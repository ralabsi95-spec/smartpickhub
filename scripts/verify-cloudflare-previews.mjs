import { pathToFileURL } from 'node:url';
import { randomUUID } from 'node:crypto';

const PROJECTS = ['smartpickhub', 'smartpickhub-preview'];
const MAX_ATTEMPTS = 13;
const RETRY_DELAY_MS = 15000;
// Cloudflare dashboard displayed this shortened alias on BOTH approved projects for
// editorial/portable-monitors-ready, while the original long alias returned 404.
// Keep the explicit observed exception, not a caller-supplied hostname or guessed alias.
// Keep new editorial branch aliases at most 27 characters to avoid this edge case.
const OBSERVED_ALIASES = new Map([
  ['editorial/portable-monitors-ready', 'editorial-portable-monitors'],
  // Exact alias shown by both Cloudflare Pages PR #220 bot deployments.
  ['editorial/office-tools-discovery', 'editorial-office-tools-disco']
]);

export function previewUrls(branch, sha) {
  if (!/^[a-zA-Z0-9]+(?:[/-][a-zA-Z0-9]+)*$/.test(branch ?? '') ||
      !/^[a-f0-9]{40}$/.test(sha ?? '') ||
      branch.toLowerCase() === 'main') {
    throw new Error('Expected a non-production repository PR branch and a full lowercase commit SHA.');
  }
  // Cloudflare Pages lowercases branch names and replaces non-alphanumeric characters with hyphens.
  // Accept only simple branch names to avoid ambiguous aliases; never accept a caller-supplied hostname.
  const alias = OBSERVED_ALIASES.get(branch) ?? branch.toLowerCase().replace(/[^a-z0-9]/g, '-');
  if (alias.length > 63) throw new Error('Preview alias is outside the DNS label length.');
  return PROJECTS.map(project => ({ project, url: new URL('https://' + alias + '.' + project + '.pages.dev/deployment.json') }));
}

export async function verifyPreviews({ branch, sha, fetcher = fetch, delay = ms => new Promise(resolve => setTimeout(resolve, ms)), attempts = MAX_ATTEMPTS }) {
  const targets = previewUrls(branch, sha);
  if (!Number.isInteger(attempts) || attempts < 1 || attempts > MAX_ATTEMPTS) throw new Error('Invalid retry bound.');
  let observations = [];
  for (let attempt = 1; attempt <= attempts; attempt++) {
    observations = await Promise.all(targets.map(async ({ project, url }) => {
      const requested = new URL(url);
      requested.searchParams.set('_verify', randomUUID());
      try {
        const res = await fetcher(requested, { redirect: 'error', cache: 'no-store', headers: { 'Cache-Control': 'no-cache' }, signal: AbortSignal.timeout(10000) });
        if (res.status !== 200) return { project, url: url.href, matched: false, status: res.status, reason: 'HTTP ' + res.status };
        const marker = await res.json();
        const matched = marker?.commit === sha && marker?.branch === branch;
        return { project, url: url.href, matched, commit: /^[a-f0-9]{40}$/.test(marker?.commit ?? '') ? marker.commit : 'unknown',
          branch: marker?.branch === branch ? branch : 'different',
          generatedAt: typeof marker?.generatedAt === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(marker.generatedAt) ? marker.generatedAt : 'unknown' };
      } catch {
        return { project, url: url.href, matched: false, reason: 'Marker inaccessible or invalid JSON' };
      }
    }));
    if (observations.every(result => result.matched)) return { verified: true, branch, sha, observations };
    // Access denial and rate limits are explicit terminal failures, not preview-build delay.
    if (observations.some(result => result.status === 403 || result.status === 429)) break;
    if (attempt < attempts) await delay(RETRY_DELAY_MS);
  }
  return { verified: false, branch, sha, observations };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const result = await verifyPreviews({ branch: process.env.PREVIEW_BRANCH, sha: process.env.EXPECTED_PREVIEW_SHA });
    console.log('Cloudflare preview evidence: ' + JSON.stringify(result));
    if (!result.verified) {
      console.error('Preview markers not both verified. Do not merge until exact preview evidence is available.');
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
