import test from 'node:test';
import assert from 'node:assert/strict';
import { accessibilityWorkerCount, runBoundedRouteAudit } from './accessibility-scheduler.mjs';

test('worker count defaults to two and accepts only explicit one or two', () => {
  assert.equal(accessibilityWorkerCount(undefined), 2);
  assert.equal(accessibilityWorkerCount(''), 2);
  assert.equal(accessibilityWorkerCount('1'), 1);
  assert.equal(accessibilityWorkerCount('2'), 2);
  for (const value of ['0', '3', '-1', '2.5', 'NaN', 'all']) {
    assert.throws(() => accessibilityWorkerCount(value), /must be 1 or 2/);
  }
});

test('exactly one audit per route; bounded concurrency and deterministic summary order', async () => {
  const routes = Array.from({ length: 447 }, (_, i) => '/route-' + i + '/');
  const seen = new Set(), busy = new Set();
  let active = 0, peak = 0;
  const outcomes = await runBoundedRouteAudit(routes, ['page-a', 'page-b'], async (route, page) => {
    assert.ok(!seen.has(route));
    seen.add(route);
    assert.ok(!busy.has(page));
    busy.add(page);
    active++;
    peak = Math.max(peak, active);
    try {
      await new Promise(resolve => setImmediate(resolve));
      return route + ' checked';
    } finally {
      busy.delete(page);
      active--;
    }
  });
  assert.equal(peak, 2);
  assert.equal(seen.size, 447);
  assert.equal(busy.size, 0);
  assert.deepEqual(outcomes.map(outcome => outcome.route), routes);
  assert.ok(outcomes.every(outcome => outcome.ok && outcome.value === outcome.route + ' checked'));
});

test('route rejection stays a failed ordered outcome and the queue continues', async () => {
  const routes = ['first', 'bad-navigation', 'bad-analysis', 'last'];
  const outcomes = await runBoundedRouteAudit(routes, [1, 2], async route => {
    if (route === 'bad-navigation') throw new Error('navigation timeout');
    if (route === 'bad-analysis') throw new Error('axe failed');
    return route;
  });
  assert.deepEqual(outcomes, [
    { route: 'first', ok: true, value: 'first' },
    { route: 'bad-navigation', ok: false, error: 'navigation timeout' },
    { route: 'bad-analysis', ok: false, error: 'axe failed' },
    { route: 'last', ok: true, value: 'last' }
  ]);
});

test('one-worker fallback preserves every route without overlap; invalid pools reject', async () => {
  let active = 0;
  const routes = ['a', 'b', 'c'];
  const outcomes = await runBoundedRouteAudit(routes, ['page'], async route => {
    assert.equal(++active, 1);
    await new Promise(resolve => setImmediate(resolve));
    active--;
    return route;
  });
  assert.deepEqual(outcomes.map(result => result.value), routes);
  for (const workers of [[], [1, 1], [1, 2, 3]]) {
    await assert.rejects(runBoundedRouteAudit(routes, workers, () => {}), /distinct audit workers/);
  }
  await assert.rejects(runBoundedRouteAudit(['a', 'a'], [1], () => {}), /unique audit routes/);
});

test('a later route can finish first without changing output order', async () => {
  let releaseFirst;
  const waitFirst = new Promise(resolve => { releaseFirst = resolve; });
  const finished = [];
  const outcomes = await runBoundedRouteAudit(['slow', 'fast', 'third'], [1, 2], async route => {
    if (route === 'slow') await waitFirst;
    finished.push(route);
    if (route === 'fast') releaseFirst();
    return route;
  });
  assert.equal(finished[0], 'fast');
  assert.deepEqual(outcomes.map(outcome => outcome.route), ['slow', 'fast', 'third']);
});
