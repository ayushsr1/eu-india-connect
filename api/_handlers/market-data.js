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

    // Real Finnhub exchange codes — 'EU' is NOT one of them
    const EXCHANGE_BY_COUNTRY = {
      US: ['US'],
      GB: ['UK'],
      IN: ['IN'],
      FR: ['PA'],       // Euronext Paris
      DE: ['DE'],       // Xetra
      GR: ['AT'],       // Athens is thin on Finnhub; Vienna is the closest fallback
      CH: ['SW'],       // SIX Swiss
    };

    // Curated fallback: biggest companies per country, used when the
    // symbol listing is unavailable on your plan or returns nothing.
    const FALLBACK_SYMBOLS = {
      US: ['US0378331005', 'US5949181045', 'US67066G1040', 'US0231351067',
           'US02079K3050', 'US30303M1027', 'US88160R1014', 'US46625H1005'],
      GB: ['GB00BP6MXD84', 'GB0005405286', 'GB0009895292', 'GB0007980591',
           'GB00BH4HKS39', 'GB0002502036'],
      IN: ['INE002A01018', 'INE467B01029', 'INE040A01034', 'INE009A01021',
           'INE090A01021', 'INE030A01027'],
      FR: ['FR0000121014', 'FR0000120271', 'FR0000120578', 'FR0000120321',
           'FR0000120073', 'NL0000235190'],   // last one is Airbus (NL-domiciled, Paris-listed)
      DE: ['DE0007164600', 'DE0007236101', 'DE0008404005', 'DE0007664039',
           'DE000BASF111', 'DE0007100000'],
      GR: ['GRS003003035', 'GRS419003009'],     // NBG, OPAP — add more if you know them
      CH: ['CH0038863350', 'CH0012032048', 'CH0012005267', 'CH0244767585',
           'CH0012221716'],
      EU: ['NL0010273215', 'CH0038863350', 'DE0007164600', 'FR0000121014',
           'CH0012005267', 'DE0007236101', 'FR0000120321', 'FR0000120271'],        
    };

    // Resolve one ISIN -> symbol via /search, then enrich via profile2
    const resolveIsin = async (isin) => {
      try {
        const data = await fh(`/search?q=${encodeURIComponent(isin)}`);
        const results = Array.isArray(data?.result) ? data.result : [];
        const hit = results.find((r) => r.type === 'Common Stock') || results[0];
        if (!hit?.symbol) return null;
        return await tryEnrich(hit.symbol);
      } catch {
        return null;
      }
    };

    const exchanges = EXCHANGE_BY_COUNTRY[country] || [];
    const cacheKey = `top-companies:${country}:${limit}`;

    const l1 = getMem(cacheKey);
    if (l1) return res.status(200).json({ ...l1, cached: 'memory' });

    const l2 = await getDbCache(cacheKey);
    if (l2) {
      setMem(cacheKey, l2);
      return res.status(200).json({ ...l2, cached: 'neon' });
    }

    const tryEnrich = async (symbol) => {
      try {
        const profile = await fh(`/stock/profile2?symbol=${encodeURIComponent(symbol)}`);
        if (!profile?.name) return null;
        return {
          symbol: profile.ticker || symbol,
          name: profile.name,
          isin: profile.isin || '',
          logo: profile.logo || '',
          marketCapitalization: profile.marketCapitalization ?? null,
        };
      } catch {
        return null;
      }
    };

    let enriched = [];

    // Path A: list symbols from the exchange (works if your plan allows it)
    for (const exchange of exchanges) {
      try {
        const symbols = await fh(`/stock/symbol?exchange=${exchange}`);
        const candidates = (Array.isArray(symbols) ? symbols : [])
          .filter((item) => item.symbol && (!item.type || item.type === 'Common Stock'))
          .slice(0, 40);

        const profiles = await Promise.all(
          candidates.map(async (candidate) => ({
            candidate,
            profile: await tryEnrich(candidate.symbol),
          }))
        );

        enriched = profiles
          .filter(({ profile }) => profile)
          .map(({ profile }) => profile)
          .sort((a, b) => (b.marketCapitalization || 0) - (a.marketCapitalization || 0))
          .slice(0, limit);

        if (enriched.length > 0) break; // found real listings — stop here
      } catch {
        // exchange listing failed — try next exchange, else fall back
      }
    }

    // Path B: curated fallback when listings are unavailable/empty
    if (enriched.length === 0) {
      const isins = FALLBACK_ISINS[country] || FALLBACK_ISINS.EU;
      const results = await Promise.all(isins.map(resolveIsin));
      enriched = results
        .filter(Boolean)
        .sort((a, b) => (b.marketCapitalization || 0) - (a.marketCapitalization || 0))
        .slice(0, limit);
    }

    if (enriched.length === 0) {
      return res.status(502).json({ error: 'No companies found for this market' });
    }

    const payload = { country, companies: enriched };
    setMem(cacheKey, payload, 3600);
    await setDbCache(cacheKey, payload, 3600);

    return res.status(200).json({ ...payload, cached: false });
  }

  if (mode === 'search') {
    const q = String(query.q || '').trim();
    if (!q) return res.status(400).json({ error: 'Missing query' });

    const exchangeParam = String(query.exchange || '').trim().toUpperCase().replace(/[^A-Z]/g, '');
    try {
      const data = await fh(
        `/search?q=${encodeURIComponent(q)}${exchangeParam ? `&exchange=${exchangeParam}` : ''}`
      );
      return res.status(200).json({
        count: data?.count ?? 0,
        result: Array.isArray(data?.result) ? data.result : [],
      });
    } catch (err) {
      return res.status(502).json({ error: 'Symbol search failed', message: err.message });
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