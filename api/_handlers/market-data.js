import { fh, todayISO, daysAgoISO, daysAheadISO } from '../_lib/finnhub.js';
import { getMem, setMem, getDbCache, setDbCache, cleanupExpired } from '../_lib/cache.js';

// Helper: one failing Finnhub endpoint must never kill the whole payload
async function safe(promise) {
  try {
    const value = await promise;
    return { ok: true, value };
  } catch (err) {
    console.warn('Finnhub endpoint failed:', err.message);
    return { ok: false, value: null };
  }
}

// Helper: cache reads must never crash the request
async function readCache(key) {
  try {
    const l1 = getMem(key);
    if (l1) return { ...l1, cached: 'memory' };
    const l2 = await getDbCache(key);
    if (l2) {
      setMem(key, l2);
      return { ...l2, cached: 'neon' };
    }
  } catch (err) {
    console.warn('Cache read failed (continuing without cache):', err.message);
  }
  return null;
}

async function writeCache(key, payload) {
  try {
    setMem(key, payload);
    await setDbCache(key, payload);
  } catch (err) {
    console.warn('Cache write failed (non-fatal):', err.message);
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

  // ── Mode: symbol / ISIN / name search ────────────────────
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
      console.error('Symbol search failed:', err);
      return res.status(502).json({ error: 'Symbol search failed', message: err.message });
    }
  }

  // ── Mode: top-companies ──────────────────────────────────
  if (mode === 'top-companies') {
    const country = String(query.country || 'EU').trim().toUpperCase().replace(/[^A-Z]/g, '');
    const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 6);

    const EXCHANGE_BY_COUNTRY = {
      US: ['US'],
    };

    // Only US gets live exchange-based symbol discovery in production.
    // For all other regions we use curated ISIN-based lists so the dropdown
    // remains stable even when foreign symbol feeds are unavailable.
    const FALLBACK_ISINS = {
      US: ['US0378331005', 'US5949181045', 'US0231351067', 'US67066G1040',
           'US38259P5089', 'US46625H1005', 'US4781601046', 'US7427181091'],
      GB: ['GB0009895292', 'GB0005405286', 'GB0007980591', 'GB00BP6MXD84',
           'GB0007188757', 'GB00B63H8491'],
      IN: ['INE002A01018', 'INE467B01029', 'INE040A01034', 'INE009A01021',
           'INE090A01021', 'INE154A01025'],
      FR: ['FR0000121014', 'FR0000125338', 'FR0000120578', 'FR0000131104',
           'FR0000120073', 'FR0000120321'],
      DE: ['DE0007164600', 'DE0007236101', 'DE000BASF111', 'DE0005190003',
           'DE0005140008', 'DE0005003404', 'DE0005785604', 'DE0007664039'],
      GR: ['GRS003003035', 'GRS419003009', 'GRS003003080', 'GRS003003065'],
      CH: ['CH0038863350', 'CH0012032048', 'CH0012005267', 'CH0024899483',
           'CH0012221716', 'CH0011075394'],
      EU: ['NL0010273215', 'CH0038863350', 'DE0007164600', 'FR0000121014',
           'CH0012005267', 'DE0007236101', 'FR0000120321', 'FR0000125338'],
    };

    const cacheKey = `top-companies:${country}:${limit}`;
    const cached = await readCache(cacheKey);
    if (cached) return res.status(200).json(cached);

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

    let enriched = [];

    // Path A: live US symbol discovery only. Other regions stay on static ISIN lists.
    if (country === 'US') {
      for (const exchange of EXCHANGE_BY_COUNTRY.US || []) {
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

          if (enriched.length > 0) break;
        } catch (err) {
          console.warn(`Exchange listing failed for ${exchange}:`, err.message);
        }
      }
    }

    // Path B: curated ISIN fallback for non-US regions. This keeps dropdowns stable
    // in production even when the destination market has no symbol coverage.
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
    await writeCache(cacheKey, payload);

    return res.status(200).json({ ...payload, cached: false });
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

  const ticker = String(rawSymbol).trim().toUpperCase().replace(/[^A-Z0-9.:-]/g, '');
  const countryCode = String(rawCountryCode).trim().toUpperCase().replace(/[^A-Z]/g, '');
  const amCountry = String(rawAMCountry).trim().toUpperCase().replace(/[^A-Z]/g, '');

  if (!ticker || ticker.length > 20) {
    return res.status(400).json({ error: 'Invalid symbol' });
  }

  if (!countryCode || countryCode.length !== 2) {
    return res.status(400).json({ error: 'Invalid country code' });
  }

  if (!amCountry || amCountry.length !== 2) {
    return res.status(400).json({ error: 'Invalid AM country code' });
  }

  const key = `market:${ticker}:${amCountry}`;
  const cached = await readCache(key);
  if (cached) return res.status(200).json(cached);

  try {
    const from = daysAgoISO(7);
    const to = todayISO();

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
      await writeCache(key, payload);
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