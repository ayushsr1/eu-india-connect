import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import MemberGate from "../../components/membership/MemberGate";
import { useMembership } from "../../utils/membership";
import { ANNEX_URL, HORIZON, SOURCES, displayBase, stagingFor, yearRates } from "../../utils/ftaStaging";

const DIRS = {
  eu: {
    label: "Indian goods into the EU",
    file: "eu-schedule.json",
    schedule: "EU schedule",
    examples: [["Shrimps", "shrimp"], ["Footwear", "footwear"], ["T-shirts", "6109"], ["Tea", "tea"]],
  },
  in: {
    label: "EU goods into India",
    file: "india-schedule.json",
    schedule: "India's schedule",
    examples: [["Wine", "wine"], ["Olive oil", "olive oil"], ["Cars", "8703"], ["Cheese", "cheese"]],
  },
};

const KINDS = {
  free: { label: "Duty-free at entry into force", swatch: "bg-verified" },
  phase: { label: "Phased out to zero", swatch: "bg-eu" },
  cut: { label: "Reduced, not removed", swatch: "bg-saffron" },
  quota: { label: "Under a quota", swatch: "border-2 border-saffron bg-paper" },
  none: { label: "Excluded", swatch: "bg-ink-300" },
  other: { label: "See the Annex", swatch: "bg-ink-300" },
};

const PAGE = 50;
const cache = {};

function load(file) {
  if (!cache[file]) {
    cache[file] = fetch(`/data/fta/${file}`).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    });
    cache[file].catch(() => delete cache[file]);
  }
  return cache[file];
}

function prepare(dir, data, headings) {
  return data.rows.map((r) => {
    const row =
      dir === "eu"
        ? { code: r[0], desc: r[1], path: r[2], base: r[3], stage: r[4] }
        : { code: r[0], desc: r[1], path: r[2], unit: r[3], parts: r.slice(4, 8), base: r[8], stage: r[9] };
    row.heading = headings[r[0].slice(0, 4)] || "";
    row.result = stagingFor(dir, row.stage, row.base);
    row.hay = `${row.desc} ${row.path} ${row.heading}`.toLowerCase();
    return row;
  });
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function search(rows, query) {
  const q = query.trim();
  const digits = q.replace(/[\s.]/g, "");
  if (/^\d{2,8}$/.test(digits)) return rows.filter((r) => r.code.startsWith(digits));
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const res = words.map((w) => new RegExp(`(^|[^a-z0-9])${escapeRe(w)}`));
  return rows.filter((r) => res.every((re) => re.test(r.hay)));
}

const fmtCode = (c) => `${c.slice(0, 4)} ${c.slice(4, 6)} ${c.slice(6)}`;
const finalText = (s) => (s.final.year && s.final.rate !== s.first ? `${s.final.rate} from year ${s.final.year}` : s.final.rate);

function Swatch({ kind }) {
  return <span className={`mt-[5px] inline-block h-2.5 w-2.5 shrink-0 ${KINDS[kind]?.swatch || KINDS.other.swatch}`} aria-hidden="true" />;
}

function Table({ head, rows }) {
  return (
    <div className="mt-3 overflow-x-auto border border-rule bg-paper">
      <table className="w-full min-w-[420px] text-left text-[14px] tabular">
        <thead>
          <tr className="border-b border-rule bg-paper-2">
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 text-[12px] font-semibold text-ink-600">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-rule last:border-0">
              {r.map((cell, i) => (
                <td key={i} className={`px-3 py-1.5 ${i === 0 ? "whitespace-nowrap text-ink-600" : "text-ink"}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Detail({ dir, row, isMember }) {
  const s = row.result;
  const [bcd, aidc, hc, sws] = row.parts || [];
  const years = s.years && s.years.length > 1 ? s.years : null;
  return (
    <div className="border-t border-rule bg-paper-3 px-4 py-5 sm:px-5">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
        <div>
          <dt className="meta">Base rate</dt>
          <dd className="mt-0.5 text-[16px] text-ink tabular">{displayBase(row.base)}</dd>
        </div>
        <div>
          <dt className="meta">Staging category</dt>
          <dd className="mt-0.5 font-mono text-[14px] text-ink">{row.stage}</dd>
        </div>
        <div>
          <dt className="meta">Year 1</dt>
          <dd className="mt-0.5 text-[16px] text-ink tabular">{s.first}</dd>
        </div>
        <div>
          <dt className="meta">End point</dt>
          <dd className="mt-0.5 text-[16px] font-semibold text-ink tabular">{finalText(s)}</dd>
        </div>
      </dl>

      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-800">
        {s.explain}{" "}
        <a href={s.link || ANNEX_URL} target="_blank" rel="noopener noreferrer" className="meta link-u whitespace-nowrap">
          {s.link ? "Annex 2-B" : s.ref}
        </a>
      </p>

      {dir === "in" && (
        <p className="meta mt-3 max-w-3xl">
          India's base rate as published: basic customs duty {bcd}
          {aidc !== "0" && `, AIDC ${aidc}`}
          {hc !== "0" && `, health cess ${hc}`}
          {sws !== "0" && `, social welfare surcharge ${sws}`}. Unit: {row.unit}. IGST is charged on top and is not covered by the agreement.
        </p>
      )}

      {(years || s.quota) &&
        (isMember ? (
          <div className="mt-5">
            {years && (
              <>
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Year by year</p>
                <Table head={["", ...years.map((y) => `Year ${y.year}${y.year === years.length ? "+" : ""}`)]} rows={[["Rate", ...years.map((y) => y.rate)]]} />
              </>
            )}
            {s.quota && (
              <>
                <p className="mt-5 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">{s.tableTitle || "Quota terms"}</p>
                <Table head={s.quota.head} rows={s.quota.rows} />
              </>
            )}
          </div>
        ) : (
          <p className="mt-5 border-t border-dashed border-ink-300 pt-3 text-[14px] text-ink-700">
            The {years ? "year-by-year rates" : ""}
            {years && s.quota ? " and " : ""}
            {s.quota ? (s.tableTitle ? "price-band table" : "quota table") : ""} for this line {years && s.quota ? "are" : "is"} for members.{" "}
            <Link to="/membership-plans" className="link-u">Start your free month</Link>
          </p>
        ))}
    </div>
  );
}

function downloadCsv(dir, rows) {
  const cell = (v) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
  const head = ["code", "description", "context", "base_rate", "staging_category", "end_point", ...Array.from({ length: HORIZON }, (_, i) => `year_${i + 1}`)];
  const lines = rows.map((r) => [r.code, r.desc, r.path, r.base, r.stage, finalText(r.result), ...yearRates(r.result)].map((v) => cell(String(v ?? ""))).join(","));
  const note = `# ${dir === "eu" ? "EU schedule, Appendix 2-A-1" : "India's schedule, Appendix 2-A-2"} of the EU-India trade agreement as negotiated. Not signed or in force. Source: ${SOURCES[dir]}. Year ${HORIZON} carries forward.`;
  const url = URL.createObjectURL(new Blob([[note, head.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `fta-${dir === "eu" ? "eu" : "india"}-schedule-lookup.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function FtaDutyLookup() {
  const membership = useMembership();
  const [params, setParams] = useSearchParams();
  const dir = params.get("dir") === "in" ? "in" : "eu";
  const [query, setQuery] = useState(params.get("q") || "");
  const deferred = useDeferredValue(query);
  const [data, setData] = useState({});
  const [failed, setFailed] = useState({});
  // Open row and page size belong to one search; a new search starts from the top.
  const searchKey = `${dir}|${deferred}`;
  const [ui, setUi] = useState({ key: searchKey, open: null, limit: PAGE });
  const open = ui.key === searchKey ? ui.open : null;
  const limit = ui.key === searchKey ? ui.limit : PAGE;
  const setOpen = (value) => setUi({ key: searchKey, open: value, limit });
  const setLimit = (fn) => setUi({ key: searchKey, open, limit: fn(limit) });
  const error = failed[dir] ? "The schedule could not be loaded. Check your connection and reload the page." : "";

  useEffect(() => {
    if (data[dir]) return;
    let live = true;
    Promise.all([load(DIRS[dir].file), load("hs-headings.json")])
      .then(([schedule, headings]) => live && setData((d) => ({ ...d, [dir]: { meta: schedule.meta, rows: prepare(dir, schedule, headings) } })))
      .catch(() => live && setFailed((f) => ({ ...f, [dir]: true })));
    return () => {
      live = false;
    };
  }, [dir, data]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (dir === "in") next.set("dir", "in");
    if (deferred.trim()) next.set("q", deferred.trim());
    if (next.toString() !== params.toString()) setParams(next, { replace: true });
  }, [dir, deferred, params, setParams]);

  const current = data[dir];
  const results = useMemo(() => (current ? search(current.rows, deferred) : []), [current, deferred]);
  const stats = useMemo(() => {
    if (!current) return null;
    const c = { free: 0, phase: 0, cut: 0, quota: 0, none: 0 };
    for (const r of current.rows) c[r.result.kind in c ? r.result.kind : "none"] += 1;
    return c;
  }, [current]);

  const setDir = (d) => {
    const next = new URLSearchParams(params);
    if (d === "in") next.set("dir", "in");
    else next.delete("dir");
    setParams(next, { replace: true });
  };

  return (
    <>
      <SEO
        title="EU–India FTA duty lookup | EU-India Connect"
        description="Look up any product in the EU and Indian tariff schedules of the EU–India trade agreement as negotiated: base rate, staging category, and the rate in each year after entry into force."
        canonical="https://euindiaconnect.com/tools/fta-duty-lookup"
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Data and tools</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">FTA duty lookup</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          Find any product in the two tariff schedules of the EU–India trade agreement and see its starting rate, how the duty is cut, and the year it reaches its end point. Every line of both schedules.
        </p>

        <div className="mt-6 max-w-3xl border-l-4 border-saffron bg-paper-3 px-4 py-3 text-[14px] leading-relaxed text-ink-800">
          <strong className="font-semibold">Negotiated text, not law.</strong> Negotiations concluded on 27 January 2026. The agreement is not signed or in force, and the final legal text may differ. Year 1 runs from entry into force to 31 December; each later cut applies on 1 January. Sources, published by the European Commission:{" "}
          <a href={SOURCES.eu} target="_blank" rel="noopener noreferrer" className="link-u">EU schedule</a>,{" "}
          <a href={SOURCES.in} target="_blank" rel="noopener noreferrer" className="link-u">India's schedule</a>,{" "}
          <a href={ANNEX_URL} target="_blank" rel="noopener noreferrer" className="link-u">Annex 2-A</a>.
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-end" data-guide="fta-search">
          <div role="group" aria-label="Direction of trade" className="flex shrink-0 border border-ink">
            {Object.entries(DIRS).map(([id, d]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDir(id)}
                aria-pressed={dir === id}
                className={`flex-1 whitespace-nowrap px-4 py-3 text-[14px] font-medium transition-colors ${dir === id ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-paper-2"}`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <label className="block flex-1">
            <span className="meta">Product or code in the {DIRS[dir].schedule}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. 6403, footwear, olive oil"
              className="field mt-1 !py-3 !text-[16px]"
              autoComplete="off"
              spellCheck="false"
            />
          </label>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="meta">Try</span>
          {DIRS[dir].examples.map(([label, q]) => (
            <button key={q} type="button" onClick={() => setQuery(q)} className="chip-soft hover:border-ink">
              {label}
            </button>
          ))}
        </div>

        {error && <p className="mt-8 border border-ink bg-paper-3 px-4 py-3 text-[15px] text-ink">{error}</p>}
        {!current && !error && <p className="meta mt-8">Loading the {DIRS[dir].schedule}…</p>}

        {current && stats && (
          <section aria-label="Schedule overview" className="mt-10">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">
              {DIRS[dir].schedule}: {current.rows.length.toLocaleString("en-GB")} tariff lines
            </p>
            <dl className="mt-3 grid grid-cols-2 border-l border-t border-rule sm:grid-cols-3 lg:grid-cols-5">
              {Object.entries(stats).map(([kind, n]) => (
                <div key={kind} className="border-b border-r border-rule px-4 py-4">
                  <dt className="flex items-start gap-2 text-[13px] leading-snug text-ink-600">
                    <Swatch kind={kind} />
                    {KINDS[kind].label}
                  </dt>
                  <dd className="display mt-2 text-[30px] text-ink tabular">{n.toLocaleString("en-GB")}</dd>
                  <dd className="meta tabular">{((n / current.rows.length) * 100).toFixed(1)}% of lines</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {current && deferred.trim() && (
          <section aria-label="Results" className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-ink pb-2">
              <p className="text-[15px] text-ink" aria-live="polite">
                {results.length === 0
                  ? "No lines match. Try a shorter code or another word."
                  : `${results.length.toLocaleString("en-GB")} ${results.length === 1 ? "line matches" : "lines match"}`}
              </p>
              {results.length > 0 &&
                (membership.isMember ? (
                  <button type="button" onClick={() => downloadCsv(dir, results)} className="link-u text-[14px]">
                    Download these {results.length.toLocaleString("en-GB")} lines (CSV)
                  </button>
                ) : (
                  <span className="meta">CSV download for members</span>
                ))}
            </div>

            {results.length > 0 && (
              <>
                <div className="hidden grid-cols-[7.5rem_1fr_9rem_13rem] gap-x-4 border-b border-rule py-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-500 md:grid">
                  <span>Code</span>
                  <span>Product</span>
                  <span>Base rate</span>
                  <span>Under the agreement</span>
                </div>
                <ul>
                  {results.slice(0, limit).map((r, i, shown) => {
                    const key = `${r.code}-${i}`;
                    const isOpen = open === key;
                    const newHeading = i === 0 || shown[i - 1].code.slice(0, 4) !== r.code.slice(0, 4);
                    return (
                      <li key={key} className="border-b border-rule">
                        {newHeading && (
                          <p className="flex gap-3 border-b border-rule bg-paper-2 px-3 py-2 text-[13px] leading-snug text-ink-600">
                            <span className="font-mono text-ink">{r.code.slice(0, 4)}</span>
                            <span className="line-clamp-2">{r.heading || "Heading"}</span>
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          className="grid w-full grid-cols-[6.5rem_1fr] gap-x-4 gap-y-1 py-3 text-left transition-colors hover:bg-paper-3 md:grid-cols-[7.5rem_1fr_9rem_13rem]"
                        >
                          <span className="font-mono text-[13px] text-ink tabular">{fmtCode(r.code)}</span>
                          <span className="min-w-0">
                            <span className="block text-[15px] leading-snug text-ink">{r.desc}</span>
                            {r.path && <span className="meta mt-0.5 block truncate">{r.path}</span>}
                          </span>
                          <span className="col-start-2 text-[14px] text-ink-700 tabular md:col-start-auto">
                            <span className="md:hidden">Base </span>
                            {displayBase(r.base)}
                          </span>
                          <span className="col-start-2 flex gap-2 text-[14px] text-ink md:col-start-auto">
                            <Swatch kind={r.result.kind} />
                            {r.result.label}
                          </span>
                        </button>
                        {isOpen && <Detail dir={dir} row={r} isMember={membership.isMember} />}
                      </li>
                    );
                  })}
                </ul>
                {results.length > limit && (
                  <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="btn-line mt-6">
                    Show {Math.min(PAGE, results.length - limit)} more of {(results.length - limit).toLocaleString("en-GB")}
                  </button>
                )}
              </>
            )}
          </section>
        )}

        {!membership.isMember && (
          <MemberGate
            className="mt-12"
            membership={membership}
            title="See every year until the end point, not just the first and the last."
            detail="The schedule sets a rate for each year after entry into force. Members see the full year-by-year track for every line, the quota tables, and can download any search as a spreadsheet."
            benefits={["Year-by-year rates for every tariff line", "Quota volumes and in-quota rates", "CSV download of any search", "Both the EU and India schedules"]}
          />
        )}

        <section className="mt-14 grid gap-10 border-t border-rule pt-8 lg:grid-cols-3">
          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Reading the result</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
              The base rate is the starting point written into the agreement, not necessarily the rate charged today. Rates with a specific or compound duty are shown as a share of the base rate where an exact figure cannot be computed.
            </p>
          </div>
          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">What else applies</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-700">
              Only goods that meet the agreement's rules of origin qualify. India's IGST and the EU's VAT and excise duties are charged as usual. Indian goods may already enter the EU at a lower rate under the GSP.
            </p>
          </div>
          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Related</h2>
            <ul className="mt-2 space-y-1.5 text-[15px]">
              <li><Link to="/misc/hs-codes" className="link-u">HS code finder</Link></li>
              <li><Link to="/explore-trade-data" className="link-u">Trade data</Link></li>
              <li><Link to="/fta-2026" className="link-u">The agreement in brief</Link></li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
