import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import {
  riMeta,
  riHeadlineStats,
  mscaEntry,
  horizonEntry,
  jointRDEntry,
  criticalTechEntry,
} from "../../content/talent-and-innovation/research-and-innovation/researchInnovation";

// ─── Badge colour map (Orange/Blue theme) ────────────────────────────────────
const BADGE = {
  "badge-msca":    "bg-green-50 text-green-700 border border-green-100",
  "badge-horizon": "bg-blue-50 text-blue-700 border border-blue-100",
  "badge-joint":   "bg-orange-50 text-orange-700 border border-orange-100",
  "badge-ai":      "bg-purple-50 text-purple-700 border border-purple-100",
};

// ─── Sub-components ──────────────────────────────────────────────────────────
function Mono({ children, className = "" }) {
  return (
    <span className={`font-mono ${className}`}>
      {children}
    </span>
  );
}

function BarChart({ bars, delayOffset = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => {
      ref.current?.querySelectorAll("[data-pct]").forEach((el, i) => {
        setTimeout(() => { el.style.width = el.dataset.pct + "%"; }, i * 60);
      });
    }, 600 + delayOffset);
    return () => clearTimeout(t);
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-2">
      {bars.map((b, i) => (
        <div key={i} className="grid items-center gap-3" style={{ gridTemplateColumns: "180px 1fr 52px" }}>
          <Mono className="text-[10px] tracking-wide text-gray-700 truncate">
            {b.label}
          </Mono>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              data-pct={b.pct}
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{ width: "0%", background: b.color }}
            />
          </div>
          <Mono className="text-[10px] font-bold text-gray-800 text-right">
            {b.valueLabel ?? `${b.pct}%`}
          </Mono>
        </div>
      ))}
    </div>
  );
}

function Entry({ entry, instrument, delayOffset = 0 }) {
  return (
    <div className="grid border-b border-gray-100" style={{ gridTemplateColumns: "56px 1fr" }}>

      {/* Gutter */}
      <div className="border-r border-gray-100 flex flex-col items-center pt-7 gap-2 bg-gray-50">
        <Mono className="text-[9px] tracking-wider text-orange-400 rotate-90 origin-center whitespace-nowrap">
          {entry.num}
        </Mono>
        <div className="flex-1 w-px bg-gray-200" />
      </div>

      {/* Body */}
      <div>
        {/* Top row */}
        <div
          className="grid items-start gap-4 px-6 py-7 border-b border-gray-100"
          style={{ gridTemplateColumns: "1fr auto" }}
        >
          <div>
            <h3 className="text-lg md:text-xl font-bold tracking-tight leading-snug text-gray-800 mb-2">
              {entry.title}
            </h3>
            <p className="text-sm leading-relaxed text-gray-600 max-w-lg">
              {entry.desc}
            </p>
          </div>
          <span className={`font-mono text-[8.5px] tracking-wide uppercase px-2.5 py-1 rounded-full ${BADGE[entry.badgeClass] ?? "bg-gray-100 text-gray-600"}`}>
            {entry.badge}
          </span>
        </div>

        {/* Instrument */}
        <div className="px-6 py-6 flex flex-col gap-5">
          {instrument}
        </div>
      </div>
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────
export default function ResearchInnovation() {
  const counterRef = useRef(null);

  // Animate MSCA counter
  useEffect(() => {
    let val = 0;
    const iv = setInterval(() => {
      val += 47;
      if (val >= mscaEntry.counterTarget) {
        if (counterRef.current) counterRef.current.textContent = "2,700+";
        clearInterval(iv);
        return;
      }
      if (counterRef.current) counterRef.current.textContent = val.toLocaleString();
    }, 30);
    return () => clearInterval(iv);
  }, []);

  // Animate MSCA dots
  const dotsRef = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => {
      dotsRef.current?.querySelectorAll("[data-dot]").forEach((d, i) => {
        setTimeout(() => {
          d.style.background = `#f97316`;
          d.style.borderColor = "transparent";
        }, i * 18);
      });
    }, 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="bg-white py-16">
      <Helmet>
        <title>Research & Innovation Cooperation | EU-India Connect</title>
        <meta
          name="description"
          content="Analysis of EU-India collaboration in science, technology, and innovation, featuring MSCA, Horizon Europe, and joint research initiatives."
        />
        <meta property="og:title" content="EU-India Research & Innovation" />
        <meta
          property="og:description"
          content="Cooperative frameworks in science and technology between the EU and India."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/research-and-innovation" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/research-and-innovation" />
      </Helmet>
      <div className="max-w-6xl mx-auto px-4">

        {/* ── Header ── */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {riMeta.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {riMeta.title}
            <span className="block text-orange-500 mt-1">
              {riMeta.subtitle}
            </span>
          </h2>
        </div>

        {/* Headline Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {riHeadlineStats.map((s, i) => (
            <div key={i} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 transition-all duration-300">
              <Mono className="text-[9px] tracking-wider uppercase text-orange-500 block mb-2">
                {s.label}
              </Mono>
              <div
                ref={i === 0 ? counterRef : null}
                className="text-3xl md:text-4xl font-bold text-blue-700"
              >
                {i === 0 ? "0" : s.value}
              </div>
            </div>
          ))}
        </div>

        {/* ── Entry 01 — MSCA ── */}
        <Entry
          entry={mscaEntry}
          delayOffset={0}
          instrument={
            <>
              <div>
                <Mono className="text-[9px] tracking-wider uppercase text-gray-500 block mb-3">
                  Researcher count since 2014
                </Mono>
                <div ref={dotsRef} className="flex flex-wrap gap-1.5 items-center">
                  {Array.from({ length: mscaEntry.dotsTotal }).map((_, i) => (
                    <div
                      key={i}
                      data-dot={i}
                      className="w-2.5 h-2.5 rounded-full border border-gray-300 transition-colors duration-150"
                    />
                  ))}
                  <Mono className="text-[10px] text-gray-500 ml-1.5">
                    {mscaEntry.dotsLabel}
                  </Mono>
                </div>
              </div>
              <div className="flex gap-6 flex-wrap">
                {mscaEntry.facts.map((f, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    <div className="text-xl font-bold text-blue-700">
                      {f.num}
                    </div>
                    <Mono className="text-[8px] tracking-wider uppercase text-gray-500 whitespace-pre-line">
                      {f.label}
                    </Mono>
                  </div>
                ))}
              </div>
            </>
          }
        />

        {/* ── Entry 02 — Horizon Europe ── */}
        <Entry
          entry={horizonEntry}
          delayOffset={200}
          instrument={
            <>
              <Mono className="text-[9px] tracking-wider uppercase text-gray-500 block mb-4">
                {horizonEntry.instrumentLabel}
              </Mono>
              <BarChart bars={horizonEntry.bars} delayOffset={200} />
              <div className="flex flex-wrap gap-2 mt-4">
                {horizonEntry.programmes.map((p, i) => (
                  <span
                    key={i}
                    className="font-mono text-[8px] tracking-wide uppercase px-2.5 py-1 border border-gray-200 rounded-full text-gray-600 hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600 transition-all cursor-pointer"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </>
          }
        />

        {/* ── Entry 03 — Joint R&D ── */}
        <Entry
          entry={jointRDEntry}
          delayOffset={400}
          instrument={
            <>
              <Mono className="text-[9px] tracking-wider uppercase text-gray-500 block mb-4">
                {jointRDEntry.instrumentLabel}
              </Mono>
              <BarChart bars={jointRDEntry.bars} delayOffset={400} />
            </>
          }
        />

        {/* ── Entry 04 — Critical Tech ── */}
        <Entry
          entry={criticalTechEntry}
          delayOffset={600}
          instrument={
            <>
              <Mono className="text-[9px] tracking-wider uppercase text-gray-500 block mb-4">
                {criticalTechEntry.instrumentLabel}
              </Mono>
              <BarChart bars={criticalTechEntry.bars} delayOffset={600} />
              <div className="flex gap-6 flex-wrap mt-3">
                {criticalTechEntry.facts.map((f, i) => (
                  <div key={i} className="flex flex-col gap-0.5">
                    <div className="text-xl font-bold text-blue-700">
                      {f.num}
                    </div>
                    <Mono className="text-[8px] tracking-wider uppercase text-gray-500 whitespace-pre-line">
                      {f.label}
                    </Mono>
                  </div>
                ))}
              </div>
            </>
          }
        />

        {/* ── Footer ── */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 mt-4 border-t border-gray-200">
          <Mono className="text-[9px] tracking-wider uppercase text-gray-500">
            {riMeta.footerSource}
          </Mono>
          <a href="#" className="inline-flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700 transition-colors font-medium">
            {riMeta.footerCta} →
          </a>
        </div>

      </div>
    </section>
  );
}