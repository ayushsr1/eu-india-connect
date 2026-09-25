import { fh, todayISO, daysAgoISO, daysAheadISO } from '../_lib/finnhub.js';
import { getMem, setMem, getDbCache, setDbCache, cleanupExpired } from '../_lib/cache.js';

// Helper: never let one failing Finnhub endpoint kill the whole payload
async function safe(promise) {
  try {
    const value = await promise;
    return { ok: true, value };
  } catch (err) {
    console.warn('Finnhub endpoint failed:', err.message);
    return { ok: false, value: null };
  }
}

export default async function marketDataHandler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.FINNHUB_API_KEY) {
    return res.status(500).json({ error: 'FINNHUB_API_KEY is not configured' });
  }

  cleanupExpired().catch(() => {});

  const requestUrl = new URL(req.url || '/', 'http://localhost:1337');
  const query = req.query || Object.fromEntries(requestUrl.searchParams.entries());
  const mode = String(query.mode || '').toLowerCase();

  // ── Mode: top-companies ──────────────────────────────────
  if (mode === 'top-companies') {
    const country = String(query.country || 'EU').trim().toUpperCase().replace(/[^A-Z]/g, '');
    const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 6);
    const exchange = {
      EU: 'EU', US: 'US', GB: 'UK', IN: 'IN',
      FR: 'EU', DE: 'EU', GR: 'EU', CH: 'EU',
    }[country];

    if (!exchange) return res.status(400).json({ error: 'Unsupported country' });

    const cacheKey = `top-companies:${country}:${limit}`;

    // L1 in-memory cache
    const l1 = getMem(cacheKey);
    if (l1) return res.status(200).json({ ...l1, cached: 'memory' });

    // L2 DB cache
    const l2 = await getDbCache(cacheKey);
    if (l2) {
      setMem(cacheKey, l2);
      return res.status(200).json({ ...l2, cached: 'neon' });
    }

    try {
      const symbols = await fh(`/stock/symbol?exchange=${exchange}`);
      const candidates = (Array.isArray(symbols) ? symbols : [])
        .filter((item) => item.symbol && (!item.type || item.type === 'Common Stock'))
        .slice(0, 40);

      const profiles = await Promise.all(
        candidates.map(async (candidate) => ({
          candidate,
          profile: await fh(`/stock/profile2?symbol=${encodeURIComponent(candidate.symbol)}`),
        }))
      );

      const countryMatches = profiles.filter(({ profile }) => {
        const profileCountry = String(profile?.country || '').toUpperCase();
        return profileCountry === country || (country === 'GB' && profileCountry === 'UK');
      });

      const enriched = await Promise.all(
        countryMatches.slice(0, 20).map(async ({ candidate, profile }) => {
          const { value: metrics } = await safe(
            fh(`/stock/metric?symbol=${encodeURIComponent(candidate.symbol)}&metric=all`)
          );
          return {
            symbol: profile?.ticker || candidate.symbol,
            name: profile?.name || candidate.description || candidate.symbol,
            isin: profile?.isin || candidate.isin || '',
            logo: profile?.logo || '',
            marketCapitalization: profile?.marketCapitalization ?? metrics?.metric?.marketCapitalization ?? null,
          };
        })
      );

      enriched.sort((left, right) => (right.marketCapitalization || 0) - (left.marketCapitalization || 0));
      const payload = { country, companies: enriched.slice(0, limit) };

      // Cache for 1 hour — this route fires ~60 upstream calls, don't redo it per page load
      setMem(cacheKey, payload, 3600);
      await setDbCache(cacheKey, payload, 3600);

      return res.status(200).json({ ...payload, cached: false });
    } catch (error) {
      console.error('Top companies lookup failed:', error);
      return res.status(502).json({ error: 'Failed to discover companies', message: error.message });
    }
  }

  // ── Mode: full market analytics ──────────────────────────
  let rawSymbol = 'ASML';
  let rawCountryCode = 'EU';
  let rawAMCountry = 'EU';

  if (req.query && req.query.symbol) {
    rawSymbol = req.query.symbol;
    rawCountryCode = req.query.country || 'EU';
    rawAMCountry = req.query.amcountry || 'EU';
  } else if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost:1337');
      rawSymbol = parsed.searchParams.get('symbol') || 'ASML';
      rawCountryCode = parsed.searchParams.get('country') || 'EU';
      rawAMCountry = parsed.searchParams.get('amcountry') || 'EU';
    } catch {
      rawSymbol = 'ASML';
      rawCountryCode = 'EU';
      rawAMCountry = 'EU';
    }
  }

  const ticker = String(rawSymbol).trim().toUpperCase().replace(/[^A-Z0-9.-]/g, '');
  const countryCode = String(rawCountryCode).trim().toUpperCase().replace(/[^A-Z]/g, '');
  const amCountry = String(rawAMCountry).trim().toUpperCase().replace(/[^A-Z]/g, '');

  if (!ticker || ticker.length > 12) {
    return res.status(400).json({ error: 'Invalid symbol' });
  }

  if (!countryCode || countryCode.length !== 2) {
    return res.status(400).json({ error: 'Invalid country code' });
  }

  if (!amCountry || amCountry.length !== 2) {
    return res.status(400).json({ error: 'Invalid AM country code' });
  }

  const key = `market:${ticker}:${amCountry}`;

  const l1 = getMem(key);
  if (l1) return res.status(200).json({ ...l1, cached: 'memory' });

  const l2 = await getDbCache(key);
  if (l2) {
    setMem(key, l2);
    return res.status(200).json({ ...l2, cached: 'neon' });
  }

  try {
    const from = daysAgoISO(7);
    const to = todayISO();

    // Block 1 — allSettled so one dead endpoint can't nuke the whole response
    const [profileR, quoteR, metricsR, earningsR, newsR, statusR, recR, peersR, insiderR, filingsR] =
      await Promise.all([
        safe(fh(`/stock/profile2?symbol=${ticker}`)),
        safe(fh(`/quote?symbol=${ticker}`)),
        safe(fh(`/stock/metric?symbol=${ticker}&metric=all`)),
        safe(fh(`/stock/earnings?symbol=${ticker}`)),
        safe(fh(`/company-news?symbol=${ticker}&from=${from}&to=${to}`)),
        safe(fh(`/stock/market-status?exchange=${countryCode}`)),
        safe(fh(`/stock/recommendation?symbol=${ticker}`)),
        safe(fh(`/stock/peers?symbol=${ticker}`)),
        safe(fh(`/stock/insider-transactions?symbol=${ticker}`)),
        safe(fh(`/stock/filings?symbol=${ticker}`)),
      ]);

    // Block 2 — FIXED: Finnhub's holiday endpoint is /stock/market-holiday, not /calendar/holiday
    const [ipoR, earningsCalR, holidayR, amStatusR, amHolidayR] = await Promise.all([
      safe(fh(`/calendar/ipo?from=${to}&to=${daysAheadISO(30)}`)),
      safe(fh(`/calendar/earnings?from=${to}&to=${daysAheadISO(14)}`)),
      safe(fh(`/stock/market-holiday?exchange=${countryCode}`)),
      safe(fh(`/stock/market-status?exchange=${amCountry}`)),
      safe(fh(`/stock/market-holiday?exchange=${amCountry}`)),
    ]);

    const profile = profileR.value;
    const quote = quoteR.value;
    const metrics = metricsR.value;
    const status = statusR.value;
    const holidayData = holidayR.value;

    const payload = {
      success: true,
      timestamp: Date.now(),
      ticker,
      symbol: ticker,
      cached: false,
      marketContext: {
        isMarketOpen: status?.isOpen ?? false,
        currentSession: status?.session ?? 'Closed',
        timezone: status?.timezone ?? 'UTC',
        // /stock/market-holiday returns a plain array — not { holiday: [...] }
        upcomingHolidays: Array.isArray(holidayData) ? holidayData.slice(0, 3) : [],
      },
      additionalMarket: {
      countryCode: amCountry,
      isMarketOpen: amStatusR.value?.isOpen ?? false,
      currentSession: amStatusR.value?.session ?? 'Closed',
      timezone: amStatusR.value?.timezone ?? 'UTC',
      upcomingHolidays: Array.isArray(amHolidayR.value) ? amHolidayR.value.slice(0, 3) : [],
      },
      identity: {
        companyName: profile?.name || ticker,
        exchange: profile?.exchange || '',
        logo: profile?.logo || '',
        industry: profile?.finnhubIndustry || '',
        country: profile?.country || '',
        marketCap: metrics?.metric?.marketCapitalization ?? null,
        similarPeers: Array.isArray(peersR.value) ? peersR.value.slice(0, 8) : [],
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
        fiftyTwoWeekHigh: metrics?.metric?.['52WeekHigh'] ?? null,
        fiftyTwoWeekLow: metrics?.metric?.['52WeekLow'] ?? null,
        beta: metrics?.metric?.beta ?? null,
        recommendationConsensus: Array.isArray(recR.value) ? recR.value.slice(0, 1) : [],
      },
      calendars: {
        quarterlySurprises: Array.isArray(earningsR.value) ? earningsR.value.slice(0, 4) : [],
        upcomingGlobalIpos: ipoR.value?.ipoCalendar?.slice(0, 5) ?? [],
        earningsAnnouncements: earningsCalR.value?.earningsCalendar?.slice(0, 5) ?? [],
      },
      governanceAudit: {
        insiderActivity: insiderR.value?.data?.slice(0, 5) ?? [],
        recentSecFilings: Array.isArray(filingsR.value) ? filingsR.value.slice(0, 5) : [],
        newsCoverage: Array.isArray(newsR.value) ? newsR.value.slice(0, 6) : [],
      },
    };

    if (quote?.c || profile?.name) {
      setMem(key, payload);
      await setDbCache(key, payload);
    }

    return res.status(200).json(payload);
  } catch (err) {
    console.error('Market data handler error:', err);
    return res.status(500).json({
      error: 'Failed to aggregate market data',
      message: err.message,
    });
  }
}