// api/_lib/yahoo.js
import YahooFinance from 'yahoo-finance2';

// Single shared instance (important for connection reuse / crumb handling)
const yahooFinance = new YahooFinance();

/**
 * Safe dynamic wrapper around yahoo-finance2
 * @param {'quote'|'quoteSummary'|'search'|'chart'|'historical'|'options'|'screener'|'trendingSymbols'|'fundamentalsTimeSeries'|'recommendationsBySymbol'|'insights'} method
 * @param {string|string[]} tickerOrQuery
 * @param {object} [options={}]
 * @returns {Promise<any|null>}
 */
export async function yf(method, tickerOrQuery, options = {}, moduleOptions = {}) {
  try {
    switch (method) {
      case 'quote':
        return await yahooFinance.quote(tickerOrQuery, options);

      case 'quoteSummary':
        return await yahooFinance.quoteSummary(tickerOrQuery, options, moduleOptions);

      case 'search':
        return await yahooFinance.search(tickerOrQuery, options);

      case 'chart':
        return await yahooFinance.chart(tickerOrQuery, options);

      case 'historical':
        return await yahooFinance.historical(tickerOrQuery, options);

      case 'options':
        return await yahooFinance.options(tickerOrQuery, options);

      case 'screener':
        if (typeof tickerOrQuery === 'string') {
          return await yahooFinance.screener(tickerOrQuery, options);
          }
          return await yahooFinance.screener(options || tickerOrQuery);

      case 'trendingSymbols':
        return await yahooFinance.trendingSymbols(tickerOrQuery, options);

      case 'fundamentalsTimeSeries':
        return await yahooFinance.fundamentalsTimeSeries(tickerOrQuery, options);

      case 'recommendationsBySymbol':
        return await yahooFinance.recommendationsBySymbol(tickerOrQuery, options);

      case 'insights':
        return await yahooFinance.insights(tickerOrQuery, options);

      default:
        console.warn(`yf(): unsupported method "${method}"`);
        return null;
    }
  } catch (err) {
    // Never crash the pipeline – just log and return null
    console.warn(
      `Yahoo Finance [${method}] failed for "${tickerOrQuery}":`,
      err.message || err
    );
    return null;
  }
}

// Date helpers (kept exactly as you had them)
export const todayISO = () => new Date().toISOString().slice(0, 10);

export const daysAgoISO = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

export const daysAheadISO = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};