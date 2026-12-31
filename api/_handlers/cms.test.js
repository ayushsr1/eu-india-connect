import test from 'node:test';
import assert from 'node:assert/strict';
import { cmsContent } from './cms.js';

const opts = { quickMs: 30, retryDelays: [5, 5, 5] };
const settle = () => new Promise((resolve) => setTimeout(resolve, 80));
const waking = () => Object.assign(new Error('Strapi responded 429'), { status: 429 });
const never = () => new Promise(() => {});

test('while Strapi is asleep, visitors get the last good copy at once', async () => {
  assert.deepEqual(await cmsContent('t:asleep', async () => ['first'], opts), { data: ['first'] });
  await settle();

  const result = await cmsContent('t:asleep', never, opts);
  assert.deepEqual(result, { data: ['first'], stale: true });
});

test('a slow wake-up finishes in the background and refreshes the saved copy', async () => {
  await cmsContent('t:wake', async () => ['old'], opts);
  await settle();

  let calls = 0;
  const wakes = async () => {
    calls += 1;
    if (calls < 3) throw waking();
    await new Promise((resolve) => setTimeout(resolve, 40));
    return ['new'];
  };
  assert.deepEqual(await cmsContent('t:wake', wakes, opts), { data: ['old'], stale: true });
  await settle();

  assert.deepEqual(await cmsContent('t:wake', never, opts), { data: ['new'], stale: true });
});

test('with nothing saved, the visitor waits for Strapi to wake', async () => {
  let calls = 0;
  const load = async () => {
    calls += 1;
    if (calls < 3) throw waking();
    return ['woke'];
  };
  assert.deepEqual(await cmsContent('t:first', load, { ...opts, quickMs: 1 }), { data: ['woke'] });
  assert.equal(calls, 3);
});

test('a real error is not retried', async () => {
  let calls = 0;
  const load = async () => {
    calls += 1;
    throw Object.assign(new Error('Strapi responded 400'), { status: 400 });
  };
  await assert.rejects(cmsContent('t:bad', load, opts), /400/);
  assert.equal(calls, 1);
});

test('content removed from Strapi is not served from the saved copy', async () => {
  await cmsContent('t:removed', async () => ({ slug: 'demo' }), opts);
  await settle();
  assert.deepEqual(await cmsContent('t:removed', async () => null, opts), { data: null });
  await settle();

  await assert.rejects(cmsContent('t:removed', async () => Promise.reject(waking()), { ...opts, retryDelays: [] }), /429/);
});
