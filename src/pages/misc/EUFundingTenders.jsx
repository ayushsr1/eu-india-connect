import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Bookmark } from "lucide-react";
import SEO from "../../components/common/SEO";
import LiveCountdown from "../../components/funding/LiveCountdown";
import SaveCallButton from "../../components/funding/SaveCallButton";
import { apiJson } from "../../utils/api";
import { useMembership } from "../../utils/membership";

const PORTAL = "https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities/calls-for-proposals";
const WINDOWS = [30, 60, 90];

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const fmtTime = (iso) => new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function CallRow({ call }) {
  return (
    <li className="grid gap-x-6 gap-y-1 border-b border-rule py-5 sm:grid-cols-[9rem_1fr_auto]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-medium tabular text-ink">{fmtDate(call.deadline)}</p>
          <LiveCountdown iso={call.deadline} variant="plain" className="font-mono text-[12px]" />
        </div>
        <SaveCallButton call={call} className="sm:hidden" />
      </div>
      <div className="min-w-0">
        <a href={call.url} target="_blank" rel="noopener noreferrer" className="font-display text-[20px] leading-snug text-ink hover:text-eu">
          {call.title}
          <span className="sr-only"> (opens the official call page)</span>
        </a>
        {call.parentTitle && call.parentTitle !== call.title && <p className="mt-0.5 text-[14px] text-ink-600">Under: {call.parentTitle}</p>}
        <p className="meta mt-1.5">
          {[call.programme, call.status, call.kind, call.deadlineModel].filter(Boolean).join(" · ")}
        </p>
        <p className="mt-0.5 font-mono text-[11px] text-ink-500">{call.id}</p>
      </div>
      <SaveCallButton call={call} className="hidden sm:grid" />
    </li>
  );
}

function LockedRows({ count }) {
  return (
    <ul aria-hidden="true">
      {Array.from({ length: Math.min(3, count) }, (_, i) => (
        <li key={i} className="grid gap-x-6 border-b border-rule py-5 opacity-60 sm:grid-cols-[9rem_1fr]">
          <div className="space-y-2">
            <span className="block h-3.5 w-24 bg-ink-200" />
            <span className="block h-2.5 w-16 bg-ink-100" />
          </div>
          <div className="space-y-2">
            <span className="block h-4 w-11/12 bg-ink-200" />
            <span className="block h-4 w-2/3 bg-ink-200" />
            <span className="block h-2.5 w-1/3 bg-ink-100" />
          </div>
        </li>
      ))}
    </ul>
  );
}

function Alerts({ membership, defaultQuery }) {
  const [alerts, setAlerts] = useState([]);
  const [meta, setMeta] = useState({ max: 5, days: 45 });
  const [q, setQ] = useState(defaultQuery);
  const [state, setState] = useState({ phase: "idle", error: "" });

  // A new search on the page becomes the suggested alert.
  const [seenQuery, setSeenQuery] = useState(defaultQuery);
  if (seenQuery !== defaultQuery) {
    setSeenQuery(defaultQuery);
    setQ(defaultQuery);
  }

  useEffect(() => {
    if (!membership.signedIn) return;
    apiJson("/api/tender-alerts", { auth: true })
      .then((d) => {
        setAlerts(d.alerts ?? []);
        setMeta({ max: d.max, days: d.days });
      })
      .catch(() => {});
  }, [membership.signedIn]);

  if (!membership.signedIn) {
    return (
      <section className="border border-ink bg-paper-3 px-5 py-4">
        <h2 className="eyebrow !text-ink">Deadline alerts</h2>
        <p className="mt-2 text-[14px] text-ink-700">Get a free daily email when a new call matches your keywords.</p>
        <Link to="/auth?mode=signup" className="link-u mt-2 inline-block text-[14px]">Create a free account</Link>
        <span className="meta"> · </span>
        <Link to="/auth?mode=login" className="link-u text-[14px]">Sign in</Link>
      </section>
    );
  }

  const add = async (e) => {
    e.preventDefault();
    setState({ phase: "loading", error: "" });
    try {
      const { alert } = await apiJson("/api/tender-alerts", { method: "POST", body: { q }, auth: true });
      setAlerts((a) => [...a, alert]);
      setState({ phase: "idle", error: "" });
    } catch (err) {
      setState({ phase: "error", error: err.message });
    }
  };

  const remove = async (id) => {
    await apiJson(`/api/tender-alerts?id=${id}`, { method: "DELETE", auth: true }).catch(() => {});
    setAlerts((a) => a.filter((x) => x.id !== id));
  };

  return (
    <section className="border border-ink bg-paper-3" aria-labelledby="alerts-h">
      <div className="border-b border-ink px-5 py-2.5">
        <h2 id="alerts-h" className="eyebrow !text-ink">Deadline alerts</h2>
      </div>
      <div className="px-5 py-5">
        <p className="text-[14px] text-ink-700">
          We email you once a day when a new call matches, with a deadline in the next {meta.days} days. Each call is sent once.
        </p>
        <ul className="mt-3">
          {alerts.map((a) => (
            <li key={a.id} className="flex items-center justify-between border-b border-rule py-2 text-[15px]">
              <span>“{a.query}”</span>
              <button type="button" onClick={() => remove(a.id)} className="link-u text-[13px]">Remove</button>
            </li>
          ))}
          {alerts.length === 0 && <li className="meta py-1">No alerts yet.</li>}
        </ul>
        {alerts.length < meta.max && (
          <form onSubmit={add} className="mt-3 flex gap-2">
            <label htmlFor="alert-q" className="sr-only">Keywords</label>
            <input id="alert-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. hydrogen" className="field" />
            <button type="submit" disabled={state.phase === "loading"} className="btn-ink shrink-0 disabled:opacity-60">Add alert</button>
          </form>
        )}
        {state.error && <p className="mt-2 text-sm text-saffron-800" role="alert">{state.error}</p>}
      </div>
    </section>
  );
}

export default function EUFundingTenders() {
  const membership = useMembership();
  const [params, setParams] = useSearchParams();
  const [input, setInput] = useState(() => params.get("q") || "");
  const [query, setQuery] = useState(() => ({ q: (params.get("q") || "").trim(), days: 30 }));
  const [result, setResult] = useState({ phase: "loading" });

  useEffect(() => {
    let live = true;
    const params = new URLSearchParams({ days: String(query.days) });
    if (query.q) params.set("q", query.q);
    apiJson(`/api/tenders?${params}`)
      .then((data) => {
        if (!live) return;
        // The list can come from a cached copy up to a day old: drop calls that have closed since.
        const calls = (Array.isArray(data.calls) ? data.calls : []).filter((c) => !c.deadline || Date.parse(c.deadline) > Date.now());
        const closed = (data.calls?.length ?? 0) - calls.length;
        setResult({ phase: "done", ...data, calls, total: Math.max(0, (data.total ?? calls.length) - closed) });
      })
      .catch((err) => live && setResult({ phase: "error", error: err.message }));
    return () => {
      live = false;
    };
  }, [query]);

  const search = (patch) => {
    setResult({ phase: "loading" });
    setQuery((cur) => ({ ...cur, ...patch }));
  };

  const submit = (e) => {
    e.preventDefault();
    const q = input.trim();
    setParams(q ? { q } : {}, { replace: true });
    search({ q });
  };

  const matching = query.q ? ` matching “${query.q}”` : "";

  return (
    <>
      <SEO
        title="EU funding calls closing soon"
        description="Open and forthcoming EU funding calls from the European Commission's Funding & Tenders Portal, soonest deadline first."
        canonical="https://euindiaconnect.com/misc/eu-funding-and-tenders"
      />

      <header className="border-b border-ink">
        <div className="wrap py-10 lg:py-14">
          <p className="eyebrow">Funding</p>
          <h1 className="display mt-3 max-w-4xl text-[clamp(2rem,4vw,3.25rem)] !leading-[1.05] text-ink">EU funding calls closing soon</h1>
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
            Open and forthcoming calls from the European Commission’s Funding &amp; Tenders Portal, soonest deadline first.
            Most calls set their own eligibility rules, so always read the call page before you apply.
          </p>
        </div>
      </header>

      <div className="wrap grid gap-10 py-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <form onSubmit={submit} className="grid gap-2 sm:grid-cols-[1fr_9rem_auto]" data-guide="calls-search">
            <label htmlFor="calls-q" className="sr-only">Keywords</label>
            <input id="calls-q" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Keywords, e.g. hydrogen, artificial intelligence" className="field" />
            <label htmlFor="calls-days" className="sr-only">Window</label>
            <select id="calls-days" value={query.days} onChange={(e) => search({ days: Number(e.target.value) })} className="field">
              {WINDOWS.map((d) => (
                <option key={d} value={d}>Next {d} days</option>
              ))}
            </select>
            <button type="submit" className="btn-ink">Search</button>
          </form>

          <div className="mt-6 border-t border-ink" aria-live="polite">
            {result.phase === "loading" && (
              <div className="py-6">
                <p className="text-[15px] text-ink-600">Asking the Commission's portal… this can take a few seconds.</p>
                <LockedRows count={3} />
              </div>
            )}

            {result.phase === "error" && (
              <p className="py-6 text-[15px] text-ink-800">
                {result.error}{" "}
                <a href={PORTAL} target="_blank" rel="noopener noreferrer" className="link-u">Open the portal directly</a>
              </p>
            )}

            {result.phase === "done" && (
              <>
                <p className="py-4 text-[15px] text-ink">
                  <strong className="font-medium">{result.total}</strong> {result.total === 1 ? "call closes" : "calls close"} in the next {result.days} days{matching}.
                  <span className="meta block sm:inline sm:pl-2">
                    Fetched {fmtTime(result.fetchedAt)} from the{" "}
                    <a href={result.source?.url ?? PORTAL} target="_blank" rel="noopener noreferrer" className="link-u">Funding &amp; Tenders Portal</a>.
                  </span>
                </p>
                {result.stale && (
                  <p className="pb-3 text-[14px] text-saffron-800" role="status">
                    The Commission’s portal isn’t answering right now, so this is the last list we saved. New calls may be missing.{" "}
                    <a href={PORTAL} target="_blank" rel="noopener noreferrer" className="link-u">Check the portal directly</a>
                  </p>
                )}
                {!result.complete && <p className="meta pb-3">Showing the first {result.calls.length} by deadline.</p>}
                {result.calls.length > 0 && (
                  <p className="flex items-center gap-2 pb-3 text-[14px] text-ink-600">
                    <Bookmark size={14} className="shrink-0 text-saffron-600" aria-hidden="true" />
                    Save a call to keep its deadline in view as you browse, and add it to your calendar.
                  </p>
                )}

                <ul className="border-t border-rule">
                  {result.calls.map((call) => (
                    <CallRow key={call.url} call={call} />
                  ))}
                </ul>

                {result.total === 0 && <p className="py-6 text-[15px] text-ink-700">No call{matching} has a deadline in this window. Try fewer keywords or a longer window.</p>}

                {result.total > 0 && (
                  <p className="py-6 text-[15px] text-ink-700">
                    Found a call worth applying to? Writing a strong proposal is specialist work.{" "}
                    <Link to="/consultants" className="link-u">Find a funding adviser</Link>
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <Alerts membership={membership} defaultQuery={query.q} />
          <section className="border-t border-ink pt-4">
            <h2 className="eyebrow !text-ink">About this list</h2>
            <ul className="mt-3 space-y-3 text-[14px] leading-relaxed text-ink-700">
              <li>Every entry comes from the Commission’s own search service. Nothing is added or estimated here.</li>
              <li>Calls with several cut-off dates are listed under their next one.</li>
              <li>Cascade funding calls are run by EU-funded projects that pass money on to third parties, often SMEs.</li>
              <li>
                Organisations in India can usually join Horizon Europe projects but are not automatically eligible for EU funding; the
                eligibility section of each call says when they are.
              </li>
            </ul>
            <p className="meta mt-4">
              Need a partner or an adviser for an application? <Link to="/consultants" className="link-u">Advisers</Link>
            </p>
          </section>
        </aside>
      </div>
    </>
  );
}
