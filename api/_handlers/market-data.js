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

  const requestUrl = new URL(req.url || '/', 'http://localhost:1337');
  const query = req.query || Object.fromEntries(requestUrl.searchParams.entries());
  const mode = String(query.mode || '').toLowerCase();
  const requestedCountry = String(query.country || 'EU').trim().toUpperCase().replace(/[^A-Z]/g, '');

  if (!process.env.FINNHUB_API_KEY && !(mode === 'top-companies' && requestedCountry !== 'US')) {
    return res.status(500).json({ error: 'FINNHUB_API_KEY is not configured' });
  }

  cleanupExpired().catch(() => {});

  if (mode === 'top-companies' && requestedCountry !== 'US') {
    const country = requestedCountry;
    const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 6);
    const staticCompanies = {
      US: [
        ['AAPL', 'Apple'], ['MSFT', 'Microsoft'], ['NVDA', 'NVIDIA'],
        ['AMZN', 'Amazon'], ['GOOGL', 'Alphabet'], ['META', 'Meta Platforms'],
      ],
      GB: [
        ['AZN', 'AstraZeneca'], ['HSBA', 'HSBC'], ['BP', 'BP'],
        ['RIO.L', 'Rio Tinto'], ['BARC.L', 'Barclays'], ['TSCO.L', 'Tesco'],
      ],
      IN: [
        ['RELIANCE', 'Reliance Industries'], ['TCS', 'Tata Consultancy Services'],
        ['HDFCBANK', 'HDFC Bank'], ['INFY', 'Infosys'],
        ['ITC', 'ITC'], ['ICICIBANK', 'ICICI Bank'],
      ],
      FR: [
        ['MC.PA', 'LVMH'], ['OR.PA', "L'Oreal"], ['SAN.PA', 'Sanofi'],
        ['AI.PA', 'Air Liquide'], ['SU.PA', 'Schneider Electric'], ['BN.PA', 'Danone'],
      ],
      DE: [
        ['SAP', 'SAP'], ['BMW.DE', 'BMW'], ['VOW3.DE', 'Volkswagen'],
        ['DTE.DE', 'Deutsche Telekom'], ['ADS.DE', 'Adidas'], ['SIE.DE', 'Siemens'],
      ],
      GR: [
        ['ELPE', 'Hellenic Petroleum'], ['OPAP', 'OPAP'], ['PPC', 'Public Power Corporation'],
        ['MYTIL', 'Metlen Energy & Metals'], ['NEM', 'NEM'], ['ETE', 'National Bank of Greece'],
      ],
      CH: [
        ['NESN.SW', 'Nestle'], ['NOVN.SW', 'Novartis'], ['UBSG.SW', 'UBS'],
        ['CFR.SW', 'Richemont'], ['ROG.SW', 'Roche'], ['SMIC.SW', 'SMI'],
      ],
      EU: [
        ['ASML', 'ASML'], ['SAP', 'SAP'], ['MC.PA', 'LVMH'],
        ['OR.PA', "L'Oreal"], ['BMW.DE', 'BMW'], ['DTE.DE', 'Deutsche Telekom'],
      ],
    };

    const companies = (staticCompanies[country] || staticCompanies.EU)
      .slice(0, limit)
      .map(([symbol, name]) => ({
        symbol,
        name,
        isin: '',
        logo: '',
        marketCapitalization: null,
        country,
        exchange: '',
        static: true,
      }));

    return res.status(200).json({ country, companies, cached: false, static: true });
  }

  if (mode === 'top-companies' && requestedCountry === 'US') {
    const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 6);
    const cacheKey = `top-companies:v2:US:${limit}`;
    const cached = await readCache(cacheKey);
    if (cached) return res.status(200).json(cached);

    const staticUS = [
      ['AAPL', 'Apple'], ['MSFT', 'Microsoft'], ['NVDA', 'NVIDIA'],
      ['AMZN', 'Amazon'], ['GOOGL', 'Alphabet'], ['META', 'Meta Platforms'],
    ];
    const usExchanges = ['NASDAQ', 'NYSE', 'AMEX', 'NYSE ARCA', 'BATS', 'IEX'];
    let companies = [];

    try {
      const symbols = await fh('/stock/symbol?exchange=US');
      const candidates = (Array.isArray(symbols) ? symbols : [])
        .filter((item) => item?.symbol && (!item.type || item.type === 'Common Stock'))
        .filter((item) => /^[A-Z0-9]{1,5}$/.test(item.symbol))
        .slice(0, 50);

      const enriched = await Promise.all(candidates.map(async (item) => {
        try {
          const profile = await fh(`/stock/profile2?symbol=${encodeURIComponent(item.symbol)}`);
          const profileCountry = String(profile?.country || '').trim().toUpperCase();
          const profileExchange = String(profile?.exchange || '').trim().toUpperCase();
          const isUsProfile =
            ['US', 'USA', 'UNITED STATES'].includes(profileCountry) &&
            usExchanges.some((exchange) => profileExchange.includes(exchange));

          if (!profile?.name || !isUsProfile) return null;

          return profile?.name ? {
            symbol: profile.ticker || item.symbol,
            name: profile.name,
            isin: profile.isin || '',
            logo: profile.logo || '',
            marketCapitalization: profile.marketCapitalization ?? null,
            country: profileCountry,
            exchange: profileExchange,
          } : null;
        } catch {
          return null;
        }
      }));

      companies = enriched.filter(Boolean)
        .sort((a, b) => (b.marketCapitalization || 0) - (a.marketCapitalization || 0))
        .slice(0, limit);
    } catch (err) {
      console.warn('US company discovery failed:', err.message);
    }

    if (companies.length === 0) {
      companies = staticUS.slice(0, limit).map(([symbol, name]) => ({
        symbol, name, isin: '', logo: '', marketCapitalization: null,
        country: 'US', exchange: '', static: true,
      }));
    }

    const payload = { country: 'US', companies, cached: false };
    await writeCache(cacheKey, payload);
    return res.status(200).json(payload);
  }

  // ── Mode: full market analytics ──────────────────────────
  try {
    let rawSymbol = 'AAPL';
    let rawCountryCode = 'US';
    let rawAMCountry = 'US';

    if (req.query && req.query.symbol) {
      rawSymbol = req.query.symbol;
      rawCountryCode = req.query.country || 'US';
      rawAMCountry = req.query.amcountry || 'US';
    } else if (req.url) {
      try {
        const parsed = new URL(req.url, 'http://localhost:1337');
        rawSymbol = parsed.searchParams.get('symbol') || 'AAPL';
        rawCountryCode = parsed.searchParams.get('country') || 'US';
        rawAMCountry = parsed.searchParams.get('amcountry') || 'US';
      } catch {
        rawSymbol = 'AAPL';
        rawCountryCode = 'US';
        rawAMCountry = 'US';
      }
    }

    const ticker = String(rawSymbol).trim().toUpperCase().replace(/[^A-Z0-9.:-]/g, '');
    const countryCode = String(rawCountryCode).trim().toUpperCase().replace(/[^A-Z]/g, '');
    const amCountry = String(rawAMCountry).trim().toUpperCase().replace(/[^A-Z]/g, '');
    const from = daysAgoISO(7);
    const to = todayISO();
    const key = `market:${ticker}:${countryCode}:${amCountry}:${to}`;

    const looksLikeUsSymbol =
      ticker.length > 0 &&
      ticker.length <= 5 &&
      !ticker.includes('.') &&
      !ticker.includes(':');

    const isUsMarket =
      countryCode === 'US' ||
      amCountry === 'US' ||
      looksLikeUsSymbol;

    const cached = await readCache(key);
    if (cached) return res.status(200).json(cached);

    const [profileR, quoteR, metricsR, earningsR, newsR, statusR, recR, peersR, insiderR, filingsR] =
      await Promise.all([
        safe(fh(`/stock/profile2?symbol=${ticker}`)),
        isUsMarket ? safe(fh(`/quote?symbol=${ticker}`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/stock/metric?symbol=${ticker}&metric=all`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/stock/earnings?symbol=${ticker}`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/company-news?symbol=${ticker}&from=${from}&to=${to}`)) : { ok: true, value: null },
        safe(fh(`/stock/market-status?exchange=${countryCode === 'US' ? 'US' : countryCode}`)),
        isUsMarket ? safe(fh(`/stock/recommendation?symbol=${ticker}`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/stock/peers?symbol=${ticker}`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/stock/insider-transactions?symbol=${ticker}`)) : { ok: true, value: null },
        isUsMarket ? safe(fh(`/stock/filings?symbol=${ticker}`)) : { ok: true, value: null },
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