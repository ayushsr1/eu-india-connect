const BASE = "https://finnhub.io/api/v1";
const TOKEN = process.env.FINNHUB_API_KEY;

export async function fh(path, timeoutMs = 8000) {
  if (!TOKEN) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const url = `${BASE}${path}${path.includes("?") ? "&" : "?"}token=${TOKEN}`;
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.warn(`Finnhub ${res.status} on ${path}`);
      return null;
    }
    return await res.json();
  } catch (e) {
    console.warn('Finnhub fetch failed:', path, e.message);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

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