import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  BarChart3, RefreshCw, Radio, ShieldAlert, FileText,
  UserCheck, Calendar, DollarSign, Briefcase, Landmark,
  HelpCircle, ChevronRight, Activity, TrendingUp, TrendingDown,
  Lock, Zap, Award, ExternalLink, Search, CheckCircle2, ArrowRight,
  ShieldCheck, AlertTriangle, Layers, Building2, Globe2
} from "lucide-react";

const MARKET_REGIONS = {
  eu: { label: "European Union", countryCode: "EU" },
  us: { label: "United States", countryCode: "US" },
  uk: { label: "United Kingdom", countryCode: "GB" },
  india: { label: "India", countryCode: "IN" },
  france: { label: "France", countryCode: "FR" },
  germany: { label: "Germany", countryCode: "DE" },
  greece: { label: "Greece", countryCode: "GR" },
  switzerland: { label: "Switzerland", countryCode: "CH" },
};

const MARKET_STORAGE_PREFIX = "eu-india-market:v2:";

function readMarketStorage(key) {
  try {
    const value = localStorage.getItem(`${MARKET_STORAGE_PREFIX}${key}`);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeMarketStorage(key, value) {
  try {
    localStorage.setItem(`${MARKET_STORAGE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Storage can be unavailable or full; network data remains the fallback.
  }
}

export default function MarketDashboard() {

  // ── Market State ───────────────────────────────────────────
  const [ticker, setTicker] = useState("AAPL");
  const [inputTicker, setInputTicker] = useState("AAPL");
  const [marketRegion, setMarketRegion] = useState("us");
  const [companies, setCompanies] = useState([]);
  const [companiesLoading, setCompaniesLoading] = useState(false);
  const [countryCode, setCountryCode] = useState("US");
  const [amCountry, setAmCountry] = useState("US");
  const [membershipPlan, setMembershipPlan] = useState(null);
  const [marketData, setMarketData] = useState(null);
  const [livePrice, setLivePrice] = useState(null);
  const [priceFlash, setPriceFlash] = useState(null); // 'up' | 'down' | null
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [socketStatus, setSocketStatus] = useState("Offline");
  const [liveTrades, setLiveTrades] = useState({});
  const [activeTab, setActiveTab] = useState("overview");

  const flashTimeoutRef = useRef(null);
  const socketRef = useRef(null);
  const currentTickerRef = useRef(ticker);
  const ISIN_RE = /^[A-Z]{2}[A-Z0-9]{9}\d$/;

  const selectedCompany = companies.find((company) => company.symbol === ticker)
    || { symbol: ticker, name: ticker, isin: "", logo: "" };
  
  useEffect(() => {
    const persona = localStorage.getItem("userPersona");
    const plan = localStorage.getItem("membershipPlan");

    setMembershipPlan(plan || persona || "Professional Member");
    setSocketStatus("Market insights");

    const savedCountry = (localStorage.getItem("marketCountry") || "US").toUpperCase();
    const matchedRegion = Object.entries(MARKET_REGIONS).find(
      ([, v]) => v.countryCode === savedCountry
    );
    if (matchedRegion) {
      setMarketRegion(matchedRegion[0]);
      setCountryCode(savedCountry);
    }
    const savedAmCountry = localStorage.getItem("marketAmCountry");
    if (savedAmCountry) setAmCountry(savedAmCountry.toUpperCase());

    return () => {
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
    };
  }, []);

    useEffect(() => {
    const region = MARKET_REGIONS[marketRegion];
    let cancelled = false;
      const companiesKey = `companies:${region.countryCode}`;
      const storedCompanies = readMarketStorage(companiesKey);

      if (Array.isArray(storedCompanies) && storedCompanies.length > 0) {
        setCompanies(storedCompanies);
      } else {
        setCompanies([]);
      }
    setCompaniesLoading(true);

    fetch(`/api/market-data?mode=top-companies&country=${region.countryCode}&limit=6`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      },
      cache: "no-store",
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok || data.error) throw new Error(data.error || "Unable to load companies");
        return data.companies || [];
      })
      .then((nextCompanies) => {
        if (cancelled) return;
        writeMarketStorage(companiesKey, nextCompanies);
        setCompanies(nextCompanies);
        if (nextCompanies[0]) {
          setInputTicker(nextCompanies[0].symbol);
          setTicker(nextCompanies[0].symbol);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
        setError(err.message);
        setCompanies([]);   // ← don't leave stale companies on screen
      })
      .finally(() => {
        if (!cancelled) setCompaniesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [marketRegion]);

  // ── 2. Fetch aggregated market data safely ──────
  const fetchMarketAnalytics = useCallback(async (targetSymbol) => {
    const storageKey = `analytics:${targetSymbol}:${countryCode}:${amCountry}`;
    const storedData = readMarketStorage(storageKey);

    if (storedData) {
      setMarketData(storedData);
      if (storedData.priceAction?.current != null) {
        const price = Number(storedData.priceAction.current).toFixed(2);
        livePriceRef.current = price;
        setLivePrice(price);
      }
    }

    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        symbol: targetSymbol,
        country: countryCode,
        amcountry: amCountry,
      });
      const res = await fetch(
        `/api/market-data?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
          cache: 'no-store', // Forces fresh data fetch
        }
      );

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Server returned non-JSON response. Is the backend running?");
      }

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || data.message || "Failed to load market data");
      }

      setMarketData(data);
      writeMarketStorage(storageKey, data);

      if (data.priceAction?.current != null) {
        const price = Number(data.priceAction.current).toFixed(2);
          livePriceRef.current = price; 
        setLivePrice(price);
      }
    } catch (err) {
      console.error("Market Analytics Fetch Error:", err);
      setError(err.message || "Unable to load market intelligence.");
    } finally {
      setLoading(false);
    }
  }, [amCountry, countryCode]);

  useEffect(() => {
    livePriceRef.current = null;
    setLivePrice(null);
    setPriceFlash(null);
    if (!ticker) return;
    fetchMarketAnalytics(ticker);
  }, [fetchMarketAnalytics, ticker]);

  // Helper: Flash price securely when live updates arrive
  const livePriceRef = useRef(null);

  const applyLivePrice = useCallback((rawPrice) => {
    if (!Number.isFinite(Number(rawPrice))) return;

    const newFormatted = Number(rawPrice).toFixed(2);
    const curr = livePriceRef.current;

    if (curr != null) {
      const next = Number(newFormatted);
      if (next > Number(curr)) setPriceFlash("up");
      else if (next < Number(curr)) setPriceFlash("down");

      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      flashTimeoutRef.current = setTimeout(() => setPriceFlash(null), 1200);
    }

    livePriceRef.current = newFormatted;
    setLivePrice(newFormatted);
  }, []);


  useEffect(() => {
    currentTickerRef.current = ticker;
  }, [ticker]);

  useEffect(() => {
  const apiKey = import.meta.env.VITE_FINNHUB_API_KEY;
  if (!apiKey) {
    setSocketStatus("Live unavailable (Missing API Key)");
    return undefined;
  }

  // 1. Open the socket connection ONCE
  const socket = new WebSocket(`wss://ws.finnhub.io?token=${encodeURIComponent(apiKey)}`);
  socketRef.current = socket;
  setSocketStatus("Connecting...");

  // Keep track of what we are actively subscribed to
  const staticSubscriptions = ["BINANCE:BTCUSDT", "IC MARKETS:1"];

  socket.addEventListener("open", () => {
    if (socketRef.current !== socket) return;
    setSocketStatus("Live Streaming");

    // Subscribe to static items + current ticker
    staticSubscriptions.forEach(s => socket.send(JSON.stringify({ type: "subscribe", symbol: s })));
    if (currentTickerRef.current) {
      socket.send(JSON.stringify({ type: "subscribe", symbol: currentTickerRef.current }));
    }
  });

  socket.addEventListener("message", (event) => {
    try {
      const message = JSON.parse(event.data);
      if (message.type !== "trade" || !Array.isArray(message.data)) return;

      message.data.forEach((trade) => {
          if (!trade.s || trade.p == null) return;

          setLiveTrades((current) => ({
            ...current,
            [trade.s]: {
              price: Number(trade.p),
              volume: trade.v != null ? Number(trade.v) : null,
              timestamp: trade.t || Date.now(),
            },
          }));

        // Use activeTicker ref to ensure we match the right one
        if (trade.s === currentTickerRef.current && trade.p != null) {
          applyLivePrice(trade.p);
        }
      });
    } catch {
      console.warn("Received invalid Finnhub WebSocket message");
    }
  });

  socket.addEventListener("error", () => {
    if (socketRef.current !== socket) return;
    setSocketStatus("Live unavailable");
  });

  socket.addEventListener("close", () => {
    if (socketRef.current !== socket) return;
    setSocketStatus("Offline");
  });

  return () => {
    // Clean up completely when unmounting
    socket.close();
    if (socketRef.current === socket) socketRef.current = null;
  };
}, [applyLivePrice]); // Removed 'ticker' here to prevent connection thrashing

// Handle dynamic ticker switches seamlessly without restarting the WebSocket connection
useEffect(() => {
  const socket = socketRef.current;
  if (!socket || socket.readyState !== WebSocket.OPEN || !ticker) return;

  // Subscribe to the new one
  socket.send(JSON.stringify({ type: "subscribe", symbol: ticker }));

  return () => {
    // Unsubscribe from the old one when it changes
    if (socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify({ type: "unsubscribe", symbol: ticker }));
    }
  };
}, [ticker]);

  // ── Handlers ───────────────────────────────────────────────
  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    const cleaned = inputTicker.trim().toUpperCase();
    if (!cleaned) return;

    if (!ISIN_RE.test(cleaned)) {
      setTicker(cleaned);
      setInputTicker(cleaned);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/market-data?mode=search&q=${encodeURIComponent(cleaned)}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token") || ""}` },
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error || "ISIN lookup failed");

      const hit = (data.result || []).find((r) => r.type === "Common Stock") || data.result?.[0];
      if (!hit) throw new Error("No company found for that ISIN");

      setTicker(hit.symbol);
      setInputTicker(hit.symbol);
    } catch (err) {
      setError(err.message || "ISIN lookup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = (symbol) => {
    setInputTicker(symbol);
    setTicker(symbol);
  };

    const handleRegionChange = (event) => {
    const nextRegion = event.target.value;
    setMarketRegion(nextRegion);
    const code = MARKET_REGIONS[nextRegion].countryCode;
    setCountryCode(code);
    setAmCountry(code);
    localStorage.setItem("marketCountry", code);
    localStorage.setItem("marketAmCountry", code);

    // Reset selection immediately so UI doesn’t show previous region’s tickers
    setCompanies([]);
    setTicker("");
    setInputTicker("");
    setMarketData(null);
    setLivePrice(null);
    setError("");
  };

  const handleCompanyChange = (event) => {
    handleSelectPreset(event.target.value);
  };

  // ── Main Paid Dashboard ────────────────────────────────────
const price = livePrice ?? marketData?.priceAction?.current;
const change = marketData?.priceAction?.change;
const pct = marketData?.priceAction?.percentChange;
const isUp = Number(change) >= 0;
const companyCountry = marketData?.identity?.country;
const liveFeedSymbols = [ticker, "BINANCE:BTCUSDT", "IC MARKETS:1"];

return (
  <div className="min-h-screen bg-slate-50">
    {/* Header bar */}
    <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <BarChart3 className="w-5 h-5 text-blue-700" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900">
                Market Intelligence
              </h1>
              <p className="text-xs text-slate-500">
                EU-India Connect · {membershipPlan || "Professional"} member
              </p>
            </div>
          </div>

          {/* Search + presets */}
          <form onSubmit={handleSearchSubmit} className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={inputTicker}
                onChange={(e) => setInputTicker(e.target.value.toUpperCase())}
                placeholder="Ticker (e.g. AAPL)"
                className="pl-9 pr-3 py-2 w-36 sm:w-44 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium disabled:opacity-60"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Load"}
            </button>
            <button
              type="button"
              onClick={() => fetchMarketAnalytics(ticker)}
              disabled={loading}
              className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-600"
              title="Refresh"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </form>
        </div>

        {/* Market universe filters */}
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="sr-only" htmlFor="market-region">Market region</label>
          <select
            id="market-region"
            value={marketRegion}
            onChange={handleRegionChange}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {Object.entries(MARKET_REGIONS).map(([value, region]) => (
              <option key={value} value={value}>{region.label}</option>
            ))}
          </select>

          <label className="sr-only" htmlFor="market-company">Large-cap company</label>
          <select
            id="market-company"
            value={selectedCompany.symbol}
            onChange={handleCompanyChange}
            disabled={companiesLoading || companies.length === 0}
            className="min-w-64 px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {companies.map((company) => (
              <option key={company.symbol} value={company.symbol}>
                {company.symbol} · {company.name} · ${Number(company.marketCapitalization || 0).toLocaleString()}M
              </option>
            ))}
          </select>

          <span className="text-xs text-slate-500">
            {companiesLoading ? "Loading top companies..." : selectedCompany.isin ? (
              <>ISIN: <span className="font-mono text-slate-700">{selectedCompany.isin}</span></>
            ) : "Company data from Finnhub"}
          </span>
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Error */}
      {error && (
        <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm">Unable to load data</p>
            <p className="text-sm mt-0.5 opacity-90">{error}</p>
          </div>
        </div>
      )}

      {/* Loading skeleton */}
      {loading && !marketData && (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-xl bg-white border border-slate-200 animate-pulse" />
          ))}
        </div>
      )}

      {/* Main content */}
      {marketData && (
        <>
          {/* Price hero */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  {marketData.identity?.logo && (
                    <img
                      src={marketData.identity.logo}
                      alt=""
                      className="w-8 h-8 rounded object-contain"
                    />
                  )}
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {marketData.identity?.companyName || ticker}
                    </h2>
                    <p className="text-sm text-slate-500">
                      {ticker} · {marketData.identity?.exchange || "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span
                    className={`text-4xl font-bold tracking-tight transition-colors duration-300 ${
                      priceFlash === "up"
                        ? "text-emerald-600"
                        : priceFlash === "down"
                        ? "text-red-600"
                        : "text-slate-900"
                    }`}
                  >
                    {price != null ? `$${Number(price).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "—"}
                  </span>
                  {change != null && (
                    <span
                      className={`inline-flex items-center gap-1 text-sm font-medium ${
                        isUp ? "text-emerald-600" : "text-red-600"
                      }`}
                    >
                      {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {isUp ? "+" : ""}
                      {Number(change).toFixed(2)} ({isUp ? "+" : ""}
                      {Number(pct).toFixed(2)}%)
                      {marketData.identity?.companyName && companyCountry && (
                        <span className="ml-2 text-xs text-slate-500">
                          {marketData.identity.companyName}, {companyCountry}
                        </span>
                      )}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Radio
                    className={`w-3.5 h-3.5 ${
                      socketStatus === "Live Streaming" ? "text-emerald-500" : "text-slate-400"
                    }`}
                  />
                  {socketStatus}
                </span>
                {marketData.marketContext && (
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    {marketData.marketContext.isMarketOpen ? "Market Open" : "Market Closed"}
                  </span>
                )}
              </div>
            </div>

            {/* OHLC strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-slate-100">
              {[
                { label: "Open", value: marketData.priceAction?.open },
                { label: "High", value: marketData.priceAction?.high },
                { label: "Low", value: marketData.priceAction?.low },
                { label: "Prev Close", value: marketData.priceAction?.previousClose },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{item.label}</p>
                  <p className="text-sm font-medium text-slate-800 mt-0.5">
                    {item.value != null ? `$${Number(item.value).toFixed(2)}` : "—"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-sm p-5 mb-6 text-white">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <Radio className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold">Live market feed</h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Latest trades received from Finnhub WebSocket
                </p>
              </div>
              <span className={`text-xs font-medium ${socketStatus === "Live Streaming" ? "text-emerald-400" : "text-amber-300"}`}>
                {socketStatus}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {liveFeedSymbols.map((symbol) => {
                const trade = liveTrades[symbol];
                return (
                  <div key={symbol} className="rounded-xl bg-slate-800/80 border border-slate-700 px-4 py-3">
                    <p className="text-xs text-slate-400 truncate">{symbol}</p>
                    <p className="text-lg font-semibold mt-1">
                      {trade?.price != null ? trade.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "Waiting..."}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      {trade ? `Updated ${new Date(trade.timestamp).toLocaleTimeString()}` : "No trade received yet"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-5 overflow-x-auto pb-1">
            {[
              { id: "overview", label: "Overview", icon: Layers },
              { id: "fundamentals", label: "Fundamentals", icon: Landmark },
              { id: "calendars", label: "Calendars", icon: Calendar },
              { id: "governance", label: "Governance", icon: ShieldCheck },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  activeTab === tab.id
                    ? "bg-blue-700 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          {activeTab === "overview" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Identity */}
              <Card title="Company Identity" icon={Building2}>
                <Row label="Industry" value={marketData.identity?.industry} />
                <Row label="Country" value={marketData.identity?.country} />
                <Row
                  label="Market Cap"
                  value={
                    marketData.identity?.marketCap
                      ? `$${Number(marketData.identity.marketCap).toLocaleString()}M`
                      : null
                  }
                />
                {marketData.identity?.similarPeers?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100">
                    <p className="text-xs text-slate-500 mb-2">Peers</p>
                    <div className="flex flex-wrap gap-1.5">
                      {marketData.identity.similarPeers.map((p) => (
                        <button
                          key={p}
                          onClick={() => handleSelectPreset(p)}
                          className="px-2 py-0.5 text-xs rounded bg-slate-100 hover:bg-blue-50 text-slate-700"
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </Card>

              {/* Fundamentals snapshot */}
              <Card title="Key Ratios" icon={DollarSign}>
                <Row label="P/E (TTM)" value={marketData.fundamentals?.peRatio} />
                <Row label="EPS (TTM)" value={marketData.fundamentals?.eps} />
                <Row label="52W High" value={marketData.fundamentals?.fiftyTwoWeekHigh ? `$${Number(marketData.fundamentals.fiftyTwoWeekHigh).toFixed(2)}` : null} />
                <Row label="52W Low" value={marketData.fundamentals?.fiftyTwoWeekLow ? `$${Number(marketData.fundamentals.fiftyTwoWeekLow).toFixed(2)}` : null} />
                <Row label="Beta" value={marketData.fundamentals?.beta} />
              </Card>


              {/* Latest news */}
              <Card title="Recent Coverage" icon={FileText}>
                {(marketData.governanceAudit?.newsCoverage || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No recent news</p>
                ) : (
                  <ul className="space-y-3">
                    {marketData.governanceAudit.newsCoverage.slice(0, 4).map((n, i) => (
                      <li key={i}>
                        <a
                          href={n.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-slate-800 hover:text-blue-700 line-clamp-2 font-medium"
                        >
                          {n.headline}
                        </a>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {n.source} · {n.datetime ? new Date(n.datetime * 1000).toLocaleDateString() : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          )}

          {activeTab === "fundamentals" && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card title="Valuation & Performance" icon={Landmark}>
                <Row label="P/E Ratio (TTM)" value={marketData.fundamentals?.peRatio} />
                <Row label="EPS (TTM)" value={marketData.fundamentals?.eps} />
                <Row label="52-Week High" value={fmtPrice(marketData.fundamentals?.fiftyTwoWeekHigh)} />
                <Row label="52-Week Low" value={fmtPrice(marketData.fundamentals?.fiftyTwoWeekLow)} />
                <Row label="Beta" value={marketData.fundamentals?.beta} />
              </Card>
              <Card title="Analyst Consensus" icon={Award}>
                {(marketData.fundamentals?.recommendationConsensus || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No recent recommendations</p>
                ) : (
                  marketData.fundamentals.recommendationConsensus.map((r, i) => (
                    <div key={i} className="text-sm space-y-1">
                      <Row label="Period" value={r.period} />
                      <Row label="Strong Buy" value={r.strongBuy} />
                      <Row label="Buy" value={r.buy} />
                      <Row label="Hold" value={r.hold} />
                      <Row label="Sell" value={r.sell} />
                      <Row label="Strong Sell" value={r.strongSell} />
                    </div>
                  ))
                )}
              </Card>
            </div>
          )}

          {activeTab === "calendars" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <Card title="Earnings Surprises" icon={Calendar}>
                {(marketData.calendars?.quarterlySurprises || []).length === 0 ? (
                  <Empty />
                ) : (
                  <ul className="space-y-2 text-sm">
                    {marketData.calendars.quarterlySurprises.map((e, i) => (
                      <li key={i} className="flex justify-between gap-2">
                        <span className="text-slate-600">
                          {e.period || `${e.year} Q${e.quarter}`}
                        </span>
                        <span className={Number(e.surprisePercent) >= 0 ? "text-emerald-600" : "text-red-600"}>
                          {e.surprisePercent != null ? `${Number(e.surprisePercent).toFixed(1)}%` : "—"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card title="Upcoming Earnings" icon={Calendar}>
                {(marketData.calendars?.earningsAnnouncements || []).length === 0 ? (
                  <Empty />
                ) : (
                  <ul className="space-y-2 text-sm">
                    {marketData.calendars.earningsAnnouncements.map((e, i) => (
                      <li key={i}>
                        <span className="font-medium text-slate-800">{e.symbol}</span>
                        <span className="text-slate-500 ml-2">{e.date}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card title="Upcoming IPOs" icon={Zap}>
                {(marketData.calendars?.upcomingGlobalIpos || []).length === 0 ? (
                  <Empty />
                ) : (
                  <ul className="space-y-2 text-sm">
                    {marketData.calendars.upcomingGlobalIpos.map((ipo, i) => (
                      <li key={i}>
                        <span className="font-medium text-slate-800">{ipo.name || ipo.symbol}</span>
                        <span className="text-slate-500 ml-2">{ipo.date}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          )}

          {activeTab === "governance" && (
            <div className="grid gap-4 md:grid-cols-2">
              <Card title="Insider Activity" icon={UserCheck}>
                {(marketData.governanceAudit?.insiderActivity || []).length === 0 ? (
                  <Empty />
                ) : (
                  <ul className="space-y-3 text-sm">
                    {marketData.governanceAudit.insiderActivity.map((t, i) => (
                      <li key={i} className="flex justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-800">{t.name}</p>
                          <p className="text-xs text-slate-500">{t.transactionDate || t.filingDate}</p>
                        </div>
                        <span className="text-slate-700 shrink-0">
                          {t.share != null ? Number(t.share).toLocaleString() : "—"} sh
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
              <Card title="Recent SEC Filings" icon={FileText}>
                {(marketData.governanceAudit?.recentSecFilings || []).length === 0 ? (
                  <Empty />
                ) : (
                  <ul className="space-y-3 text-sm">
                    {marketData.governanceAudit.recentSecFilings.map((f, i) => (
                      <li key={i}>
                        <a
                          href={f.reportUrl || f.url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-slate-800 hover:text-blue-700"
                        >
                          {f.form || f.type || "Filing"} · {f.filedDate || f.acceptedDate}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          )}
        </>
      )}
    </div>
  </div>
);
}

// ── Small UI helpers ─────────────────────────────────────────
function Card({ title, icon: Icon, children }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-4">
        {Icon && <Icon className="w-4 h-4 text-blue-700" />}
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-3 py-1.5 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800 text-right">
        {value != null && value !== "" ? value : "—"}
      </span>
    </div>
  );
}

function Empty() {
  return <p className="text-sm text-slate-500">No data available</p>;
}

function fmtPrice(v) {
  if (v == null) return null;
  return `$${Number(v).toFixed(2)}`;
}