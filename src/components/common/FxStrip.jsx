import useEurInr from "./useEurInr";

export function Sparkline({ series, width = 120, height = 32, className = "" }) {
  if (!series || series.length < 2) return null;
  const values = series.map((p) => p.rate);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const step = width / (values.length - 1);
  const points = values
    .map((v, i) => `${(i * step).toFixed(1)},${(height - 2 - ((v - min) / span) * (height - 4)).toFixed(1)}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className={className} aria-hidden="true">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

const formatDate = (d) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** Compact one-line strip for the utility bar. */
export function FxStrip({ className = "" }) {
  const fx = useEurInr();
  if (!fx) return <span className={className} aria-hidden="true" />;

  const up = fx.change >= 0;
  return (
    <span className={`inline-flex items-center gap-2 tabular ${className}`} title="ECB reference rate via Frankfurter">
      <span className="text-white/60">EUR/INR</span>
      <span className="font-semibold text-white">{fx.latest.rate.toFixed(2)}</span>
      <span className={`rounded-full px-1.5 ${up ? "bg-emerald-400/15 text-emerald-300" : "bg-saffron-400/15 text-saffron-300"}`}>
        {up ? "▲" : "▼"} {Math.abs(fx.changePct).toFixed(2)}%
      </span>
      <span className="hidden text-white/45 sm:inline">ECB · {formatDate(fx.latest.date)}</span>
    </span>
  );
}
