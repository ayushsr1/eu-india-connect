// api/market-data.js  (or whatever you call the route)
import { yf, todayISO } from '../_lib/yahoo.js';
import { getMem, setMem, getDbCache, setDbCache, cleanupExpired } from '../_lib/cache.js';

const PEER_GROUPS = {
  IN_OIL: ['RELIANCE.NS', 'IOC.NS', 'BPCL.NS', 'HINDPETRO.NS', 'MRPL.NS'],
  IN_TECH: ['TCS.NS', 'INFY.NS', 'HCLTECH.NS', 'WIPRO.NS', 'TECHM.NS', 'LTIM.NS'],
  IN_BANKS: ['HDFCBANK.NS', 'ICICIBANK.NS', 'SBIN.NS', 'AXISBANK.NS', 'KOTAKBANK.NS', 'INDUSINDBK.NS'],
  IN_TELECOM: ['BHARTIARTL.NS', 'IDEA.NS', 'TATACOMM.NS', 'MTNL.NS'],
  IN_CONSUMER: ['ITC.NS', 'HINDUNILVR.NS', 'NESTLEIND.NS', 'BRITANNIA.NS', 'GODREJCP.NS', 'MARICO.NS'],
  IN_INDUSTRIAL: ['LT.NS', 'SIEMENS.NS', 'ABB.NS', 'BHEL.NS', 'KEC.NS', 'RVNL.NS'],
  SOFTWARE: ['SAP.DE', 'ORCL', 'MSFT', 'CRM', 'ADBE', 'NOW'],
  INDUSTRIALS: ['SIE.DE', 'ABBN.SW', 'SU.PA', 'HON', 'GE'],
  INSURERS: ['ALV.DE', 'MUV2.DE', 'HNR1.DE', 'ZURN.SW', 'SREN.SW'],
  TELECOM: ['DTE.DE', 'VOD.L', 'ORAN.PA', 'TMUS', 'TEF.MC'],
  CHEMICALS: ['BAS.DE', '1COV.DE', 'DOW', 'LYB', 'LIN.DE'],
  AUTOMOTIVE: ['BMW.DE', 'MBG.DE', 'VOW3.DE', 'STLA.PA', 'RACE.MI'],
  BANKS: ['DBK.DE', 'CBK.DE', 'BNP.PA', 'UBSG.SW', 'SAN.MC'],
  LUXURY: ['MC.PA', 'KER.PA', 'RMS.PA', 'CFR.SW', 'CPRI'],
  BEAUTY: ['OR.PA', 'EL.PA', 'PG', 'ULVR.L'],
  ENERGY: ['TTE.PA', 'SHEL.L', 'BP.L', 'ENI.MI'],
  PHARMA: ['SAN.PA', 'AZN.L', 'GSK.L', 'NOVN.SW', 'ROG.SW'],
  AEROSPACE: ['AIR.PA', 'SAF.PA', 'BA.L', 'GE'],
  INDUSTRIAL_GASES: ['AI.PA', 'LIN.DE', 'APD', 'DOV'],
  FOOD: ['BN.PA', 'NESN.SW', 'ULVR.L', 'KHC'],
  UK_BANKS: ['HSBA.L', 'BARC.L', 'LLOY.L', 'NWG.L', 'BNP.PA'],
  BEVERAGES: ['DGE.L', 'RI.PA', 'BF.B', 'PDR.DU'],
  MINING: ['RIO.L', 'GLEN.L', 'BHP.AX', 'VALE'],
  TOBACCO: ['BATS.L', 'IMB.L', 'PM', 'MO'],
  LUXURY_GOODS: ['CFR.SW', 'MC.PA', 'KER.PA', 'PRX.AS'],
  SPECIALTY_CHEMICALS: ['GIVN.SW', 'SY1.DE', 'IFF', 'DSM-FIR.AS'],
  BIOTECH: ['LONN.SW', 'MRK.DE', 'DHR', 'TMO'],
  SEMICONDUCTORS: ['ASML.AS', 'TSM', 'NVDA', 'AVGO', 'AMAT'],
  HARDWARE: ['AAPL', 'DELL', 'HPQ', 'SONY'],
  INTERNET: ['GOOGL', 'META', 'SNAP', 'PINS', 'RDDT'],
  ECOMMERCE: ['AMZN', 'WMT', 'EBAY', 'TGT', 'SHOP'],
  CHIPS: ['NVDA', 'AMD', 'AVGO', 'QCOM', 'MRVL'],
  ELECTRIC_VEHICLES: ['TSLA', 'RIVN', 'LCID', 'GM', 'F'],
  US_BANKS: ['JPM', 'BAC', 'WFC', 'C', 'GS'],
  PAYMENTS: ['V', 'MA', 'AXP', 'PYPL', 'DFS'],
  HEALTHCARE: ['UNH', 'ELV', 'CI', 'CVS', 'HUM'],
};

const PEER_GROUP_BY_SYMBOL = {
  'RELIANCE.NS': 'IN_OIL', 'TCS.NS': 'IN_TECH', 'INFY.NS': 'IN_TECH',
  'HDFCBANK.NS': 'IN_BANKS', 'ICICIBANK.NS': 'IN_BANKS', 'SBIN.NS': 'IN_BANKS',
  'AXISBANK.NS': 'IN_BANKS', 'BHARTIARTL.NS': 'IN_TELECOM', 'ITC.NS': 'IN_CONSUMER', 'LT.NS': 'IN_INDUSTRIAL',
  'SAP.DE': 'SOFTWARE', 'SIE.DE': 'INDUSTRIALS', 'ALV.DE': 'INSURERS', 'DTE.DE': 'TELECOM',
  'BAS.DE': 'CHEMICALS', 'BMW.DE': 'AUTOMOTIVE', 'MBG.DE': 'AUTOMOTIVE', 'VOW3.DE': 'AUTOMOTIVE',
  'DBK.DE': 'BANKS', 'MUV2.DE': 'INSURERS',
  'MC.PA': 'LUXURY', 'OR.PA': 'BEAUTY', 'TTE.PA': 'ENERGY', 'SAN.PA': 'PHARMA',
  'AIR.PA': 'AEROSPACE', 'BNP.PA': 'BANKS', 'SU.PA': 'INDUSTRIALS', 'AI.PA': 'INDUSTRIAL_GASES',
  'BN.PA': 'FOOD', 'EL.PA': 'BEAUTY',
  'SHEL.L': 'ENERGY', 'AZN.L': 'PHARMA', 'HSBA.L': 'UK_BANKS', 'ULVR.L': 'FOOD',
  'BP.L': 'ENERGY', 'GSK.L': 'PHARMA', 'DGE.L': 'BEVERAGES', 'RIO.L': 'MINING',
  'BATS.L': 'TOBACCO', 'LLOY.L': 'UK_BANKS',
  'NESN.SW': 'FOOD', 'ROG.SW': 'PHARMA', 'NOVN.SW': 'PHARMA', 'UBSG.SW': 'BANKS',
  'CFR.SW': 'LUXURY_GOODS', 'ZURN.SW': 'INSURERS', 'ABBN.SW': 'INDUSTRIALS',
  'SREN.SW': 'INSURERS', 'GIVN.SW': 'SPECIALTY_CHEMICALS', 'LONN.SW': 'BIOTECH',
  AAPL: 'HARDWARE', MSFT: 'SOFTWARE', GOOGL: 'INTERNET', AMZN: 'ECOMMERCE',
  NVDA: 'CHIPS', META: 'INTERNET', TSLA: 'ELECTRIC_VEHICLES', JPM: 'US_BANKS',
  V: 'PAYMENTS', UNH: 'HEALTHCARE', 'ASML.AS': 'SEMICONDUCTORS',
};

const PEER_DISPLAY_NAMES = {
  'HINDPETRO.NS': 'Hindustan Petroleum Corporation Limited',
};

const PEER_WEBSITES = {
  'SBIN.NS': 'sbi.co.in',
  'MRPL.NS': 'mrpl.co.in',
};

function getRelatedPeerSymbols(symbol) {
  const groupName = PEER_GROUP_BY_SYMBOL[symbol]
    || Object.entries(PEER_GROUPS).find(([, symbols]) => symbols.includes(symbol))?.[0];
  const group = PEER_GROUPS[groupName] || [];
  return group.filter((peerSymbol) => peerSymbol !== symbol).slice(0, 6);
}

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
    const cacheKey = `top-companies:v9:${country}:${limit}`;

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
        const quotes = await yf('quote', symbols, {
          fields: ['symbol', 'longName', 'shortName', 'marketCap', 'fullExchangeName', 'exchange', 'logoUrl', 'companyLogoUrl'],
        });
        if (Array.isArray(quotes)) {
          const quoteMap = {};
          quotes.forEach(q => { if (q?.symbol) quoteMap[q.symbol] = q; });

          companies = companies.map(c => {
            const q = quoteMap[c.symbol];
            if (!q) return c;
            return {
              ...c,
              name: q.longName || q.shortName || c.name,
              logo: q.logoUrl || q.companyLogoUrl || c.logo,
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
    const key = `market:v12:${ticker}:${countryCode}:${amCountry}:${to}`;

    const cached = await readCache(key);
    if (cached) return res.status(200).json(cached);

    const peerSymbols = getRelatedPeerSymbols(ticker);
    const [summaryResult, liveQuoteResult, financialHistoryResult, peerQuotesResult, insightsResult] = await Promise.all([
      safe(
        yf('quoteSummary', ticker, {
          modules: [
            'assetProfile',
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
      safe(yf('quote', ticker, {
        fields: [
          'symbol', 'marketState', 'exchangeTimezoneName', 'longName', 'shortName',
          'fullExchangeName', 'marketCap', 'regularMarketPrice', 'regularMarketChange',
          'regularMarketChangePercent', 'regularMarketDayHigh', 'regularMarketDayLow',
          'regularMarketOpen', 'regularMarketPreviousClose', 'regularMarketTime', 'currency',
          'trailingPE', 'epsTrailingTwelveMonths', 'fiftyTwoWeekHigh', 'fiftyTwoWeekLow',
          'logoUrl', 'companyLogoUrl',
        ],
      })),
      safe(yf('fundamentalsTimeSeries', ticker, {
        period1: `${new Date().getFullYear() - 5}-01-01`,
        type: 'annual',
        module: 'financials',
      })),
      peerSymbols.length ? safe(yf('quote', peerSymbols, {
        fields: ['symbol', 'longName', 'shortName', 'regularMarketPrice', 'logoUrl', 'companyLogoUrl'],
      })) : Promise.resolve({ ok: false, value: null }),
      safe(yf('insights', ticker)),
    ]);

    const sm = summaryResult.ok ? summaryResult.value : {};
    const q = liveQuoteResult.ok ? liveQuoteResult.value : {};
    const financialHistory = financialHistoryResult.ok && Array.isArray(financialHistoryResult.value)
      ? financialHistoryResult.value.slice(-5).map((entry) => ({
        date: entry.date,
        annualTotalRevenue: entry.totalRevenue ?? entry.operatingRevenue ?? null,
        annualOperatingIncome: entry.operatingIncome ?? null,
        annualNetIncome: entry.netIncome ?? entry.netIncomeCommonStockholders ?? null,
        annualDilutedEPS: entry.dilutedEPS ?? entry.basicEPS ?? null,
      })).filter((entry) => [
        entry.annualTotalRevenue,
        entry.annualOperatingIncome,
        entry.annualNetIncome,
        entry.annualDilutedEPS,
      ].some((value) => typeof value === 'number'))
      : [];
    const peerQuoteMap = new Map(
      (Array.isArray(peerQuotesResult.value) ? peerQuotesResult.value : [])
        .filter((peerQuote) => peerQuote?.symbol)
        .map((peerQuote) => [peerQuote.symbol, peerQuote])
    );
    const similarPeers = peerSymbols
      .filter((peerSymbol) => {
        const peerQuote = peerQuoteMap.get(peerSymbol);
        return peerQuote && (
          peerQuote.longName
          || peerQuote.shortName
          || typeof peerQuote.regularMarketPrice === 'number'
        );
      })
      .map((peerSymbol) => {
        const peerQuote = peerQuoteMap.get(peerSymbol);
        return {
          symbol: peerSymbol,
          name: peerQuote.longName || peerQuote.shortName || PEER_DISPLAY_NAMES[peerSymbol] || peerSymbol,
          logo: peerQuote.logoUrl || peerQuote.companyLogoUrl || getCompanyLogoUrl(PEER_WEBSITES[peerSymbol]),
        };
      });
    const insights = insightsResult.ok ? insightsResult.value : {};

    if (!summaryResult.ok && !liveQuoteResult.ok) {
      return res.status(502).json({
        error: 'Market data unavailable',
        message: `Yahoo Finance returned no data for ${ticker}.`,
      });
    }

    const profile = sm.assetProfile || sm.summaryProfile || {};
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
        companyName: q.longName || q.shortName || profile.longName || profile.name || ticker,
        exchange: q.fullExchangeName || '',
        logo: q.logoUrl || q.companyLogoUrl || getCompanyLogoUrl(profile.website),
        sector: profile.sectorDisp || profile.sector || '',
        industry: profile.industryDisp || profile.industry || '',
        country: profile.country || '',
        marketCap: q.marketCap || finData.marketCap || null,
        similarPeers,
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
        eps: q.epsTrailingTwelveMonths || q.trailingEps || stats.trailingEps || null,
        fiftyTwoWeekHigh: q.fiftyTwoWeekHigh || stats.fiftyTwoWeekHigh || null,
        fiftyTwoWeekLow: q.fiftyTwoWeekLow || stats.fiftyTwoWeekLow || null,
        beta: stats.beta || null,
        annualHistory: financialHistory,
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

      analystResearch: {
        recommendation: insights.recommendation || null,
        reports: Array.isArray(insights.reports) ? insights.reports.slice(0, 5) : [],
        significantDevelopments: Array.isArray(insights.sigDevs)
          ? insights.sigDevs.slice(0, 5)
          : [],
        companySnapshot: insights.companySnapshot || null,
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