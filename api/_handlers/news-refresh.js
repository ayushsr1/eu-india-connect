// Daily news job (Vercel cron). Gemini searches Google for recent EU–India news,
// every link is opened and checked against a list of trusted sources, and the
// survivors are saved to Strapi as news items that link back to the original.
import { GoogleGenAI } from '@google/genai';
import { getGeminiApiKey } from '../chat.js';

const MODEL = process.env.GEMINI_NEWS_MODEL || 'gemini-3.6-flash';
const MAX_AGE_DAYS = 10;
const TOPICS = ['trade', 'investment', 'policy', 'technology', 'mobility', 'climate-energy', 'other'];

// Hostname suffixes we accept. Anything else is dropped, however plausible it looks.
const TRUSTED_SOURCES = {
  'europa.eu': 'European Union',
  'pib.gov.in': 'Press Information Bureau, India',
  'mea.gov.in': 'Ministry of External Affairs, India',
  'commerce.gov.in': 'Ministry of Commerce, India',
  'gov.in': 'Government of India',
  'nic.in': 'Government of India',
  'wto.org': 'WTO',
  'oecd.org': 'OECD',
  'reuters.com': 'Reuters',
  'ft.com': 'Financial Times',
  'bloomberg.com': 'Bloomberg',
  'politico.eu': 'Politico Europe',
  'euractiv.com': 'Euractiv',
  'dw.com': 'DW',
  'bbc.com': 'BBC',
  'bbc.co.uk': 'BBC',
  'thehindu.com': 'The Hindu',
  'thehindubusinessline.com': 'BusinessLine',
  'livemint.com': 'Mint',
  'economictimes.indiatimes.com': 'The Economic Times',
  'business-standard.com': 'Business Standard',
  'financialexpress.com': 'The Financial Express',
  'indianexpress.com': 'The Indian Express',
  'hindustantimes.com': 'Hindustan Times',
  'theprint.in': 'ThePrint',
};

export function trustedSourceFor(hostname) {
  const host = hostname.toLowerCase().replace(/^www\./, '');
  const match = Object.keys(TRUSTED_SOURCES)
    .filter((suffix) => host === suffix || host.endsWith(`.${suffix}`))
    .sort((a, b) => b.length - a.length)[0];
  return match ? TRUSTED_SOURCES[match] : null;
}

export function normaliseUrl(raw) {
  const u = new URL(raw);
  u.hash = '';
  for (const key of [...u.searchParams.keys()]) {
    if (/^(utm_|fbclid|gclid|mc_)/i.test(key)) u.searchParams.delete(key);
  }
  return u.toString();
}

export function parseItems(text) {
  if (!text) return [];
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  if (start === -1 || end <= start) return [];
  try {
    const parsed = JSON.parse(text.slice(start, end + 1));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const clip = (s, n) => (typeof s === 'string' ? s.trim().slice(0, n) : null);

function isRecent(dateStr, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr ?? '')) return false;
  const age = (now - new Date(`${dateStr}T00:00:00Z`)) / 86400000;
  return age >= -1 && age <= MAX_AGE_DAYS;
}

/** Opens each link; keeps only reachable pages on trusted hosts with a recent date. */
export async function verifyItems(items, { fetchImpl = fetch, now = new Date() } = {}) {
  const kept = [];
  const rejected = [];
  const seen = new Set();

  await Promise.all(
    items.map(async (item) => {
      const title = clip(item?.title, 300);
      if (!title || !item?.url) return rejected.push({ url: item?.url, reason: 'missing title or url' });
      if (!isRecent(item.publishedOn, now)) return rejected.push({ url: item.url, reason: 'no recent date' });

      let finalUrl;
      try {
        const res = await fetchImpl(item.url, {
          redirect: 'follow',
          signal: AbortSignal.timeout(8000),
          headers: { 'User-Agent': 'EU-India-Connect-NewsCheck/1.0 (+https://euindiaconnect.com)' },
        });
        if (!res.ok) return rejected.push({ url: item.url, reason: `HTTP ${res.status}` });
        finalUrl = normaliseUrl(res.url || item.url);
      } catch (error) {
        return rejected.push({ url: item.url, reason: `unreachable (${error.name})` });
      }

      const source = trustedSourceFor(new URL(finalUrl).hostname);
      if (!source) return rejected.push({ url: finalUrl, reason: 'source not on trusted list' });
      if (seen.has(finalUrl)) return;
      seen.add(finalUrl);

      kept.push({
        title,
        url: finalUrl,
        source: clip(item.source, 120) || source,
        sourceDomain: new URL(finalUrl).hostname.replace(/^www\./, ''),
        publishedOn: item.publishedOn,
        summary: clip(item.summary, 600),
        topic: TOPICS.includes(item.topic) ? item.topic : 'other',
        origin: 'news-job',
      });
    })
  );

  return { kept, rejected };
}

function buildPrompt(today) {
  return `Today is ${today}. Use Google Search to find news published in the last ${MAX_AGE_DAYS - 3} days about relations between the European Union (or EU member states) and India: trade and the EU–India free trade agreement, investment, policy and diplomacy, technology and the Trade and Technology Council, mobility and talent, climate and energy.

Search the official sources first, for example: site:ec.europa.eu India, site:eeas.europa.eu India, site:pib.gov.in European Union, site:mea.gov.in European Union, site:commerce.gov.in EU. Then search reputable outlets (Reuters, Financial Times, The Hindu, Mint, The Economic Times, Business Standard, Euractiv, Politico Europe).

Return ONLY a JSON array, no other text. Up to 12 items, each:
{"title": "headline as published", "url": "direct link to the article on the publisher's site", "source": "publisher name", "publishedOn": "YYYY-MM-DD", "summary": "one or two factual sentences from the article, no opinion", "topic": one of ${JSON.stringify(TOPICS)}}

Only include articles you actually found in search results. Never invent or guess a URL or a date. If you find nothing, return [].`;
}

async function strapiFetch(path, init = {}) {
  const base = process.env.STRAPI_URL.replace(/\/+$/, '');
  const token = process.env.STRAPI_WRITE_TOKEN || process.env.STRAPI_TOKEN;
  return fetch(`${base}/api/${path}`, {
    ...init,
    signal: AbortSignal.timeout(20000),
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(init.headers ?? {}) },
  });
}

async function existingUrls(urls) {
  if (!urls.length) return new Set();
  const qs = urls.map((u, i) => `filters[url][$in][${i}]=${encodeURIComponent(u)}`).join('&');
  const res = await strapiFetch(`news-items?${qs}&status=draft&fields[0]=url&pagination[pageSize]=100`);
  if (!res.ok) throw new Error(`Strapi lookup failed (${res.status})`);
  const json = await res.json();
  return new Set((json.data ?? []).map((n) => n.url));
}

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  const apiKey = getGeminiApiKey();
  if (!apiKey || !process.env.STRAPI_URL) {
    return res.status(500).json({ error: 'Server configuration error' });
  }

  // Wake a sleeping Strapi instance while Gemini searches.
  const wake = fetch(`${process.env.STRAPI_URL.replace(/\/+$/, '')}/_health`, { signal: AbortSignal.timeout(50000) }).catch(() => null);

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: buildPrompt(new Date().toISOString().slice(0, 10)),
      config: { tools: [{ googleSearch: {} }], temperature: 0.2 },
    });

    const candidates = parseItems(response.text);
    const { kept, rejected } = await verifyItems(candidates);
    await wake;

    const already = await existingUrls(kept.map((k) => k.url));
    const fresh = kept.filter((k) => !already.has(k.url));
    const publish = process.env.NEWS_AUTOPUBLISH !== 'false';

    const created = [];
    for (const item of fresh) {
      const r = await strapiFetch(`news-items${publish ? '?status=published' : ''}`, {
        method: 'POST',
        body: JSON.stringify({ data: item }),
      });
      if (r.ok) created.push(item.url);
      else rejected.push({ url: item.url, reason: `Strapi save failed (${r.status})` });
    }

    console.log(`News job: ${candidates.length} found, ${kept.length} verified, ${created.length} saved.`);
    return res.status(200).json({
      found: candidates.length,
      verified: kept.length,
      saved: created.length,
      published: publish,
      rejected,
    });
  } catch (error) {
    console.error('News job failed:', error.message);
    return res.status(502).json({ error: 'News job failed' });
  }
}
