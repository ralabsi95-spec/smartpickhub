// A bounded route scheduler; resources remain owned by the browser audit.
export function accessibilityWorkerCount(value) {
  if (value === undefined || value === '') return 2;
  if (value === '1' || value === '2') return Number(value);
  throw new Error('ACCESSIBILITY_WORKERS must be 1 or 2.');
}

/**
 * Run every route once with one or two distinct worker resources. Results retain
 * input order; an individual route error is a failed outcome, not a dropped
 * route, and cannot abort the remaining queue.
 */
export async function runBoundedRouteAudit(routes, workers, audit) {
  if (!Array.isArray(workers) || workers.length < 1 || workers.length > 2 || new Set(workers).size !== workers.length) {
    throw new Error('Expected one or two distinct audit workers.');
  }
  if (!Array.isArray(routes) || new Set(routes).size !== routes.length) throw new Error('Expected unique audit routes.');
  const outcomes = new Array(routes.length);
  let next = 0;
  await Promise.all(workers.map(async (worker) => {
    for (;;) {
      const index = next++;
      if (index >= routes.length) return;
      const route = routes[index];
      try {
        outcomes[index] = { route, ok: true, value: await audit(route, worker) };
      } catch (error) {
        outcomes[index] = { route, ok: false, error: error instanceof Error ? error.message : String(error) };
      }
    }
  }));
  return outcomes;
}
