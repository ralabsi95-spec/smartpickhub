import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { accessibilityWorkerCount, runBoundedRouteAudit } from './accessibility-scheduler.mjs';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4321';
const catalogue = JSON.parse(fs.readFileSync('src/data/products.json', 'utf8'));
const guides = catalogue.guides ?? [];
if (guides.length === 0) throw new Error('No guide routes found in src/data/products.json.');

const pages = [
  '/',
  '/guides/',
  '/about/',
  '/affiliate-disclosure/',
  ...guides.map(({ slug }) => '/guides/' + slug + '/')
];
if (new Set(pages).size !== pages.length) throw new Error('Duplicate route detected in accessibility test list.');

fs.mkdirSync('test-reports/axe', { recursive: true });
const workerCount = accessibilityWorkerCount(process.env.ACCESSIBILITY_WORKERS);
const failures = [];
const summaries = [];
const contexts = [];
let browser;
const message = error => error instanceof Error ? error.message : String(error);

try {
  browser = await chromium.launch({ headless: true });
  // Exercise the library's actual client-side navigation on mobile before the route audit.
  let discoveryContext;
  try {
    discoveryContext = await browser.newContext();
    const discoveryPage = await discoveryContext.newPage();
    await discoveryPage.setViewportSize({ width: 390, height: 844 });
    await discoveryPage.goto(baseUrl + '/guides/#category=Travel%20Essentials', { waitUntil: 'domcontentloaded' });
    await discoveryPage.waitForFunction(() => document.querySelector('#guide-category')?.value === 'Travel Essentials');
    const all = discoveryPage.locator('[data-guide-card]');
    const visible = discoveryPage.locator('[data-guide-card]:not([hidden])');
    const total = await all.count();
    const categoryCount = await visible.count();
    assert.ok(categoryCount > 0 && categoryCount < total);
    assert.ok(await visible.evaluateAll(cards => cards.every(card => card.dataset.category === 'Travel Essentials')));
    await discoveryPage.locator('#guide-search').fill('coffee travel');
    await discoveryPage.waitForFunction(() => [...document.querySelectorAll('[data-guide-card]:not([hidden])')].some(card => card.textContent.includes('Insulated Travel Coffee Mugs')));
    await discoveryPage.locator('#guide-search').fill('');
    await discoveryPage.locator('#guide-category').selectOption('');
    await discoveryPage.waitForFunction(expected => document.querySelectorAll('[data-guide-card]:not([hidden])').length === expected, total);
    await discoveryPage.locator('#guide-search').fill('Contigo 2173387');
    await discoveryPage.waitForFunction(() => document.querySelectorAll('[data-guide-card]:not([hidden])').length === 1);
    assert.match(await visible.first().innerText(), /Insulated Travel Coffee Mugs/);
    await discoveryPage.locator('#guide-search').fill('');
    await discoveryPage.goto(baseUrl + '/guides/#category=%');
    await discoveryPage.waitForFunction(expected => document.querySelectorAll('[data-guide-card]:not([hidden])').length === expected, total);
    await discoveryPage.goto(baseUrl + '/guides/insulated-travel-coffee-mugs-us-uk/');
    assert.equal(await discoveryPage.locator('[data-market-shopping="us"]').count(), 1);
    assert.equal(await discoveryPage.locator('[data-market-shopping="uk"]').count(), 1);
    await discoveryPage.locator('.guide-category-link').click();
    await discoveryPage.waitForFunction(() => document.querySelector('#guide-category')?.value === 'Travel Essentials');
    assert.equal(await visible.count(), categoryCount);
    console.log('Guide discovery mobile smoke passed: category links, product model search, malformed hash fallback and both early market choices.');
  } catch (error) {
    failures.push('Guide discovery functional smoke: ' + message(error));
  } finally {
    if (discoveryContext) {
      try { await discoveryContext.close(); }
      catch (error) { failures.push('Guide discovery context cleanup: ' + message(error)); }
    }
  }

  // One Chromium process, distinct context/page per route worker. A failed
  // worker setup fails the gate but any surviving worker still audits every route.
  const workers = [];
  for (let i = 0; i < workerCount; i++) {
    try {
      const context = await browser.newContext();
      contexts.push(context);
      workers.push(await context.newPage());
    } catch (error) {
      failures.push('Accessibility worker ' + (i + 1) + ' setup: ' + message(error));
    }
  }
  if (!workers.length) {
    for (const route of pages) summaries.push({ route, status: 'failed', error: 'No audit worker available' });
    failures.push('No accessibility audit worker could be created.');
  } else {
    const outcomes = await runBoundedRouteAudit(pages, workers, async (route, page) => {
      const response = await page.goto(baseUrl + route, { waitUntil: 'networkidle' });
      if (!response || !response.ok()) {
        return { summary: { route, status: 'failed', error: 'non-success HTTP response' }, failures: [route + ': page did not return a successful HTTP response.'], logs: [] };
      }
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const incompleteDetails = results.incomplete.map((check) => ({
        id: check.id,
        impact: check.impact,
        description: check.description,
        help: check.help,
        helpUrl: check.helpUrl,
        nodes: check.nodes.map((node) => ({
          target: node.target,
          failureSummary: node.failureSummary,
          any: node.any.map(({ id, message }) => ({ id, message })),
          all: node.all.map(({ id, message }) => ({ id, message })),
          none: node.none.map(({ id, message }) => ({ id, message }))
        }))
      }));
      const report = { url: route, violations: results.violations, passes: results.passes.length, incomplete: results.incomplete.length, incompleteDetails };
      const file = path.join('test-reports/axe', (route === '/' ? 'home' : route.split('/').filter(Boolean).join('__')) + '.json');
      fs.writeFileSync(file, JSON.stringify(report, null, 2));
      const routeSummary = { route, status: 'passed', passes: results.passes.length, violations: results.violations.length, incomplete: results.incomplete.length, incompleteDetails };
      const logs = results.violations.map(violation => route + ' | ' + violation.impact + ' | ' + violation.id + ' | ' + violation.nodes.length + ' node(s)');
      const routeFailures = results.violations.filter(violation => violation.impact === 'critical' || violation.impact === 'serious')
        .map(violation => route + ': ' + violation.id + ' (' + violation.impact + ')');
      return { summary: routeSummary, failures: routeFailures, logs };
    });
    // Report in catalogue order regardless of worker completion order.
    for (const outcome of outcomes) {
      if (!outcome.ok) {
        summaries.push({ route: outcome.route, status: 'failed', error: outcome.error });
        failures.push(outcome.route + ': accessibility navigation/analyze/report error: ' + outcome.error);
        continue;
      }
      summaries.push(outcome.value.summary);
      failures.push(...outcome.value.failures);
      for (const log of outcome.value.logs) console.log(log);
    }
  }
} catch (error) {
  failures.push('Accessibility audit infrastructure: ' + message(error));
} finally {
  for (const [i, context] of contexts.entries()) {
    try { await context.close(); }
    catch (error) { failures.push('Accessibility worker ' + (i + 1) + ' cleanup: ' + message(error)); }
  }
  if (browser) {
    try { await browser.close(); }
    catch (error) { failures.push('Accessibility browser cleanup: ' + message(error)); }
  }
}

// Infrastructure failure must never create a passing partial summary. Include
// each missing route explicitly, in the same order as the existing report.
const byRoute = new Map(summaries.map(item => [item.route, item]));
if (byRoute.size !== summaries.length) failures.push('Duplicate route result detected.');
const orderedSummaries = pages.map(route => {
  if (byRoute.has(route)) return byRoute.get(route);
  failures.push(route + ': no accessibility audit result.');
  return { route, status: 'failed', error: 'No accessibility audit result' };
});

const totalViolations = orderedSummaries.reduce((sum, item) => sum + (item.violations ?? 0), 0);
const totalIncomplete = orderedSummaries.reduce((sum, item) => sum + (item.incomplete ?? 0), 0);
const summary = {
  status: failures.length ? 'failed' : 'passed',
  generatedAt: new Date().toISOString(),
  auditedRoutes: pages.length,
  guideCount: guides.length,
  totalViolations,
  totalIncomplete,
  results: orderedSummaries,
  failures
};
fs.writeFileSync('test-reports/axe/summary.json', JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
if (failures.length) {
  console.error('Accessibility audit failed:');
  for (const failure of failures) console.error('- ' + failure);
  process.exit(1);
}
console.log('axe-core audit passed: no serious or critical WCAG violations.');
