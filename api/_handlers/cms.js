// Read-only proxy for published Strapi content (profiles and columns). News comes from the site's own database.
// Public role reads are enough, so no token is sent. Responses are cached at the edge
// so a sleeping Strapi instance does not slow the site down.

import { waitUntil } from '@vercel/functions';
import { listNews, PERIOD_DAYS, claimJobAttempt } from '../_lib/news.js';

const TIMEOUT_MS = 20000;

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

  try {
    let data;
    switch (type) {
      case 'profiles': {
        const json = await strapiGet(`profiles?${PROFILE_POPULATE}&sort=name:asc&pagination[pageSize]=100`);
        data = (json.data ?? []).map(cleanProfile);
        break;
      }
      case 'profile': {
        if (!slug) return res.status(400).json({ error: 'slug is required' });
        const json = await strapiGet(`profiles?${PROFILE_POPULATE}&filters[slug][$eq]=${enc(slug)}`);
        data = cleanProfile(json.data?.[0]);
        break;
      }
      case 'columns': {
        const author = url.searchParams.get('author');
        const limit = clampLimit(url.searchParams.get('limit'), 24, 100);
        const filter = author ? `&filters[profile][slug][$eq]=${enc(author)}` : '';
        const json = await strapiGet(
          `articles?${COLUMN_LIST_POPULATE}${filter}&sort=publishedAt:desc&pagination[pageSize]=${limit}`
        );
        data = (json.data ?? []).map((a) => cleanColumn(a));
        break;
      }
      case 'column': {
        if (!slug) return res.status(400).json({ error: 'slug is required' });
        const json = await strapiGet(`articles?${COLUMN_FULL_POPULATE}&filters[slug][$eq]=${enc(slug)}`);
        data = cleanColumn(json.data?.[0], true);
        break;
      }
      default:
        return res.status(400).json({ error: 'Unknown type' });
    }

    if (data === null) return res.status(404).json({ error: 'Not found' });
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return res.status(200).json({ data });
  } catch (error) {
    console.error('CMS proxy error:', error.message);
    return res.status(502).json({ error: 'CMS unavailable' });
  }
}
