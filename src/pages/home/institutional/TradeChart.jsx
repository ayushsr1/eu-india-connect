import { useState } from "react";
import { goodsTradeSeries, goodsTradeSource } from "../../../content/trade-and-economy/eu-india-trade/goodsTradeSeries";

const W = 640;
const H = 300;
const PAD = { top: 16, right: 150, bottom: 30, left: 36 };
const MAX = 80; // € billion
const TICKS = [0, 20, 40, 60, 80];

const LINES = [
  { key: "imports", label: "Imports from India", color: "#E9780E" },
  { key: "exports", label: "Exports to India", color: "#17368A" },
];

const bn = (m) => m / 1000;
const x = (idx) => PAD.left + (idx / (goodsTradeSeries.length - 1)) * (W - PAD.left - PAD.right);
const y = (v) => PAD.top + (1 - v / MAX) * (H - PAD.top - PAD.bottom);
const path = (key) => goodsTradeSeries.map((d, idx) => `${idx ? "L" : "M"}${x(idx).toFixed(1)},${y(bn(d[key])).toFixed(1)}`).join("");
const area = (key) => `${path(key)}L${x(goodsTradeSeries.length - 1).toFixed(1)},${y(0).toFixed(1)}L${x(0).toFixed(1)},${y(0).toFixed(1)}Z`;

export default function TradeChart() {
  const [hover, setHover] = useState(null);
  const last = goodsTradeSeries.length - 1;
  const shown = hover ?? last;
  const d = goodsTradeSeries[shown];

  const onMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    const idx = Math.round(((px - PAD.left) / (W - PAD.left - PAD.right)) * last);
    setHover(Math.max(0, Math.min(last, idx)));
  };

  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-[15px] font-semibold text-ink">EU goods trade with India, € billion</span>
        <span className="meta tabular">
          {d.year}: imports <b className="text-ink">{bn(d.imports).toFixed(1)}</b> · exports <b className="text-ink">{bn(d.exports).toFixed(1)}</b>
        </span>
      </figcaption>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 w-full touch-none"
        role="img"
        aria-label={`EU imports from India rose from €${bn(goodsTradeSeries[0].imports).toFixed(1)} billion in ${goodsTradeSeries[0].year} to €${bn(goodsTradeSeries[last].imports).toFixed(1)} billion in ${goodsTradeSeries[last].year}; EU exports to India rose from €${bn(goodsTradeSeries[0].exports).toFixed(1)} billion to €${bn(goodsTradeSeries[last].exports).toFixed(1)} billion.`}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          {LINES.map((l) => (
            <linearGradient key={l.key} id={`tc-${l.key}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={l.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={l.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {TICKS.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke={t ? "#E9EDF4" : "#94A0B8"} strokeWidth={t ? 1 : 1.2} />
            <text x={PAD.left - 8} y={y(t) + 4} textAnchor="end" className="fill-ink-500 text-[11px]">
              {t}
            </text>
          </g>
        ))}
        {goodsTradeSeries.map((p, idx) =>
          idx % 2 === 0 ? (
            <text key={p.year} x={x(idx)} y={H - 8} textAnchor="middle" className="fill-ink-500 text-[11px]">
              {p.year}
            </text>
          ) : null,
        )}

        {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={PAD.top} y2={y(0)} stroke="#94A0B8" strokeDasharray="3 3" />}

        {LINES.map((l) => (
          <g key={l.key}>
            <path d={area(l.key)} fill={`url(#tc-${l.key})`} />
            <path d={path(l.key)} fill="none" stroke={l.color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={x(shown)} cy={y(bn(d[l.key]))} r="4" fill={l.color} stroke="#fff" strokeWidth="1.5" />
            <text x={x(last) + 10} y={y(bn(goodsTradeSeries[last][l.key])) + 4} className="text-[12px] font-semibold" fill={l.color}>
              {l.label}
            </text>
          </g>
        ))}
      </svg>

      <p className="meta mt-2">Source: {goodsTradeSource}.</p>
    </figure>
  );
}
