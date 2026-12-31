import React, { useState, useEffect, useRef } from 'react';
import SEO from '../common/SEO';

const MARKET_DASHBOARD_SELECTION_KEY = 'euIndiaMarketDashboardSelection';

function readMarketDashboardSelection() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(MARKET_DASHBOARD_SELECTION_KEY) || 'null');
    const validCountries = ['IN', 'DE', 'FR', 'GB', 'US', 'CH'];
    if (validCountries.includes(saved?.country) && typeof saved.ticker === 'string') return saved;
  } catch {
    return { country: 'IN', ticker: '' };
  }
  return { country: 'IN', ticker: '' };
}

// ?country=DE (from the homepage) opens that market; otherwise the last one viewed.
function readInitialSelection() {
  try {
    const country = (new URLSearchParams(window.location.search).get('country') || '').toUpperCase();
    const saved = readMarketDashboardSelection();
    if (['IN', 'DE', 'FR', 'GB', 'US', 'CH'].includes(country) && country !== saved.country) {
      saveMarketDashboardSelection(country, '');
      return { country, ticker: '' };
    }
    return saved;
  } catch {
    return readMarketDashboardSelection();
  }
}

function saveMarketDashboardSelection(country, ticker) {
  try {
    window.localStorage.setItem(MARKET_DASHBOARD_SELECTION_KEY, JSON.stringify({ country, ticker }));
  } catch {
    // Ignore unavailable browser storage and keep this session usable.
  }
}

const formatCompactNumber = (value) => (
  typeof value === 'number' && Number.isFinite(value)
    ? new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
    : '—'
);

const formatYear = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.getFullYear();
};

const formatMarketSession = (session, isMarketOpen) => {
  switch (String(session || '').toUpperCase()) {
    case 'REGULAR': return 'Market Open';
    case 'PRE':
    case 'PREPRE': return 'Pre-market';
    case 'POST':
    case 'POSTPOST': return 'After-hours';
    case 'CLOSED': return 'Market Closed';
    default: return isMarketOpen ? 'Market Open' : 'Market status unavailable';
  }
};

export default function DynamicMarketDashboard() {
  const [savedSelection] = useState(readInitialSelection);
  const [selectedCountry, setSelectedCountry] = useState(savedSelection.country);
  const [availableCompanies, setAvailableCompanies] = useState([]);
  const [selectedTicker, setSelectedTicker] = useState(savedSelection.ticker);
  const [marketData, setMarketData] = useState(null);

  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [error, setError] = useState(null);
  const restoringSavedTicker = useRef(Boolean(savedSelection.ticker));

  const selectTicker = (ticker) => {
    restoringSavedTicker.current = false;
    setSelectedTicker(ticker);
    saveMarketDashboardSelection(selectedCountry, ticker);
  };

  // ──────────────────────────────────────────────
  // 1. Load top companies when country changes
  // ──────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    async function loadCorridorCompanies() {
      setLoadingCompanies(true);
      setError(null);
      setAvailableCompanies([]);
      setMarketData(null);

      try {
        const res = await fetch(
          `/api/market-data?mode=top-companies&country=${selectedCountry}&limit=8`
        );
        const json = await res.json();

        if (cancelled) return;

        if (json?.companies?.length > 0) {
          setAvailableCompanies(json.companies);
          const saved = readMarketDashboardSelection();
          const hasSavedTicker = saved.country === selectedCountry && Boolean(saved.ticker);
          const ticker = hasSavedTicker
            ? saved.ticker
            : json.companies[0].symbol;
          restoringSavedTicker.current = hasSavedTicker;
          setSelectedTicker(ticker);
          saveMarketDashboardSelection(selectedCountry, ticker);
        } else {
          setError(json?.message || 'No companies found for this region.');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Company lookup failed:', err);
          setError('Could not load company list.');
        }
      } finally {
        if (!cancelled) setLoadingCompanies(false);
      }
    }

    loadCorridorCompanies();
    return () => { cancelled = true; };
  }, [selectedCountry]);

  // ──────────────────────────────────────────────
  // 2. Load full market analytics when ticker changes
  // ──────────────────────────────────────────────
  useEffect(() => {
    if (!selectedTicker || loadingCompanies || availableCompanies.length === 0) return;

    let cancelled = false;

    async function loadMarketAnalytics() {
      setLoadingAnalytics(true);
      setError(null);

      const targetedSymbol = selectedTicker.trim().toUpperCase();
      const restoreRegionalDefault = () => {
        const fallbackTicker = availableCompanies[0]?.symbol;
        const isUnavailableSavedPeer = restoringSavedTicker.current
          && !availableCompanies.some((company) => company.symbol === targetedSymbol);

        if (!isUnavailableSavedPeer || !fallbackTicker) return false;

        restoringSavedTicker.current = false;
        setMarketData(null);
        setError(null);
        setSelectedTicker(fallbackTicker);
        saveMarketDashboardSelection(selectedCountry, fallbackTicker);
        return true;
      };

      try {

        const res = await fetch(
          `/api/market-data?symbol=${encodeURIComponent(targetedSymbol)}&country=${selectedCountry}`
        );

        const rawText = await res.text();
        let data;

        try {
          data = JSON.parse(rawText);
        } catch {
          throw new Error('Server returned invalid JSON');
        }

        if (cancelled) return;

        if (data?.success) {
          restoringSavedTicker.current = false;
          setMarketData(data);
        } else {
          if (!restoreRegionalDefault()) {
            setError(data?.message || 'Failed to retrieve market data.');
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Market analytics failed:', err);
          if (!restoreRegionalDefault()) {
            setError(err.message || 'Error loading market indicators.');
          }
        }
      } finally {
        if (!cancelled) setLoadingAnalytics(false);
      }
    }

    loadMarketAnalytics();
    return () => { cancelled = true; };
  }, [selectedTicker, selectedCountry, loadingCompanies, availableCompanies]);

  const isLoading = loadingCompanies || loadingAnalytics;
  const companyName = marketData?.identity?.companyName || selectedTicker;
  const annualHistory = marketData?.fundamentals?.annualHistory || [];
  const similarPeers = marketData?.identity?.similarPeers || [];
  const industryCompanies = marketData
    ? [
      { symbol: marketData.ticker, name: marketData.identity?.companyName || marketData.ticker },
      ...similarPeers,
    ]
    : [];
  const industrySymbols = new Set(industryCompanies.map((company) => company.symbol));
  const analystResearch = marketData?.analystResearch || {};
  const companySnapshot = analystResearch.companySnapshot;
  const snapshotMetrics = companySnapshot?.company
    ? Object.entries(companySnapshot.company).filter(([, value]) => typeof value === 'number')
    : [];

  return (
    <div className="dashboard-controls" style={{ padding: '20px', background: '#f5f7fb', borderRadius: '8px' }}>
      <SEO
        title="EU–India market dashboard"
        description="Share prices and company fundamentals for listed companies in India, Germany, France, the UK, the US and Switzerland."
        canonical="https://euindiaconnect.com/tools/markets"
      />
      <h1>🇪🇺 🇮🇳 EU-India Trade Corridor Dashboard</h1>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 4 }}>
            Region Hub
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => {
              const country = e.target.value;
              setSelectedCountry(country);
              restoringSavedTicker.current = false;
              setSelectedTicker('');
              setAvailableCompanies([]);
              setMarketData(null);
              saveMarketDashboardSelection(country, '');
            }}
            disabled={loadingCompanies}
            style={{ padding: '8px', minWidth: '180px' }}
          >
            <option value="IN">🇮🇳 India (NSE)</option>
            <option value="DE">🇩🇪 Germany (XETRA)</option>
            <option value="FR">🇫🇷 France (Euronext Paris)</option>
            <option value="GB">🇬🇧 United Kingdom (LSE)</option>
            <option value="US">🇺🇸 United States (NYSE/NASDAQ)</option>
            <option value="CH">🇨🇭 Switzerland (SIX)</option>
            <option value="DN">🇩🇰 Denmark (OMX)</option>
            <option value="SW">🇸🇪 Sweden (OMX)</option>
            <option value="NO">🇳🇴 Norway (Oslo Børs)</option>
            <option value="NL">🇳🇱 Netherlands (Euronext Amsterdam)</option>
            <option value="BE">🇧🇪 Belgium (Euronext Brussels)</option>
            <option value="ES">🇪🇸 Spain (BME)</option>
            <option value="IT">🇮🇹 Italy (Borsa Italiana)</option>
            <option value="AT">🇦🇹 Austria (Wiener Börse)</option>
            <option value="FI">🇫🇮 Finland (OMX)</option>
            <option value="PT">🇵🇹 Portugal (Euronext Lisbon)</option>w j
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 4 }}>
            Active Asset
          </label>
          <select
            value={selectedTicker}
            onChange={(e) => selectTicker(e.target.value)}
            disabled={availableCompanies.length === 0 || loadingCompanies}
            style={{ padding: '8px', minWidth: '260px' }}
          >
            {availableCompanies.length === 0 && industryCompanies.length === 0 && (
              <option value="">Loading companies…</option>
            )}
            {industryCompanies.length > 0 && (
              <optgroup label={`Industry: ${marketData.identity?.industry || 'Related companies'}`}>
                {industryCompanies.map((company) => (
                  <option key={company.symbol} value={company.symbol}>
                    {company.name} ({company.symbol})
                  </option>
                ))}
              </optgroup>
            )}
            <optgroup label="All regional companies">
              {availableCompanies.filter((company) => !industrySymbols.has(company.symbol)).map((company) => (
                <option key={company.symbol} value={company.symbol}>
                  {company.name} ({company.symbol})
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      {/* Status messages */}
      {isLoading && (
        <p style={{ color: '#0066cc', fontWeight: 500 }}>
          {loadingCompanies ? 'Loading companies…' : 'Hydrating market indicators…'}
        </p>
      )}

      {error && (
        <p style={{ color: '#cc0000', marginTop: 8 }}>
          ⚠️ {error}
        </p>
      )}

      {/* Main analytics panel */}
      {marketData && !loadingCompanies && (marketData.ticker === selectedTicker || loadingAnalytics) && (
        <div
          className="analytics-fragment-wrapper"
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#fff',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <div
              role="img"
              aria-label={`${companyName} logo`}
              style={{
                position: 'relative',
                display: 'grid',
                placeItems: 'center',
                flex: '0 0 48px',
                width: 48,
                height: 48,
                overflow: 'hidden',
                border: '1px solid #e0e0e0',
                borderRadius: 8,
                background: '#f5f7fb',
                color: '#333',
                fontWeight: 700,
              }}
            >
              <span>{companyName.trim().charAt(0).toUpperCase()}</span>
              {marketData.identity?.logo && (
                <img
                  src={marketData.identity.logo}
                  alt=""
                  onError={(event) => { event.currentTarget.style.display = 'none'; }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    background: '#fff',
                  }}
                />
              )}
            </div>
            <h3 style={{ margin: 0 }}>{companyName}</h3>
          </div>
          <p style={{ color: '#555', marginBottom: 16 }}>
            <strong>Exchange:</strong> {marketData.identity?.exchange || '—'} ·{' '}
            <strong>Sector:</strong> {marketData.identity?.sector || '—'} ·{' '}
            <strong>Industry:</strong> {marketData.identity?.industry || '—'} ·{' '}
            <strong>Country:</strong> {marketData.identity?.country || '—'}
          </p>

          <section style={{ marginBottom: 20 }}>
            <h4 style={{ marginBottom: 8 }}>Related companies in {marketData.identity?.industry || 'this industry'}</h4>
            {similarPeers.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 8 }}>
                {similarPeers.map((peer) => (
                  <button
                    type="button"
                    key={peer.symbol}
                    onClick={() => selectTicker(peer.symbol)}
                    aria-pressed={selectedTicker === peer.symbol}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, padding: 10, border: '1px solid #ddd', borderRadius: 4, background: selectedTicker === peer.symbol ? '#e8f2ff' : '#fff', textAlign: 'left', cursor: 'pointer' }}
                  >
                    <span aria-hidden="true" style={{ position: 'relative', display: 'grid', placeItems: 'center', flex: '0 0 34px', width: 34, height: 34, overflow: 'hidden', border: '1px solid #ddd', borderRadius: 4, color: '#333', fontWeight: 700 }}>
                      {(peer.name || peer.symbol).charAt(0).toUpperCase()}
                      {peer.logo && (
                        <img
                          src={peer.logo}
                          alt=""
                          onError={(event) => { event.currentTarget.style.display = 'none'; }}
                          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', background: '#fff' }}
                        />
                      )}
                    </span>
                    <span style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block' }}>{peer.name || peer.symbol}</strong>
                      <small style={{ color: '#666' }}>{peer.symbol}</small>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, color: '#777' }}>No curated same-industry peers are available for this symbol.</p>
            )}
          </section>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Price Action */}
            <div style={{ border: '1px solid #eee', borderRadius: 6, padding: 16 }}>
              <h4 style={{ marginTop: 0 }}>📈 Live Price Action</h4>
              <p>
                <strong>Current:</strong>{' '}
                {marketData.priceAction?.current != null
                  ? `${marketData.priceAction.current} ${marketData.priceAction.currency || ''}`.trim()
                  : 'N/A'}
              </p>
              <p>
                <strong>Change:</strong>{' '}
                <span
                  style={{
                    color:
                      (marketData.priceAction?.change ?? 0) >= 0 ? '#0a7a0a' : '#c00',
                    fontWeight: 600,
                  }}
                >
                  {marketData.priceAction?.change ?? '—'}{' '}
                  ({marketData.priceAction?.percentChange != null
                    ? `${marketData.priceAction.percentChange.toFixed(2)}%`
                    : '—'})
                </span>
              </p>
              <p>
                <strong>Day Range:</strong>{' '}
                {marketData.priceAction?.low ?? '—'} – {marketData.priceAction?.high ?? '—'}
              </p>
              <p>
                <strong>Market status:</strong>{' '}
                {formatMarketSession(
                  marketData.marketContext?.currentSession,
                  marketData.marketContext?.isMarketOpen
                )}
              </p>
            </div>

            {/* Fundamentals */}
            <div style={{ border: '1px solid #eee', borderRadius: 6, padding: 16 }}>
              <h4 style={{ marginTop: 0 }}>📊 Fundamentals</h4>
              <p>
                <strong>Trailing P/E:</strong>{' '}
                {marketData.fundamentals?.peRatio ?? 'N/A'}
              </p>
              <p>
                <strong>Trailing EPS:</strong>{' '}
                {marketData.fundamentals?.eps ?? 'N/A'}
              </p>
              <p>
                <strong>52-Week Range:</strong>{' '}
                {marketData.fundamentals?.fiftyTwoWeekLow ?? '—'} –{' '}
                {marketData.fundamentals?.fiftyTwoWeekHigh ?? '—'}
              </p>
              <p>
                <strong>Beta:</strong>{' '}
                {marketData.fundamentals?.beta ?? 'N/A'}
              </p>
            </div>
          </div>

          {/* Annual Financial History */}
          <section style={{ marginTop: 24 }}>
            <h4>Annual Financial History</h4>
            {annualHistory.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: 8, borderBottom: '1px solid #ddd' }}>Year</th>
                      <th style={{ padding: 8, borderBottom: '1px solid #ddd' }}>Revenue</th>
                      <th style={{ padding: 8, borderBottom: '1px solid #ddd' }}>Operating income</th>
                      <th style={{ padding: 8, borderBottom: '1px solid #ddd' }}>Net income</th>
                      <th style={{ padding: 8, borderBottom: '1px solid #ddd' }}>Diluted EPS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {annualHistory.map((entry, index) => (
                      <tr key={entry.date || index}>
                        <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{formatYear(entry.date)}</td>
                        <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{formatCompactNumber(entry.annualTotalRevenue)}</td>
                        <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{formatCompactNumber(entry.annualOperatingIncome)}</td>
                        <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{formatCompactNumber(entry.annualNetIncome)}</td>
                        <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                          {typeof entry.annualDilutedEPS === 'number' ? entry.annualDilutedEPS.toFixed(2) : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ color: '#888' }}>Annual financial history is unavailable for this symbol.</p>
            )}
          </section>

          {/* Analyst Research */}
          <section style={{ marginTop: 24, borderTop: '1px solid #eee', paddingTop: 16 }}>
            <h4 style={{ marginTop: 0 }}>Analyst Research</h4>
            {analystResearch.recommendation && (
              <p>
                <strong>Rating:</strong> {analystResearch.recommendation.rating || '—'}
                {analystResearch.recommendation.targetPrice != null && (
                  <> · <strong>Target:</strong> {formatCompactNumber(analystResearch.recommendation.targetPrice)} {marketData.priceAction?.currency || ''}</>
                )}
                {analystResearch.recommendation.provider && ` · ${analystResearch.recommendation.provider}`}
              </p>
            )}

            {analystResearch.reports?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <strong>Recent reports</strong>
                <ul style={{ paddingLeft: 20 }}>
                  {analystResearch.reports.map((report, index) => (
                    <li key={report.id || index} style={{ marginTop: 6 }}>
                      {report.reportTitle || report.title || 'Research report'}
                      {report.provider && ` · ${report.provider}`}
                      {report.investmentRating && ` · ${report.investmentRating}`}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analystResearch.significantDevelopments?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <strong>Significant developments</strong>
                <ul style={{ paddingLeft: 20 }}>
                  {analystResearch.significantDevelopments.map((development, index) => (
                    <li key={`${development.date || 'development'}-${index}`} style={{ marginTop: 6 }}>
                      {formatYear(development.date)} · {development.headline || 'Market update'}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {snapshotMetrics.length > 0 && (
              <div>
                <strong>Company snapshot</strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8, marginTop: 8 }}>
                  {snapshotMetrics.map(([metric, score]) => (
                    <div key={metric} style={{ padding: 8, background: '#f5f7fb', borderRadius: 4 }}>
                      <span>{metric.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase())}</span>
                      <strong style={{ display: 'block' }}>
                        {score.toFixed(1)}
                        {typeof companySnapshot.sector?.[metric] === 'number' && ` · Sector ${companySnapshot.sector[metric].toFixed(1)}`}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!analystResearch.recommendation
              && !analystResearch.reports?.length
              && !analystResearch.significantDevelopments?.length
              && snapshotMetrics.length === 0 && (
                <p style={{ color: '#888', marginBottom: 0 }}>Analyst research is unavailable for this symbol.</p>
              )}
          </section>

          {/* Governance / News */}
          <div style={{ marginTop: 24, borderTop: '1px solid #eee', paddingTop: 16 }}>
            <h4 style={{ marginTop: 0 }}>🛡️ Governance & Monitor Logs</h4>

            {marketData.governanceAudit?.newsCoverage?.length > 0 ? (
              <ul style={{ paddingLeft: 20, margin: 0 }}>
                {marketData.governanceAudit.newsCoverage.slice(0, 4).map((item, i) => (
                  <li key={i} style={{ marginBottom: 8 }}>
                    <strong>{item.title}</strong>
                    <small style={{ color: '#666', marginLeft: 6 }}>— {item.source}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: '#888', margin: 0 }}>
                No bilateral tracking indicators for this session.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}