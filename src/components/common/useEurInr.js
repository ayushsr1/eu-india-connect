import { useEffect, useState } from "react";

// EUR -> INR reference rates published by the ECB, via the free Frankfurter API (no key, CORS enabled).
const API = "https://api.frankfurter.dev/v1";
const CACHE_KEY = "eic:fx:eurinr:v1";
const CACHE_MS = 60 * 60 * 1000;

const iso = (d) => d.toISOString().slice(0, 10);

async function loadSeries() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.series;
  } catch {
    // ignore unreadable cache
  }

  const end = new Date();
  const start = new Date(end.getTime() - 45 * 24 * 60 * 60 * 1000);
  const res = await fetch(`${API}/${iso(start)}..${iso(end)}?base=EUR&symbols=INR`);
  if (!res.ok) throw new Error(`Frankfurter ${res.status}`);

  const json = await res.json();
  const series = Object.entries(json.rates || {})
    .map(([date, v]) => ({ date, rate: v.INR }))
    .filter((p) => typeof p.rate === "number")
    .sort((a, b) => a.date.localeCompare(b.date));

  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), series }));
  } catch {
    // storage may be unavailable
  }
  return series;
}

/** Returns { series, latest, previous, change, changePct } or null while loading / on failure. */
export default function useEurInr() {
  const [state, setState] = useState(null);

  useEffect(() => {
    let alive = true;
    loadSeries()
      .then((series) => {
        if (!alive || series.length < 2) return;
        const latest = series[series.length - 1];
        const previous = series[series.length - 2];
        const change = latest.rate - previous.rate;
        setState({ series, latest, previous, change, changePct: (change / previous.rate) * 100 });
      })
      .catch(() => {
        // No data means no ticker. We never show invented numbers.
      });
    return () => {
      alive = false;
    };
  }, []);

  return state;
}
