import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const norm = (v) => String(v ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
const generic = new Set([
  'confirm the exact model, specifications, regional compatibility and current seller before buying.',
  'check exact manufacturer specifications and current availability before buying.',
]);
const routeKey = (slug) => slug.replace(/-(?:us-uk|uk-us|uk-buying-guide|us-buying-guide|us|uk)$/, '');
const sectionSignature = (s) => norm([s.heading, s.body, ...(s.points ?? [])].join(' '));

export function inspectEditorialDelta(before, after) {
  const old = new Map((before.guides ?? []).map(g => [g.slug, g]));
  const issues = [], warnings = [];
  const affected = new Set();
  for (const g of after.guides ?? []) {
    const prior = old.get(g.slug);
    const oldProducts = new Map((prior?.products ?? []).map(p => [p.name, p]));
    const counts = new Map();
    for (const p of g.products ?? []) {
      const v = norm(p.verdict);
      counts.set(v, (counts.get(v) ?? 0) + 1);
    }
    for (const p of g.products ?? []) {
      // Limit mandatory checks to new model cards or materially changed editorial fields.
      const previous = oldProducts.get(p.name);
      const fields = ['bestFor','pros','cons','verdict','source','sourceNote','us_identifier','uk_identifier'];
      if (previous && fields.every(k => JSON.stringify(previous[k]) === JSON.stringify(p[k]))) continue;
      affected.add(g.slug);
      const v = norm(p.verdict);
      if (!v || generic.has(v)) issues.push(`${g.slug}: ${p.name}: empty or known generic verdict`);
      if (v && (counts.get(v) ?? 0) > 1) issues.push(`${g.slug}: ${p.name}: same verdict repeated within guide`);
      try { const u = new URL(p.source); if (u.protocol !== 'https:') throw new Error(); }
      catch { issues.push(`${g.slug}: ${p.name}: missing/invalid source URL`); }
      for (const m of ['us','uk']) if (/(\bUS|\bUK) \1$/i.test(p[m + '_identifier'] ?? '')) issues.push(`${g.slug}: ${p.name}: doubled market suffix`);
    }
    if (!prior || JSON.stringify(g.decisionSections) !== JSON.stringify(prior.decisionSections)) affected.add(g.slug);
  }
  const groups = new Map();
  for (const g of after.guides ?? []) {
    const k = routeKey(g.slug);
    groups.set(k, [...(groups.get(k) ?? []), g]);
  }
  for (const candidates of groups.values()) {
    for (let i=0;i<candidates.length;i++) for(let j=i+1;j<candidates.length;j++) {
      const [a,b] = [candidates[i],candidates[j]];
      if (!affected.has(a.slug) && !affected.has(b.slug)) continue;
      const s = new Set((a.decisionSections ?? []).map(sectionSignature));
      const same = (b.decisionSections ?? []).filter(x => s.has(sectionSignature(x))).map(x => x.heading);
      if (same.length) warnings.push(`${a.slug} / ${b.slug}: shared editorial section(s) for reviewer: ${same.join('; ')}`);
    }
  }
  return { issues, warnings, affected: [...affected].sort() };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const i = process.argv.indexOf('--base-ref');
  const baseRef = i < 0 ? '' : process.argv[i+1];
  if (!/^[a-f0-9]{40}$/i.test(baseRef)) throw new Error('Supply exact --base-ref SHA; do not guess baseline.');
  const previous = JSON.parse(execFileSync('git',['show',baseRef + ':src/data/products.json'],{maxBuffer: 100 * 1024 * 1024, encoding:'utf8'}));
  const current = JSON.parse(fs.readFileSync('src/data/products.json','utf8'));
  const result = inspectEditorialDelta(previous,current);
  for (const w of result.warnings) console.warn('Editorial review flag (not a Google score): ' + w);
  for (const e of result.issues) console.error('Editorial defect: ' + e);
  console.log('Affected guide count: ' + result.affected.length + '; objective defects: ' + result.issues.length + '; review flags: ' + result.warnings.length + '. This check does not certify content value or review provenance.');
  if (result.issues.length) process.exitCode=1;
}
