import test, { mock, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { cachedCalls } from '../_handlers/tenders.js';

const T0 = Date.parse('2026-06-01T00:00:00Z');
const HOUR = 3600000;
const DAY = 24 * HOUR;

const item = (id, daysAhead) => ({
  url: `https://example.test/${id}`,
  metadata: {
    identifier: [id],
    type: ['1'],
    title: [`Call ${id}`],
    status: ['31094502'],
    deadlineDate: [new Date(T0 + daysAhead * DAY).toISOString().replace('Z', '+0000')],
  },
});

let portalUp = true;
let requests = 0;
let slowPortal = null;
mock.method(globalThis, 'fetch', async () => {
  requests += 1;
  if (slowPortal) await slowPortal;
  if (!portalUp) return { ok: false, status: 504 };
  return { ok: true, json: async () => ({ totalResults: 2, results: [item('A', 5), item('B', 20)] }) };
});

const settle = () => new Promise((resolve) => setTimeout(resolve, 50));
const clock = (offsetMs) => mock.timers.setTime(T0 + offsetMs);
const start = () => {
  mock.timers.enable({ apis: ['Date'], now: T0 });
  portalUp = true;
  requests = 0;
};
afterEach(() => mock.timers.reset());

test('with nothing saved, a portal failure is an error', async () => {
  start();
  portalUp = false;
  await assert.rejects(cachedCalls({ q: 'nothing-saved' }), /504/);
});

test('a fresh list is reused without calling the portal again', async () => {
  start();
  await cachedCalls({ q: 'fresh' });
  clock(HOUR);
  const again = await cachedCalls({ q: 'fresh' });
  assert.equal(requests, 1);
  assert.equal(again.stale, undefined);
});

test('when the portal fails, the last list is served as stale without passed deadlines', async () => {
  start();
  await cachedCalls({ q: 'outage' });
  portalUp = false;

  clock(7 * HOUR + 6 * DAY);
  const stale = await cachedCalls({ q: 'outage' });
  assert.equal(stale.stale, true);
  assert.deepEqual(stale.calls.map((c) => c.id), ['B']);
  assert.equal(stale.total, 1);
  assert.equal(stale.fetchedAt, new Date(T0).toISOString());
});

test('after a failure the portal is not retried for a few minutes, then it is', async () => {
  start();
  await cachedCalls({ q: 'retry' });
  portalUp = false;

  clock(7 * HOUR);
  await cachedCalls({ q: 'retry' });
  const afterFirstFailure = requests;
  clock(7 * HOUR + 2 * 60000);
  await cachedCalls({ q: 'retry' });
  assert.equal(requests, afterFirstFailure);

  clock(7 * HOUR + 6 * 60000);
  await cachedCalls({ q: 'retry' });
  assert.ok(requests > afterFirstFailure);

  portalUp = true;
  clock(7 * HOUR + 12 * 60000);
  const recovered = await cachedCalls({ q: 'retry' });
  assert.equal(recovered.stale, undefined);
  assert.equal(recovered.fetchedAt, new Date(T0 + 7 * HOUR + 12 * 60000).toISOString());
});

test('a list older than two weeks is not shown', async () => {
  start();
  await cachedCalls({ q: 'ancient' });
  portalUp = false;
  clock(15 * DAY);
  await assert.rejects(cachedCalls({ q: 'ancient' }), /504/);
});

test('a visitor gets an older list at once while it is refreshed in the background', async () => {
  start();
  await cachedCalls({ q: 'background' });
  clock(7 * HOUR);
  let answer;
  slowPortal = new Promise((resolve) => (answer = resolve));

  const shown = await cachedCalls({ q: 'background', background: true });
  assert.equal(shown.fetchedAt, new Date(T0).toISOString());
  assert.equal(shown.stale, undefined);
  assert.equal(requests, 2);

  answer();
  slowPortal = null;
  await settle();
  const next = await cachedCalls({ q: 'background', background: true });
  assert.equal(next.fetchedAt, new Date(T0 + 7 * HOUR).toISOString());
  assert.equal(requests, 2);
});

test('a failed background refresh marks the list stale and is not repeated for a few minutes', async () => {
  start();
  await cachedCalls({ q: 'background-outage' });
  portalUp = false;
  clock(7 * HOUR);

  await Promise.all([cachedCalls({ q: 'background-outage', background: true }), cachedCalls({ q: 'background-outage', background: true })]);
  await settle();
  assert.equal(requests, 2);

  const next = await cachedCalls({ q: 'background-outage', background: true });
  assert.equal(next.stale, true);
  assert.equal(requests, 2);
});
