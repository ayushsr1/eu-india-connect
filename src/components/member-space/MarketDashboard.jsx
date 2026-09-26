import React, { useState, useEffect } from 'react';

// 🌐 Smart ticker normalizer for the EU-India Corridor
const getDynamicTicker = (ticker, country) => {
  if (!ticker) return '';
  const clean = ticker.trim().toUpperCase();

  // If the symbol already has an exchange suffix, leave it alone
  if (clean.includes('.')) return clean;

  switch (country) {
    case 'IN': return `${clean}.NS`;
    case 'DE': return `${clean}.DE`;
    case 'FR': return `${clean}.PA`;
    case 'GB': return `${clean}.L`;
    case 'CH': return `${clean}.SW`;
    default:   return clean; // US and others stay raw
  }
};

export default function DynamicMarketDashboard() {
  const [selectedCountry, setSelectedCountry] = useState('IN');
  const [availableCompanies, setAvailableCompanies] = useState([]);
  const [selectedTicker, setSelectedTicker] = useState('');
  const [marketData, setMarketData] = useState(null);

  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);
  const [error, setError] = useState(null);

  // ──────────────────────────────────────────────
  // 1. Load top companies when country changes
  // ──────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    async function loadCorridorCompanies() {
      setLoadingCompanies(true);
      setError(null);
      setAvailableCompanies([]);
      setSelectedTicker('');
      setMarketData(null);

      try {
        const res = await fetch(
          `/api/market-data?mode=top-companies&country=${selectedCountry}&limit=8`
        );
        const json = await res.json();

        if (cancelled) return;

        if (json?.companies?.length > 0) {
          setAvailableCompanies(json.companies);
          // Auto-select first company
          setSelectedTicker(json.companies[0].symbol);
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
    if (!selectedTicker) return;

    let cancelled = false;

    async function loadMarketAnalytics() {
      setLoadingAnalytics(true);
      setError(null);
      setMarketData(null);

      try {
        // We already get fully-qualified symbols from the backend (e.g. RELIANCE.NS)
        // but we still run the helper as a safety net
        const targetedSymbol = getDynamicTicker(selectedTicker, selectedCountry);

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
          setMarketData(data);
        } else {
          setError(data?.message || 'Failed to retrieve market data.');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Market analytics failed:', err);
          setError(err.message || 'Error loading market indicators.');
        }
      } finally {
        if (!cancelled) setLoadingAnalytics(false);
      }
    }

    loadMarketAnalytics();
    return () => { cancelled = true; };
  }, [selectedTicker, selectedCountry]);

  const isLoading = loadingCompanies || loadingAnalytics;
  const companyName = marketData?.identity?.companyName || selectedTicker;

  return (
    <div className="dashboard-controls" style={{ padding: '20px', background: '#f5f7fb', borderRadius: '8px' }}>
      <h2>🇪🇺 🇮🇳 EU-India Trade Corridor Dashboard</h2>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 4 }}>
            Region Hub
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            disabled={loadingCompanies}
            style={{ padding: '8px', minWidth: '180px' }}
          >
            <option value="IN">🇮🇳 India (NSE)</option>
            <option value="DE">🇩🇪 Germany (XETRA)</option>
            <option value="FR">🇫🇷 France (Euronext Paris)</option>
            <option value="GB">🇬🇧 United Kingdom (LSE)</option>
            <option value="US">🇺🇸 United States (NYSE/NASDAQ)</option>
            <option value="CH">🇨🇭 Switzerland (SIX)</option>
          </select>
        </div>

        <div>
          <label style={{ fontWeight: 'bold', display: 'block', marginBottom: 4 }}>
            Active Asset
          </label>
          <select
            value={selectedTicker}
            onChange={(e) => setSelectedTicker(e.target.value)}
            disabled={availableCompanies.length === 0 || loadingCompanies}
            style={{ padding: '8px', minWidth: '260px' }}
          >
            {availableCompanies.length === 0 && (
              <option value="">Loading companies…</option>
            )}
            {availableCompanies.map((c) => (
              <option key={c.symbol} value={c.symbol}>
                {c.name} ({c.symbol})
              </option>
            ))}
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
      {marketData && !isLoading && (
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
            <strong>Industry:</strong> {marketData.identity?.industry || '—'} ·{' '}
            <strong>Country:</strong> {marketData.identity?.country || '—'}
          </p>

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
                <strong>Session:</strong>{' '}
                {marketData.marketContext?.currentSession || 'UNKNOWN'}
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