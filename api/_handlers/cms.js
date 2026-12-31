// Read-only proxy for published Strapi content (profiles and columns). News comes from the site's own database.
// Public role reads are enough, so no token is sent. Responses are cached at the edge, and the
// last good answer is saved so a sleeping Strapi instance never leaves the site empty.

import { waitUntil } from '@vercel/functions';
import { listNews, PERIOD_DAYS, claimJobAttempt } from '../_lib/news.js';
import { getDb, ensureTable } from '../_lib/db.js';

const TIMEOUT_MS = 20000;
// Strapi on Render's free plan sleeps after 15 idle minutes and takes about a minute to wake.
// Meanwhile it answers 429/5xx or holds the request open.
const QUICK_MS = 4000;
const RETRY_DELAYS_MS = [3000, 7000, 15000, 20000];
const WAKING_STATUSES = new Set([429, 502, 503, 504]);

const baseUrl = () => process.env.STRAPI_URL?.replace(/\/+$/, '') || null;

const mediaUrl = (media) => {
  const url = media?.url;
  if (!url) return null;
  return url.startsWith('http') ? url : `${baseUrl()}${url}`;
};

async function strapiGet(path) {
  const res = await fetch(`${baseUrl()}/api/${path}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) {
    const err = new Error(`Strapi responded ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const isWaking = (err) => (err.status ? WAKING_STATUSES.has(err.status) : err.name === 'TimeoutError');

async function loadWhileWaking(load, retryDelays) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await load();
    } catch (err) {
      if (!isWaking(err) || attempt >= retryDelays.length) throw err;
      await delay(retryDelays[attempt]);
    }
  }
}

// Last good answer per request, kept in memory and in Postgres. These rows are never expired
// by age: an old copy is still better than an empty page while Strapi wakes up.
const saved = new Map();

async function readSaved(key) {
  let best = saved.get(key) ?? null;
  try {
    const sql = await getDb();
    if (sql) {
      await ensureTable(sql);
      const rows = await sql`SELECT data FROM api_cache WHERE key = ${key} LIMIT 1`;
      const raw = rows[0]?.data;
      const row = typeof raw === 'string' ? JSON.parse(raw) : raw;
      if (row && (!best || Date.parse(row.savedAt) > Date.parse(best.savedAt))) best = row;
    }
  } catch (err) {
    console.warn('CMS saved copy read failed:', err.message);
  }
  return best;
}

async function writeSaved(key, data) {
  if (data === null) saved.delete(key);
  else saved.set(key, { data, savedAt: new Date().toISOString() });
  try {
    const sql = await getDb();
    if (!sql) return;
    await ensureTable(sql);
    if (data === null) {
      await sql`DELETE FROM api_cache WHERE key = ${key}`;
    } else {
      await sql`
        INSERT INTO api_cache (key, data, created_at) VALUES (${key}, ${JSON.stringify(saved.get(key))}, NOW())
        ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, created_at = NOW()
      `;
    }
  } catch (err) {
    console.warn('CMS saved copy write failed:', err.message);
  }
}

// Fresh content when Strapi answers quickly. Otherwise the saved copy at once, while the
// wake-up carries on in the background and refreshes the copy for the next visitor.
// With nothing saved yet, the visitor waits for Strapi to wake.
export async function cmsContent(key, load, { quickMs = QUICK_MS, retryDelays = RETRY_DELAYS_MS } = {}) {
  const fresh = loadWhileWaking(load, retryDelays).then(
    (data) => ({ data }),
    (error) => ({ error })
  );
  waitUntil(fresh.then((r) => (r.error ? undefined : writeSaved(key, r.data))));

  let timer;
  const quick = await Promise.race([fresh, new Promise((resolve) => (timer = setTimeout(resolve, quickMs, null)))]);
  clearTimeout(timer);
  if (quick && !quick.error) return { data: quick.data };

  const copy = await readSaved(key);
  if (copy) {
    console.warn(`CMS slow or asleep, serving the copy saved ${copy.savedAt}:`, quick?.error?.message ?? 'no answer yet');
    return { data: copy.data, stale: true };
  }

  const result = await fresh;
  if (result.error) throw result.error;
  return { data: result.data };
}

const PROFILE_POPULATE = [
  'populate[photo][fields][0]=url',
  'populate[sectors]=true',
  'populate[services]=true',
  'populate[experience]=true',
  'populate[testimonials]=true',
].join('&');

const withoutId = (obj) => Object.fromEntries(Object.entries(obj).filter(([k]) => k !== 'id'));

function cleanProfile(p) {
  if (!p) return null;
  return {
    slug: p.slug,
    name: p.name,
    kind: p.kind,
    headline: p.headline ?? null,
    photo: mediaUrl(p.photo),
    city: p.city ?? null,
    countryCode: p.countryCode ?? null,
    countryName: p.countryName ?? null,
    languages: p.languages ?? null,
    since: p.since ?? null,
    bio: p.bio ?? null,
    sectors: (p.sectors ?? []).map((s) => s.sector),
    services: (p.services ?? []).map(withoutId),
    experience: (p.experience ?? []).map(withoutId),
    // Never send a testimonial to the browser without written consent on file.
    testimonials: (p.testimonials ?? [])
      .filter((t) => t.consentOnFile)
      .map(({ quote, clientName, clientRole, clientOrganisation, clientVerified }) => ({
        quote,
        clientName,
        clientRole,
        clientOrganisation,
        clientVerified: Boolean(clientVerified),
      })),
    identityStatus: p.identityStatus ?? 'pending',
    identityVerificationMethod: p.identityVerificationMethod ?? null,
    identityVerifiedAt: p.identityVerifiedAt ?? null,
    vatId: p.vatId ?? null,
    lei: p.lei ?? null,
    linkedin: p.linkedin ?? null,
    website: p.website ?? null,
    updatedAt: p.updatedAt,
  };
}

const COLUMN_LIST_POPULATE = [
  'populate[cover][fields][0]=url',
  'populate[profile][fields][0]=name',
  'populate[profile][fields][1]=slug',
  'populate[profile][fields][2]=headline',
  'populate[category][fields][0]=name',
].join('&');

const COLUMN_FULL_POPULATE = [
  COLUMN_LIST_POPULATE,
  'populate[blocks][on][shared.rich-text]=true',
  'populate[blocks][on][shared.quote]=true',
  'populate[blocks][on][shared.media][populate][file][fields][0]=url',
  'populate[blocks][on][shared.media][populate][file][fields][1]=alternativeText',
].join('&');

function cleanColumn(a, withBody = false) {
  if (!a) return null;
  const out = {
    slug: a.slug,
    title: a.title,
    description: a.description ?? null,
    format: a.format ?? 'column',
    cover: mediaUrl(a.cover),
    category: a.category?.name ?? null,
    author: a.profile ? { name: a.profile.name, slug: a.profile.slug, headline: a.profile.headline ?? null } : null,
    publishedAt: a.publishedAt,
  };
  if (withBody) {
    out.blocks = (a.blocks ?? [])
      .map((b) => {
        if (b.__component === 'shared.rich-text') return { type: 'text', body: b.body ?? '' };
        if (b.__component === 'shared.quote') return { type: 'quote', title: b.title ?? null, body: b.body ?? '' };
        if (b.__component === 'shared.media' && b.file)
          return { type: 'image', url: mediaUrl(b.file), alt: b.file.alternativeText ?? '' };
        return null;
      })
      .filter(Boolean);
  }
  return out;
}

// If the scheduled runs were missed, refresh in the background after the response is sent.
// Retried at most once an hour across all visitors.
async function refreshNewsIfStale() {
  if (!process.env.DATABASE_URL) return;
  try {
    const { isNewsStale, runNewsJob } = await import('./news-refresh.js');
    if (!(await isNewsStale()) || !(await claimJobAttempt(60))) return;
    await runNewsJob();
  } catch (error) {
    console.error('Background news refresh failed:', error.message);
  }
}

const enc = encodeURIComponent;
const clampLimit = (v, d, max) => Math.min(Math.max(parseInt(v, 10) || d, 1), max);

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const url = new URL(req.url, 'http://localhost');
  const type = url.searchParams.get('type');
  const slug = url.searchParams.get('slug');

  if (type === 'news') {
    try {
      const period = url.searchParams.get('period');
      const data = await listNews(clampLimit(url.searchParams.get('limit'), 20, 100), Object.hasOwn(PERIOD_DAYS, period) ? period : null);
      waitUntil(refreshNewsIfStale());
      res.setHeader('Cache-Control', data.length ? 'public, s-maxage=300, stale-while-revalidate=86400' : 'no-store');
      return res.status(200).json({ data });
    } catch (error) {
      console.error('News lookup failed:', error.message);
      return res.status(502).json({ error: 'News unavailable' });
    }
  }

  if (!baseUrl()) return res.status(503).json({ error: 'CMS not configured' });

  let key;
  let load;
  switch (type) {
    case 'profiles':
      key = 'cms:v1:profiles';
      load = async () => {
        const json = await strapiGet(`profiles?${PROFILE_POPULATE}&sort=name:asc&pagination[pageSize]=100`);
        return (json.data ?? []).map(cleanProfile);
      };
      break;
    case 'profile':
      if (!slug) return res.status(400).json({ error: 'slug is required' });
      key = `cms:v1:profile:${slug}`;
      load = async () => {
        const json = await strapiGet(`profiles?${PROFILE_POPULATE}&filters[slug][$eq]=${enc(slug)}`);
        return cleanProfile(json.data?.[0]);
      };
      break;
    case 'columns': {
      const author = url.searchParams.get('author');
      const limit = clampLimit(url.searchParams.get('limit'), 24, 100);
      const filter = author ? `&filters[profile][slug][$eq]=${enc(author)}` : '';
      key = `cms:v1:columns:${author ?? ''}:${limit}`;
      load = async () => {
        const json = await strapiGet(
          `articles?${COLUMN_LIST_POPULATE}${filter}&sort=publishedAt:desc&pagination[pageSize]=${limit}`
        );
        return (json.data ?? []).map((a) => cleanColumn(a));
      };
      break;
    }
    case 'column':
      if (!slug) return res.status(400).json({ error: 'slug is required' });
      key = `cms:v1:column:${slug}`;
      load = async () => {
        const json = await strapiGet(`articles?${COLUMN_FULL_POPULATE}&filters[slug][$eq]=${enc(slug)}`);
        return cleanColumn(json.data?.[0], true);
      };
      break;
    default:
      return res.status(400).json({ error: 'Unknown type' });
  }

  try {
    const { data, stale } = await cmsContent(key, load);
    if (data === null) return res.status(404).json({ error: 'Not found' });
    // A saved copy is re-checked soon so fresh content replaces it once Strapi is awake.
    res.setHeader('Cache-Control', stale ? 'public, s-maxage=60' : 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).json({ data });
  } catch (error) {
    console.error('CMS proxy error:', error.message);
    return res.status(502).json({ error: 'CMS unavailable' });
  }
}
