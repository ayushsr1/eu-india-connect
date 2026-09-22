// pages/api/market-data.js

const FINNHUB_BASE = "https://finnhub.io/api/v1";
const TOKEN = process.env.FINNHUB_API_KEY;

const CACHE_TTL_MS = 60 * 1000;

import { neon } from '@neondatabase/serverless';

async function getDbClient() {
  if (!process.env.DATABASE_URL) return null;
  return neon(process.env.DATABASE_URL);
}

// ============ Cleanup logic ============
async function cleanupExpiredCache() {
  const sql = await getDbClient();
  if (!sql) return;

  try {
    const result = await sql`
      DELETE FROM api_cache
      WHERE created_at < NOW() - INTERVAL '1 hour'
    `;
    // Optional: log if you want to see it working
    // console.log(`Cleaned up ${result.count ?? 0} expired cache rows`);
  } catch (e) {
    console.warn('Cache cleanup failed:', e.message);
  }
}
// =======================================

async function getCachedFromDb(key) {
  const sql = await getDbClient();
  if (!sql) return null;

  try {
    const result = await sql`
      SELECT data, created_at
      FROM api_cache
      WHERE key = ${key}
      AND created_at > NOW() - INTERVAL '60 seconds'
    `;
    return result[0]?.data ?? null;
  } catch (e) {
    console.warn('Neon cache read failed:', e.message);
    return null;
  }
}

async function setCacheToDb(key, data) {
  const sql = await getDbClient();
  if (!sql) return;

  try {
    await sql`
      INSERT INTO api_cache (key, data, created_at)
      VALUES (${key}, ${JSON.stringify(data)}, NOW())
      ON CONFLICT (key) DO UPDATE
      SET data = EXCLUDED.data, created_at = NOW()
    `;
  } catch (e) {
    console.warn('Neon cache write failed:', e.message);
  }
}

const memCache = new Map();

function getMemCached(key) {
  const entry = memCache.get(key);
  if (!entry || Date.now() - entry.ts > CACHE_TTL_MS) {
    memCache.delete(key);
    return null;
  }
  return entry.data;
}

function setMemCache(key, data) {
  memCache.set(key, { ts: Date.now(), data });
}

async function fetchFinnhub(path, timeoutMs = 8000) {
  if (!TOKEN) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `${FINNHUB_BASE}${path}${path.includes("?") ? "&" : "?"}token=${TOKEN}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    if (res.status === 429) {
      console.warn("Finnhub rate limit hit:", path);
      return null;
    }
    if (!res.ok) {
      console.warn(`Finnhub ${res.status} on ${path}`);
      return null;
    }

    return await res.json();
  } catch (err) {
    console.warn("Fetch failed:", path, err.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function daysAgoISO(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function daysAheadISO(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!TOKEN) return res.status(500).json({ error: "FINNHUB_API_KEY is not configured" });

  // Fire-and-forget cleanup (don't await, don't block the response)
  cleanupExpiredCache();

  let querySymbol = "AAPL";
  if (req.query?.symbol) {
    querySymbol = req.query.symbol;
  } else if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      querySymbol = parsed.searchParams.get('symbol') || "AAPL";
    } catch { /* keep default */ }
  }

  const ticker = String(querySymbol).trim().toUpperCase().replace(/[^A-Z0-9.\-]/g, "");
  if (!ticker || ticker.length > 12) {
    return res.status(400).json({ error: "Invalid symbol" });
  }

  const cacheKey = `market:${ticker}`;

  const memCached = getMemCached(cacheKey);
  if (memCached) {
    return res.status(200).json({ ...memCached, cached: "memory" });
  }

  const dbCached = await getCachedFromDb(cacheKey);
  if (dbCached) {
    setMemCache(cacheKey, dbCached);
    return res.status(200).json({ ...dbCached, cached: "neon" });
  }

  try {
    const from = daysAgoISO(7);
    const to = todayISO();

    const [profile, quote, metrics, earnings, news, status, recommendations, peers, insider, filings] =
      await Promise.all([
        fetchFinnhub(`/stock/profile2?symbol=${ticker}`),
        fetchFinnhub(`/quote?symbol=${ticker}`),
        fetchFinnhub(`/stock/metric?symbol=${ticker}&metric=all`),
        fetchFinnhub(`/stock/earnings?symbol=${ticker}`),
        fetchFinnhub(`/company-news?symbol=${ticker}&from=${from}&to=${to}`),
        fetchFinnhub(`/stock/market-status?exchange=US`),
        fetchFinnhub(`/stock/recommendation?symbol=${ticker}`),
        fetchFinnhub(`/stock/peers?symbol=${ticker}`),
        fetchFinnhub(`/stock/insider-transactions?symbol=${ticker}`),
        fetchFinnhub(`/stock/filings?symbol=${ticker}`),
      ]);

    const [ipo, earningsCal, holiday] = await Promise.all([
      fetchFinnhub(`/calendar/ipo?from=${to}&to=${daysAheadISO(30)}`),
      fetchFinnhub(`/calendar/earnings?from=${to}&to=${daysAheadISO(14)}`),
      fetchFinnhub(`/stock/market-holiday?exchange=US`),
    ]);

    const payload = {
      success: true,
      timestamp: Date.now(),
      ticker,
      cached: false,
      marketContext: {
        isMarketOpen: status?.isOpen ?? false,
        currentSession: status?.session ?? "Closed",
        timezone: status?.timezone ?? "America/New_York",
        upcomingHolidays: Array.isArray(holiday) ? holiday.slice(0, 3) : [],
      },
      identity: {
        companyName: profile?.name || ticker,
        exchange: profile?.exchange || "",
        logo: profile?.logo || "",
        industry: profile?.finnhubIndustry || "",
        country: profile?.country || "",
        marketCap: metrics?.metric?.marketCapitalization ?? null,
        similarPeers: Array.isArray(peers) ? peers.slice(0, 8) : [],
      },
      priceAction: {
        current: quote?.c ?? null,
        change: quote?.d ?? null,
        percentChange: quote?.dp ?? null,
        high: quote?.h ?? null,
        low: quote?.l ?? null,
        open: quote?.o ?? null,
        previousClose: quote?.pc ?? null,
        timestamp: quote?.t ?? null,
      },
      fundamentals: {
        peRatio: metrics?.metric?.peTTM ?? null,
        eps: metrics?.metric?.epsTTM ?? null,
        fiftyTwoWeekHigh: metrics?.metric?.["52WeekHigh"] ?? null,
        fiftyTwoWeekLow: metrics?.metric?.["52WeekLow"] ?? null,
        beta: metrics?.metric?.beta ?? null,
        recommendationConsensus: Array.isArray(recommendations) ? recommendations.slice(0, 1) : [],
      },
      calendars: {
        quarterlySurprises: Array.isArray(earnings) ? earnings.slice(0, 4) : [],
        upcomingGlobalIpos: ipo?.ipoCalendar?.slice(0, 5) ?? [],
        earningsAnnouncements: earningsCal?.earningsCalendar?.slice(0, 5) ?? [],
      },
      governanceAudit: {
        insiderActivity: insider?.data?.slice(0, 5) ?? [],
        recentSecFilings: Array.isArray(filings) ? filings.slice(0, 5) : [],
        newsCoverage: Array.isArray(news) ? news.slice(0, 6) : [],
      },
    };

    if (quote?.c || profile?.name) {
      setMemCache(cacheKey, payload);
      await setCacheToDb(cacheKey, payload);
    }

    return res.status(200).json(payload);
  } catch (err) {
    console.error("Market data aggregator error:", err);
    return res.status(500).json({ error: "Failed to aggregate market data", message: err.message });
  }
}