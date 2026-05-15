"use client";
import { useEffect, useRef, useState } from "react";
import { csrFocusAreas } from "../../../../content/trade-and-economy/investment-flows/keySectors";

const SECTOR_COLORS = ["#EA580C", "#f59e0b", "#fdba74", "#1a1a2e", "#2d2d44", "#0f766e"];
// --- CSR Sub-components ---
function ArcRing({ pct, color, size = 64, r = 26, strokeWidth = 5, animated }) {
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  const fill = (pct / 100) * circ;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke="currentColor" strokeWidth={strokeWidth}
        className="text-slate-100"
      />
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={animated ? circ - fill : circ}
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{
          transition: "stroke-dashoffset 1s cubic-bezier(.4,0,.2,1)",
        }}
      />
      <text
        x={cx} y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={size > 56 ? 14 : 12}
        fontWeight="700"
        fill="currentColor"
        className="text-slate-900"
      >
        {pct}%
      </text>
    </svg>
  );
}

function CSRCard({ d, idx, isFirst, animated }) {
  return (
    <div
      className="group flex items-center gap-5 p-5 bg-white border border-border rounded-2xl transition-all duration-300 hover:border-slate-300 hover:shadow-md"
      style={{
        opacity: animated ? 1 : 0,
        transform: animated ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.4s ease ${idx * 0.08}s, transform 0.4s ease ${idx * 0.08}s`,
      }}
    >
      <div className="flex-shrink-0">
        <ArcRing
          pct={d.pct}
          color={d.color}
          size={isFirst ? 68 : 56}
          r={isFirst ? 28 : 22}
          strokeWidth={isFirst ? 5 : 4}
          animated={animated}
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-slate-900 mb-1 uppercase tracking-tight">{d.name}</p>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{d.desc}</p>

        <div className="flex items-center gap-2 mt-3">
          <div className="flex-1 h-[4px] bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                backgroundColor: d.color,
                width: animated ? `${d.pct}%` : "0%",
                transitionDelay: `${idx * 0.1}s`
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KeySectors() {
  const [animated, setAnimated] = useState(false);
  const csrRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (csrRef.current) observer.observe(csrRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full h-full">

      {/* 3. CSR Focus Areas Section */}
      <div className=" border-t border-slate-100" ref={csrRef}>
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            CSR Priorities · EU Firms in India
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
            Focus <span className="text-secondary">Areas</span> of Investment
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Where EU businesses direct their CSR spend — from workforce development
            to sustainability and social equity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {csrFocusAreas.map((d, i) => (
            <div key={i} className={i === 0 ? "md:col-span-2" : ""}>
              <CSRCard d={d} idx={i} isFirst={i === 0} animated={animated} />
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-orange-50/50 border-l-4 border-secondary rounded-r-3xl">
          <p className="text-[13px] leading-relaxed text-slate-600">
            <span className="font-bold text-slate-900">Strategic Insight: </span>
            While rural development leads at 37%, a substantial 31% of firms now
            explicitly prioritise gender equality — signalling a meaningful shift
            toward integrating social inclusion into mainstream CSR agendas.
          </p>
        </div>
      </div>
    </div>
  );
}