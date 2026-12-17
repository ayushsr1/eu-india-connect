// News job (Vercel cron, with retries and an on-read fallback when a run is missed).
// Official RSS feeds provide recent EU–India news; every link is checked against
// a list of trusted sources before the survivors are saved to the site's database.
import { existingUrls, saveNews, getJobState, markJobSuccess } from '../_lib/news.js';

const BOT_BLOCKED = new Set([401, 403, 429]);
const DEFAULT_WINDOW_DAYS = 7;
const MAX_WINDOW_DAYS = 30;
const MAX_FEED_BYTES = 1_000_000;
// A run is considered missed when nothing has succeeded for this long.
export const STALE_AFTER_HOURS = 20;
const TOPICS = ['trade', 'investment', 'policy', 'technology', 'mobility', 'climate-energy', 'other'];
const NEWS_FEEDS = [
  {
    name: 'European Commission',
    url: 'https://ec.europa.eu/commission/presscorner/api/rss?language=en&pagesize=100&pagenumber=0',
  },
  // PIB's CDN often refuses non-browser clients; the publisher feeds below keep Indian coverage when it does.
  {
    name: 'Press Information Bureau, India',
    url: 'https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3',
  },
  { name: 'The Hindu', url: 'https://www.thehindu.com/news/international/feeder/default.rss' },
  { name: 'The Hindu', url: 'https://www.thehindu.com/business/Economy/feeder/default.rss' },
  { name: 'BusinessLine', url: 'https://www.thehindubusinessline.com/economy/feeder/default.rss' },
  { name: 'Mint', url: 'https://www.livemint.com/rss/economy' },
];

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

function decodeXml(value) {
  const named = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    mdash: '—',
    nbsp: ' ',
    ndash: '–',
    quot: '"',
    rsquo: '’',
    lsquo: '‘',
    rdquo: '”',
    ldquo: '“',
  };
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(?:x([0-9a-f]+)|([0-9]+));/gi, (match, hex, decimal) => {
      const codePoint = Number.parseInt(hex || decimal, hex ? 16 : 10);
      return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : match;
    })
    .replace(/&([a-z]+);/gi, (match, name) => named[name.toLowerCase()] ?? match);
}

function xmlText(block, tag) {
  const expression = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}\\s*>`, 'i');
  const match = block.match(expression);
  return match ? decodeXml(match[1]).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

function feedDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10);
}

export function parseFeed(xml, source) {
  if (typeof xml !== 'string' || !/<rss\b/i.test(xml)) throw new Error('Unsupported or invalid RSS feed');
  const blocks = [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item\s*>/gi)];
  return blocks.map(([, block]) => {
    const url = xmlText(block, 'link');
    const description = xmlText(block, 'description');
    return {
      title: xmlText(block, 'title'),
      url,
      source,
      publishedOn: feedDate(xmlText(block, 'pubDate')),
      summary: description || null,
    };
  });
}

export function isRelevant(item) {
  const text = `${item.title} ${item.summary ?? ''}`.toLowerCase();
  const mentionsIndia = /\b(india|indian)\b/.test(text);
  const mentionsEurope = /\b(european union|european commission|european parliament|european|eu)\b/.test(text);
  return mentionsIndia && mentionsEurope;
}

function topicFor(item) {
  const text = `${item.title} ${item.summary ?? ''}`.toLowerCase();
  if (/\b(trade|tariff|export|import|customs|free trade|fta)\b/.test(text)) return 'trade';
  if (/\b(investment|investor|investors|capital)\b/.test(text)) return 'investment';
  if (/\b(technology|digital|artificial intelligence|semiconductor|telecom)\b/.test(text)) return 'technology';
  if (/\b(mobility|talent|visa|visas|student|students|migration)\b/.test(text)) return 'mobility';
  if (/\b(climate|energy|renewable|hydrogen|green transition)\b/.test(text)) return 'climate-energy';
  if (/\b(policy|diplomacy|summit|agreement|minister|commission|council)\b/.test(text)) return 'policy';
  return 'other';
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

async function fetchFeed(feed, fetchImpl = fetch) {
  const response = await fetchImpl(feed.url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(15000),
    headers: {
      Accept: 'application/rss+xml, application/xml, text/xml;q=0.9',
      'User-Agent': 'EU-India-Connect-NewsCheck/1.0 (+https://euindiaconnect.com)',
    },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const length = Number(response.headers.get('content-length'));
  if (Number.isFinite(length) && length > MAX_FEED_BYTES) throw new Error('Feed exceeds size limit');
  const xml = await response.text();
  if (new TextEncoder().encode(xml).byteLength > MAX_FEED_BYTES) throw new Error('Feed exceeds size limit');
  return parseFeed(xml, feed.name);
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
  if (!process.env.DATABASE_URL) throw new Error('Server configuration error');

  const days = await windowDays();
  const feeds = await Promise.allSettled(NEWS_FEEDS.map((feed) => fetchFeed(feed)));
  const feedErrors = [];
  const candidates = [];
  for (const [index, result] of feeds.entries()) {
    if (result.status === 'fulfilled') {
      candidates.push(...result.value.filter(isRelevant).map((item) => ({
        ...item,
        topic: topicFor(item),
      })));
    } else {
      const failure = { source: NEWS_FEEDS[index].name, reason: result.reason.message };
      feedErrors.push(failure);
      console.warn(`News feed failed (${failure.source}): ${failure.reason}`);
    }
  }
  if (feedErrors.length === NEWS_FEEDS.length) {
    throw new Error(`All news feeds failed: ${feedErrors.map(({ source, reason }) => `${source}: ${reason}`).join('; ')}`);
  }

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
  console.log(`News job (${days}d window): ${candidates.length} relevant feed items, ${kept.length} verified, ${created.length} saved.`);
  return {
    windowDays: days,
    found: candidates.length,
    verified: kept.length,
    saved: created.length,
    feedErrors,
    rejected,
  };
}

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (!process.env.DATABASE_URL) {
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
