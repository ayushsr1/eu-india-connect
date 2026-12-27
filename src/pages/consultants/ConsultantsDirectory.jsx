import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import ConsultantCard from "../../components/consultants/ConsultantCard";
import {
  ALL_REGIONS,
  EU_REGIONS,
  INDIA_REGIONS,
  SECTORS,
  SERVICES,
  coverageMatrix,
  filterConsultants,
} from "../../content/consultants/consultants";
import { useConsultants } from "../../content/consultants/fromCms";

function CoverageMatrix({ matrix, selected, onPick }) {
  return (
    <div className="overflow-x-auto border border-ink bg-paper-3">
      <table className="w-full min-w-[820px] border-collapse text-left">
        <thead>
          <tr className="border-b border-ink">
            <th rowSpan={2} className="w-[22%] border-r border-ink p-3 align-bottom">
              <span className="eyebrow">Service</span>
            </th>
            <th colSpan={EU_REGIONS.length} className="border-r border-ink bg-eu-800 p-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-paper">
              European Union
            </th>
            <th colSpan={INDIA_REGIONS.length} className="bg-saffron-500 p-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              India
            </th>
          </tr>
          <tr className="border-b border-ink">
            {ALL_REGIONS.map((r, i) => (
              <th key={r.id} className={`p-2 text-center align-bottom ${i === EU_REGIONS.length - 1 ? "border-r border-ink" : "border-r border-rule"}`}>
                <span className="block text-[12px] font-medium leading-tight text-ink">{r.label}</span>
                <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-wider text-ink-500">{r.note}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SERVICES.map((s) => (
            <tr key={s.id} className="border-b border-rule last:border-b-0">
              <th scope="row" className="border-r border-ink p-3 align-top">
                <span className="block text-[14px] font-medium text-ink">{s.label}</span>
                <span className="mt-0.5 block text-[12px] font-normal leading-snug text-ink-600">{s.blurb}</span>
              </th>
              {ALL_REGIONS.map((r, i) => {
                const count = matrix[s.id][r.id];
                const isSel = selected.service === s.id && selected.region === r.id;
                return (
                  <td key={r.id} className={`p-0 text-center ${i === EU_REGIONS.length - 1 ? "border-r border-ink" : "border-r border-rule"}`}>
                    <button
                      onClick={() => onPick(s.id, r.id)}
                      disabled={count === 0}
                      aria-pressed={isSel}
                      aria-label={`${s.label} in ${r.label}: ${count} consultant${count === 1 ? "" : "s"}`}
                      className={`h-14 w-full font-mono text-sm tabular transition-colors ${
                        isSel
                          ? "bg-ink text-paper"
                          : count > 0
                            ? "bg-saffron-100 text-ink hover:bg-saffron-300"
                            : "cursor-default text-ink-300"
                      }`}
                    >
                      {count > 0 ? count : "·"}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ConsultantsDirectory() {
  const [filters, setFilters] = useState({ service: "", region: "", sector: "", q: "" });
  const { consultants } = useConsultants();
  const matrix = useMemo(() => coverageMatrix(consultants), [consultants]);
  const results = useMemo(() => filterConsultants(filters, consultants), [filters, consultants]);
  const active = Object.values(filters).some(Boolean);
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));

  const pick = (service, region) =>
    set(filters.service === service && filters.region === region ? { service: "", region: "" } : { service, region });

  return (
    <>
      <SEO
        title="Consultants and advisers for the Europe–India corridor"
        description="Find consultants and advisers who know both markets. Filter by service, region and sector, and see what has been verified before you make contact."
        canonical="https://euindiaconnect.com/consultants"
      />

      <header className="border-b border-ink">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-8">
            <p className="eyebrow reveal">Directory · {consultants.length} listed</p>
            <h1 className="display reveal reveal-2 mt-5 text-[clamp(2.75rem,7vw,5.5rem)] text-ink">
              Consultants and advisers who have worked <em className="text-saffron-600">both</em> sides.
            </h1>
          </div>
          <p className="reveal reveal-3 self-end text-[17px] leading-relaxed text-ink-700 lg:col-span-4">
            Every adviser on this page states what they do, where, and what has actually been checked. Browse the map of services, or filter to a corridor you care about.
          </p>
        </div>
      </header>

      <section className="wrap py-14" aria-labelledby="matrix-h">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The map</p>
            <h2 id="matrix-h" className="display mt-2 text-4xl text-ink">Who offers what, and where</h2>
          </div>
          <p className="max-w-sm text-[13px] text-ink-600">Numbers are consultants offering that service in that region. Select a cell to filter the list below.</p>
        </div>
        <CoverageMatrix matrix={matrix} selected={filters} onPick={pick} />
      </section>

      <section className="border-t border-ink bg-paper-2" aria-labelledby="list-h">
        <div className="wrap py-14">
          <h2 id="list-h" className="sr-only">Consultant list</h2>

          <div className="mb-8 grid gap-3 md:grid-cols-[2fr_1fr_1fr_1fr_auto]" data-guide="adviser-filters">
            <label className="block">
              <span className="eyebrow mb-1.5 block">Search</span>
              <input value={filters.q} onChange={(e) => set({ q: e.target.value })} placeholder="Name, country, sector…" className="field" />
            </label>
            <label className="block">
              <span className="eyebrow mb-1.5 block">Service</span>
              <select value={filters.service} onChange={(e) => set({ service: e.target.value })} className="field">
                <option value="">Any service</option>
                {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="eyebrow mb-1.5 block">Region</span>
              <select value={filters.region} onChange={(e) => set({ region: e.target.value })} className="field">
                <option value="">Any region</option>
                <optgroup label="European Union">{EU_REGIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</optgroup>
                <optgroup label="India">{INDIA_REGIONS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}</optgroup>
              </select>
            </label>
            <label className="block">
              <span className="eyebrow mb-1.5 block">Sector</span>
              <select value={filters.sector} onChange={(e) => set({ sector: e.target.value })} className="field">
                <option value="">Any sector</option>
                {SECTORS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <div className="flex items-end">
              <button onClick={() => setFilters({ service: "", region: "", sector: "", q: "" })} disabled={!active} className="btn-line w-full disabled:opacity-40 md:w-auto">
                Reset
              </button>
            </div>
          </div>

          <p className="eyebrow mb-4" aria-live="polite">{results.length} of {consultants.length} shown</p>

          {results.length > 0 ? (
            <div className="grid gap-5">
              {results.map((c) => <ConsultantCard key={c.slug} consultant={c} />)}
            </div>
          ) : (
            <div className="border border-dashed border-ink-400 bg-paper-3 p-10 text-center">
              <p className="display text-3xl text-ink">No adviser matches that yet.</p>
              <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-700">
                Tell us what you need. Requests like this decide which advisers we bring onto the platform next.
              </p>
              <Link to="/contact-us" className="btn-ink mt-6">Describe what you need</Link>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-ink" data-guide="get-listed">
        <div className="wrap grid gap-8 py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="eyebrow">For advisers</p>
            <h2 className="display mt-2 text-4xl text-ink md:text-5xl">Work the corridor? Get listed.</h2>
            <p className="mt-4 max-w-2xl text-[16px] text-ink-700">
              A profile states your services by region, your track record, and what we have verified about you. Clients see evidence, not adjectives.
              Registration is free; our editors review every profile before it is published.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link to="/consultants/register" className="btn-ink">Register as a partner (free)</Link>
            <Link to="/contact-us" className="btn-line">Ask us first</Link>
          </div>
        </div>
      </section>
    </>
  );
}
