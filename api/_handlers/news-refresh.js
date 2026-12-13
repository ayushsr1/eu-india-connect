// News job (Vercel cron, with retries and an on-read fallback when a run is missed). Gemini searches Google for recent EU–India news,
// every link is opened and checked against a list of trusted sources, and the
// survivors are saved to the site's own database and link back to the original.
import { GoogleGenAI } from '@google/genai';
import { getGeminiApiKey } from '../chat.js';
import { existingUrls, saveNews, getJobState, markJobSuccess } from '../_lib/news.js';

const MODEL = process.env.GEMINI_NEWS_MODEL || 'gemini-3.6-flash';
const BOT_BLOCKED = new Set([401, 403, 429]);
const DEFAULT_WINDOW_DAYS = 7;
const MAX_WINDOW_DAYS = 30;
// A run is considered missed when nothing has succeeded for this long.
export const STALE_AFTER_HOURS = 20;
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

function isRecent(dateStr, maxAgeDays, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr ?? '')) return false;
  const age = (now - new Date(`${dateStr}T00:00:00Z`)) / 86400000;
  return age >= -1 && age <= maxAgeDays;
}

/** Opens each link; keeps only reachable pages on trusted hosts with a recent date. */
export async function verifyItems(items, { fetchImpl = fetch, now = new Date(), maxAgeDays = DEFAULT_WINDOW_DAYS + 3 } = {}) {
  const kept = [];
  const rejected = [];
  const seen = new Set();

  await Promise.all(
    items.map(async (item) => {
      const title = clip(item?.title, 300);
      if (!title || !item?.url) return rejected.push({ url: item?.url, reason: 'missing title or url' });
      if (!isRecent(item.publishedOn, maxAgeDays, now)) return rejected.push({ url: item.url, reason: 'no recent date' });

      let finalUrl;
      try {
        const res = await fetchImpl(item.url, {
          redirect: 'follow',
          signal: AbortSignal.timeout(8000),
          headers: { 'User-Agent': 'EU-India-Connect-NewsCheck/1.0 (+https://euindiaconnect.com)' },
        });
        // Big publishers answer scripts with 401/403/429 even for live articles, so those count as reachable.
        if (!res.ok && !BOT_BLOCKED.has(res.status)) return rejected.push({ url: item.url, reason: `HTTP ${res.status}` });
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

function buildPrompt(today, days) {
  return `Today is ${today}. Use Google Search to find news published in the last ${days} days about relations between the European Union (or EU member states) and India: trade and the EU–India free trade agreement, investment, policy and diplomacy, technology and the Trade and Technology Council, mobility and talent, climate and energy.

Search the official sources first, for example: site:ec.europa.eu India, site:eeas.europa.eu India, site:pib.gov.in European Union, site:mea.gov.in European Union, site:commerce.gov.in EU. Then search reputable outlets (Reuters, Financial Times, The Hindu, Mint, The Economic Times, Business Standard, Euractiv, Politico Europe).

Return ONLY a JSON array, no other text. Up to ${days > 10 ? 20 : 12} items, each:
{"title": "headline as published", "url": "direct link to the article on the publisher's site", "source": "publisher name", "publishedOn": "YYYY-MM-DD", "summary": "one or two factual sentences from the article, no opinion", "topic": one of ${JSON.stringify(TOPICS)}}

Only include articles you actually found in search results. Never invent or guess a URL or a date. If you find nothing, return [].`;
}

/** After an outage, look back far enough to fill the gap (7 to 30 days). */
async function windowDays() {
  const { lastSuccess } = await getJobState();
  if (!lastSuccess) return MAX_WINDOW_DAYS;
  const gap = Math.ceil((Date.now() - lastSuccess.getTime()) / 86400000) + 2;
  return Math.min(Math.max(gap, DEFAULT_WINDOW_DAYS), MAX_WINDOW_DAYS);
}

export async function isNewsStale() {
  const { lastSuccess } = await getJobState();
  return !lastSuccess || Date.now() - lastSuccess.getTime() > STALE_AFTER_HOURS * 3600000;
}

export async function runNewsJob() {
  const apiKey = getGeminiApiKey();
  if (!apiKey || !process.env.DATABASE_URL) throw new Error('Server configuration error');

  const days = await windowDays();
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: MODEL,
    contents: buildPrompt(new Date().toISOString().slice(0, 10), days),
    config: { tools: [{ googleSearch: {} }], temperature: 0.2 },
  });

  const candidates = parseItems(response.text);
  const { kept, rejected } = await verifyItems(candidates, { maxAgeDays: days + 3 });

  const already = await existingUrls(kept.map((k) => k.url));
  const fresh = kept.filter((k) => !already.has(k.url));

  const created = [];
  for (const item of fresh) {
    try {
      await saveNews(item);
      created.push(item.url);
    } catch (error) {
      rejected.push({ url: item.url, reason: `save failed (${error.message})` });
    }
  }

  await markJobSuccess();
  console.log(`News job (${days}d window): ${candidates.length} found, ${kept.length} verified, ${created.length} saved.`);
  return { windowDays: days, found: candidates.length, verified: kept.length, saved: created.length, rejected };
}

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (!getGeminiApiKey() || !process.env.DATABASE_URL) {
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    // Retry runs (ifStale=1) do nothing when the morning run already succeeded.
    if (req.query?.ifStale === '1' && !(await isNewsStale())) {
      return res.status(200).json({ skipped: 'already fresh' });
    }
    return res.status(200).json(await runNewsJob());
  } catch (error) {
    console.error('News job failed:', error.message);
    return res.status(502).json({ error: 'News job failed' });
  }
}
