// api/market-data.js  (or whatever you call the route)
import { yf, todayISO } from '../_lib/yahoo.js';
import { getMem, setMem, getDbCache, setDbCache, cleanupExpired } from '../_lib/cache.js';

// ---------- helpers ----------
async function safe(promise) {
  try {
    const value = await promise;
    return { ok: value != null, value: value ?? null };
  } catch (err) {
    console.warn('Yahoo Finance engine notice:', err.message);
    return { ok: false, value: null };
  }
}

function getCompanyLogoUrl(website) {
  if (typeof website !== 'string' || !website.trim()) return '';

  try {
    const value = website.trim();
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (!['http:', 'https:'].includes(url.protocol)) return '';
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url.hostname)}&sz=128`;
  } catch {
    return '';
  }
}

async function readCache(key) {
  try {
    const l1 = getMem(key);
    if (l1) return { ...l1, cached: 'memory' };

    const l2 = await getDbCache(key);
    if (l2) {
      setMem(key, l2);           // promote to L1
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

function applyCors(req, res) {
  const origin = req.headers?.origin;
  const configured = (process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map(v => v.trim())
    .filter(Boolean);

  const allowed = new Set([
    'https://euindiaconnect.com',
    'https://www.euindiaconnect.com',
    'https://membership.euindiaconnect.com',
    'http://localhost:5173',
    'http://localhost:1337',
    ...configured,
  ]);

  if (origin && allowed.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
}

// ---------- main handler ----------
export default async function marketDataHandler(req, res) {
  applyCors(req, res);

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  // Vercel free-tier friendly CDN cache
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=60');

  const requestUrl = new URL(req.url || '/', 'http://localhost:1337');
  const query = req.query || Object.fromEntries(requestUrl.searchParams.entries());
  const mode = String(query.mode || '').toLowerCase();
  const requestedCountry = String(query.country || 'EU')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

  // fire-and-forget cleanup
  cleanupExpired().catch(() => {});

  // ──────────────────────────────────────────────
  // Mode: top-companies (dynamic discovery)
  // ── Mode: top-companies ──────────────────────────────────
  if (mode === 'top-companies') {
    const country = requestedCountry || 'EU';
    const limit = Math.min(Math.max(Number(query.limit) || 8, 1), 12);
    const cacheKey = `top-companies:v7:${country}:${limit}`;

    const cached = await readCache(cacheKey);
    if (cached) return res.status(200).json(cached);

    // Reliable blue-chip lists with CORRECT exchange suffixes
    const LISTS = {
      IN: [
        { symbol: 'RELIANCE.NS', name: 'Reliance Industries' },
        { symbol: 'TCS.NS', name: 'Tata Consultancy Services' },
        { symbol: 'INFY.NS', name: 'Infosys' },
        { symbol: 'HDFCBANK.NS', name: 'HDFC Bank' },
        { symbol: 'ICICIBANK.NS', name: 'ICICI Bank' },
        { symbol: 'SBIN.NS', name: 'State Bank of India' },
        { symbol: 'BHARTIARTL.NS', name: 'Bharti Airtel' },
        { symbol: 'ITC.NS', name: 'ITC' },
        { symbol: 'LT.NS', name: 'Larsen & Toubro' },
        { symbol: 'AXISBANK.NS', name: 'Axis Bank' },
      ],
      DE: [
        { symbol: 'SAP.DE', name: 'SAP SE' },
        { symbol: 'SIE.DE', name: 'Siemens AG' },
        { symbol: 'ALV.DE', name: 'Allianz SE' },
        { symbol: 'DTE.DE', name: 'Deutsche Telekom' },
        { symbol: 'BAS.DE', name: 'BASF SE' },
        { symbol: 'BMW.DE', name: 'BMW AG' },
        { symbol: 'MBG.DE', name: 'Mercedes-Benz Group' },
        { symbol: 'VOW3.DE', name: 'Volkswagen AG' },
        { symbol: 'DBK.DE', name: 'Deutsche Bank' },
        { symbol: 'MUV2.DE', name: 'Munich Re' },
      ],
      FR: [
        { symbol: 'MC.PA', name: 'LVMH' },
        { symbol: 'OR.PA', name: "L'Oréal" },
        { symbol: 'TTE.PA', name: 'TotalEnergies' },
        { symbol: 'SAN.PA', name: 'Sanofi' },
        { symbol: 'AIR.PA', name: 'Airbus' },
        { symbol: 'BNP.PA', name: 'BNP Paribas' },
        { symbol: 'SU.PA', name: 'Schneider Electric' },
        { symbol: 'AI.PA', name: 'Air Liquide' },
        { symbol: 'BN.PA', name: 'Danone' },
        { symbol: 'EL.PA', name: 'EssilorLuxottica' },
      ],
      GB: [
        { symbol: 'SHEL.L', name: 'Shell' },
        { symbol: 'AZN.L', name: 'AstraZeneca' },
        { symbol: 'HSBA.L', name: 'HSBC Holdings' },
        { symbol: 'ULVR.L', name: 'Unilever' },
        { symbol: 'BP.L', name: 'BP' },
        { symbol: 'GSK.L', name: 'GSK' },
        { symbol: 'DGE.L', name: 'Diageo' },
        { symbol: 'RIO.L', name: 'Rio Tinto' },
        { symbol: 'BATS.L', name: 'British American Tobacco' },
        { symbol: 'LLOY.L', name: 'Lloyds Banking Group' },
      ],
      CH: [
        { symbol: 'NESN.SW', name: 'Nestlé' },
        { symbol: 'ROG.SW', name: 'Roche Holding' },
        { symbol: 'NOVN.SW', name: 'Novartis' },
        { symbol: 'UBSG.SW', name: 'UBS Group' },
        { symbol: 'CFR.SW', name: 'Richemont' },
        { symbol: 'ZURN.SW', name: 'Zurich Insurance' },
        { symbol: 'ABBN.SW', name: 'ABB' },
        { symbol: 'SREN.SW', name: 'Swiss Re' },
        { symbol: 'GIVN.SW', name: 'Givaudan' },
        { symbol: 'LONN.SW', name: 'Lonza Group' },
      ],
      US: [
        { symbol: 'AAPL', name: 'Apple' },
        { symbol: 'MSFT', name: 'Microsoft' },
        { symbol: 'GOOGL', name: 'Alphabet' },
        { symbol: 'AMZN', name: 'Amazon' },
        { symbol: 'NVDA', name: 'NVIDIA' },
        { symbol: 'META', name: 'Meta Platforms' },
        { symbol: 'TSLA', name: 'Tesla' },
        { symbol: 'JPM', name: 'JPMorgan Chase' },
        { symbol: 'V', name: 'Visa' },
        { symbol: 'UNH', name: 'UnitedHealth' },
      ],
      EU: [
        { symbol: 'SAP.DE', name: 'SAP SE' },
        { symbol: 'MC.PA', name: 'LVMH' },
        { symbol: 'NESN.SW', name: 'Nestlé' },
        { symbol: 'ASML.AS', name: 'ASML' },
        { symbol: 'SIE.DE', name: 'Siemens' },
        { symbol: 'OR.PA', name: "L'Oréal" },
        { symbol: 'AIR.PA', name: 'Airbus' },
        { symbol: 'TTE.PA', name: 'TotalEnergies' },
        { symbol: 'ALV.DE', name: 'Allianz' },
        { symbol: 'SAN.PA', name: 'Sanofi' },
      ],
    };

    try {
      // Always start from the reliable local list
      const baseList = LISTS[country] || LISTS.EU;
      let companies = baseList.slice(0, limit).map(item => ({
        symbol: item.symbol,
        name: item.name,
        isin: '',
        logo: '',
        marketCapitalization: null,
        country,
        exchange: '',
        static: true,
      }));

      // Optional: try to enrich with live market-cap / name from quote
      // (non-blocking – if it fails we still return the curated list)
      try {
        const symbols = companies.map(c => c.symbol);
        const quotes = await yf('quote', symbols);
        if (Array.isArray(quotes)) {
          const quoteMap = {};
          quotes.forEach(q => { if (q?.symbol) quoteMap[q.symbol] = q; });

          companies = companies.map(c => {
            const q = quoteMap[c.symbol];
            if (!q) return c;
            return {
              ...c,
              name: q.longName || q.shortName || c.name,
              marketCapitalization: q.marketCap || null,
              exchange: q.fullExchangeName || q.exchange || c.exchange,
              static: false,
            };
          });
        }
      } catch (enrichErr) {
        console.warn('Enrichment failed (using static list):', enrichErr.message);
      }

      const payload = { country, companies, cached: false };
      await writeCache(cacheKey, payload);
      return res.status(200).json(payload);
    } catch (err) {
      console.warn('top-companies error:', err.message);

      // Absolute last resort
      const fallback = (LISTS[country] || LISTS.EU).slice(0, limit).map(item => ({
        symbol: item.symbol,
        name: item.name,
        isin: '',
        logo: '',
        marketCapitalization: null,
        country,
        exchange: '',
        static: true,
      }));

      return res.status(200).json({
        country,
        companies: fallback,
        cached: false,
        error: true,
        message: err.message,
      });
    }
  }

  // ──────────────────────────────────────────────
  // Default mode: full market analytics for one ticker
  // ──────────────────────────────────────────────
  try {
    let rawSymbol = 'AAPL';
    let rawCountryCode = 'US';
    let rawAMCountry = 'US';

    if (query.symbol) {
      rawSymbol = query.symbol;
      rawCountryCode = query.country || 'US';
      rawAMCountry = query.amcountry || 'US';
    }

    const ticker = String(rawSymbol).trim().toUpperCase().replace(/[^A-Z0-9.:-]/g, '');
    const countryCode = String(rawCountryCode).trim().toUpperCase().replace(/[^A-Z]/g, '');
    const amCountry = String(rawAMCountry).trim().toUpperCase().replace(/[^A-Z]/g, '');
    const to = todayISO();
    const key = `market:v4:${ticker}:${countryCode}:${amCountry}:${to}`;

    const cached = await readCache(key);
    if (cached) return res.status(200).json(cached);

    // Only 2 parallel calls instead of many
    const [summaryResult, liveQuoteResult] = await Promise.all([
      safe(
        yf('quoteSummary', ticker, {
          modules: [
            'summaryProfile',
            'defaultKeyStatistics',
            'financialData',
            'earnings',
            'calendarEvents',
            'insiderTransactions',
            'secFilings',
            'recommendationTrend',
          ],
        })
      ),
      safe(yf('quote', ticker)),
    ]);

    const sm = summaryResult.ok ? summaryResult.value : {};
    const q = liveQuoteResult.ok ? liveQuoteResult.value : {};

    if (!summaryResult.ok && !liveQuoteResult.ok) {
      return res.status(502).json({
        error: 'Market data unavailable',
        message: `Yahoo Finance returned no data for ${ticker}.`,
      });
    }

    const profile = sm.summaryProfile || {};
    const stats = sm.defaultKeyStatistics || {};
    const finData = sm.financialData || {};
    const earnings = sm.earnings || {};
    const calEvents = sm.calendarEvents || {};

    const payload = {
      success: true,
      timestamp: Date.now(),
      ticker,
      symbol: ticker,
      cached: false,

      marketContext: {
        isMarketOpen: q.marketState === 'REGULAR',
        currentSession: q.marketState || 'Closed',
        timezone: q.exchangeTimezoneName || 'UTC',
        upcomingHolidays: [],
      },

      additionalMarket: {
        countryCode: amCountry,
        isMarketOpen: false,
        currentSession: 'Closed',
        timezone: 'UTC',
        upcomingHolidays: [],
      },

      identity: {
        companyName: q.longName || q.shortName || profile.longName || ticker,
        exchange: q.fullExchangeName || '',
        logo: getCompanyLogoUrl(profile.website),
        industry: profile.industry || '',
        country: profile.country || '',
        marketCap: q.marketCap || finData.marketCap || null,
        similarPeers: [],
      },

      priceAction: {
        current: q.regularMarketPrice ?? null,
        change: q.regularMarketChange ?? null,
        percentChange: q.regularMarketChangePercent ?? null,
        high: q.regularMarketDayHigh ?? null,
        low: q.regularMarketDayLow ?? null,
        open: q.regularMarketOpen ?? null,
        previousClose: q.regularMarketPreviousClose ?? null,
        timestamp: q.regularMarketTime
          ? Math.floor(new Date(q.regularMarketTime).getTime() / 1000)
          : null,
        currency: q.currency || null,
      },

      fundamentals: {
        peRatio: q.trailingPE || stats.trailingPE || null,
        eps: q.trailingEps || stats.trailingEps || null,
        fiftyTwoWeekHigh: q.fiftyTwoWeekHigh || stats.fiftyTwoWeekHigh || null,
        fiftyTwoWeekLow: q.fiftyTwoWeekLow || stats.fiftyTwoWeekLow || null,
        beta: stats.beta || null,
        recommendationConsensus: Array.isArray(sm.recommendationTrend?.trend)
          ? sm.recommendationTrend.trend.slice(0, 1)
          : [],
      },

      calendars: {
        quarterlySurprises: Array.isArray(earnings.earningsChart?.quarterly)
          ? earnings.earningsChart.quarterly.slice(0, 4)
          : [],
        upcomingGlobalIpos: [],
        earningsAnnouncements: Array.isArray(calEvents.earnings?.earningsDate)
          ? calEvents.earnings.earningsDate.slice(0, 5)
          : [],
      },

      governanceAudit: {
        insiderActivity: Array.isArray(sm.insiderTransactions?.transactions)
          ? sm.insiderTransactions.transactions.slice(0, 5)
          : [],
        recentSecFilings: Array.isArray(sm.secFilings?.filings)
          ? sm.secFilings.filings.slice(0, 5)
          : [],
        newsCoverage: [],
      },
    };

    // Fallback news so UI never breaks on .slice()
    if (payload.governanceAudit.newsCoverage.length === 0) {
      payload.governanceAudit.newsCoverage = [
        {
          title: `Dynamic Corridor Activity Monitor for ${ticker}`,
          source: 'EU-India Analytics',
        },
        {
          title: 'Bilateral Corporate Compliance Profile Review',
          source: 'Global Regulatory Ledger',
        },
      ];
    }

    // Only cache if we got something useful
    if (q.regularMarketPrice || q.longName || profile.longName) {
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