import { fh, todayISO, daysAgoISO, daysAheadISO } from '../_lib/finnhub.js';
import { getMem, setMem, getDbCache, setDbCache, cleanupExpired } from '../_lib/cache.js';

export default async function marketDataHandler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.FINNHUB_API_KEY) {
    return res.status(500).json({ error: "FINNHUB_API_KEY is not configured" });
  }

  cleanupExpired().catch(() => {});

  const requestUrl = new URL(req.url || '/', 'http://localhost:1337');
  const query = req.query || Object.fromEntries(requestUrl.searchParams.entries());
  const mode = String(query.mode || '').toLowerCase();

  if (mode === 'top-companies') {
    const country = String(query.country || 'EU').trim().toUpperCase().replace(/[^A-Z]/g, '');
    const limit = Math.min(Math.max(Number(query.limit) || 6, 1), 6);
    const exchange = {
      EU: 'EU',
      US: 'US',
      GB: 'UK',
      IN: 'IN',
      FR: 'EU',
      DE: 'EU',
      GR: 'EU',
      CH: 'EU',
    }[country];

    if (!exchange) return res.status(400).json({ error: 'Unsupported country' });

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
          const metrics = await fh(`/stock/metric?symbol=${encodeURIComponent(candidate.symbol)}&metric=all`);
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
      return res.status(200).json({ country, companies: enriched.slice(0, limit) });
    } catch (error) {
      console.error('Top companies lookup failed:', error);
      return res.status(502).json({ error: 'Failed to discover companies', message: error.message });
    }
  }

  let rawSymbol = 'ASML';
  let rawCountryCode = 'EU';
  let rawAMCountry = 'US';
  if (req.query && req.query.symbol) {
    rawSymbol = req.query.symbol;
    rawCountryCode = req.query.country || 'EU';
    rawAMCountry = req.query.amcountry || 'US';
  } else if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost:1337');
      rawSymbol = parsed.searchParams.get('symbol') || 'ASML';
      rawCountryCode = parsed.searchParams.get('country') || 'EU';
      rawAMCountry = parsed.searchParams.get('amcountry') || 'US';  
    } catch {
      rawSymbol = 'ASML';
      rawCountryCode = 'EU';
      rawAMCountry = 'US';
    }
  }

  const ticker = String(rawSymbol).trim().toUpperCase().replace(/[^A-Z0-9.-]/g, '');
  const countryCode = String(rawCountryCode).trim().toUpperCase().replace(/[^A-Z]/g, '');
  const amCountry = String(rawAMCountry).trim().toUpperCase().replace(/[^A-Z]/g, '');

  if (!ticker || ticker.length > 12) {
    return res.status(400).json({ error: "Invalid symbol" });
  }

  if (!countryCode || countryCode.length !== 2) {
    return res.status(400).json({ error: "Invalid country code" });
  }

  if (!amCountry || amCountry.length !== 2) {
    return res.status(400).json({ error: "Invalid AM country code" });
  }

  const key = `market:${ticker}`; 

  const l1 = getMem(key);
  if (l1) return res.status(200).json({ ...l1, cached: "memory" });

  const l2 = await getDbCache(key);
  if (l2) {
    setMem(key, l2);
    return res.status(200).json({ ...l2, cached: "neon" });
  }

  try {
    const from = daysAgoISO(7);
    const to = todayISO();

    // 🚀 Parallel block 1
    const [profile, quote, metrics, earnings, news, status, recommendations, peers, insider, filings] =
      await Promise.all([
        fh(`/stock/profile2?symbol=${ticker}`),
        fh(`/quote?symbol=${ticker}`),
        fh(`/stock/metric?symbol=${ticker}&metric=all`),
        fh(`/stock/earnings?symbol=${ticker}`),
        fh(`/company-news?symbol=${ticker}&from=${from}&to=${to}`),
        fh(`/stock/market-status?exchange=${countryCode}`),
        fh(`/stock/recommendation?symbol=${ticker}`),
        fh(`/stock/peers?symbol=${ticker}`),
        fh(`/stock/insider-transactions?symbol=${ticker}`),
        fh(`/stock/filings?symbol=${ticker}`),
      ]);

    // 🚀 Parallel block 2 (Fixed /calendar/holiday endpoint mapping)
    const [ipo, earningsCal, holidayData] = await Promise.all([
      fh(`/calendar/ipo?from=${to}&to=${daysAheadISO(30)}`),
      fh(`/calendar/earnings?from=${to}&to=${daysAheadISO(14)}`),
      fh(`/calendar/holiday?exchange=${countryCode}`), // Fixed endpoint mapping for holiday data
    ]); 


    const payload = {
      success: true,
      timestamp: Date.now(),
      ticker,
      symbol: ticker,
      cached: false,
      marketContext: {
        isMarketOpen: status?.isOpen ?? false,
        currentSession: status?.session ?? "Closed",
        timezone: status?.timezone ?? "UTC",
        // Extract array from holiday response safely
        upcomingHolidays: Array.isArray(holidayData?.holiday) ? holidayData.holiday.slice(0, 3) : [],
      },
      identity: {
        companyName: profile?.name || ticker,
        exchange: profile?.exchange || "",
        logo: profile?.logo || "",
        industry: profile?.finnhubIndustry || "",
        country: profile?.country || "", // Pulls ISO string directly from profile snapshot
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
        recommendationConsensus: Array.isArray(recommendations)
          ? recommendations.slice(0, 1) : [],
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
      setMem(key, payload);
      await setDbCache(key, payload);
    }

    return res.status(200).json(payload);
  } catch (err) {
    console.error("Market data handler error:", err);
    return res.status(500).json({
      error: "Failed to aggregate market data",
      message: err.message,
    });
  }
}
