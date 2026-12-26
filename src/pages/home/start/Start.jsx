import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarClock, Percent } from "lucide-react";
import { apiJson } from "../../../utils/api";

const DAY = 86400000;
const utcDay = (d) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
// Calendar days, so two calls closing on the same date always show the same count.
const daysLeft = (iso) => Math.max(0, Math.round((utcDay(new Date(iso)) - utcDay(new Date())) / DAY));
const shortDay = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function useClosingCalls() {
  const [state, setState] = useState({ phase: "loading" });
  useEffect(() => {
    let live = true;
    apiJson("/api/tenders?days=30")
      .then((data) => {
        if (!live) return;
        const all = Array.isArray(data.calls) ? data.calls : [];
        const calls = all
          .filter((c) => c.deadline && Date.parse(c.deadline) > Date.now())
          .sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));
        setState({ phase: "done", calls, total: Math.max(0, (data.total ?? all.length) - (all.length - calls.length)) });
      })
      .catch(() => live && setState({ phase: "error" }));
    return () => {
      live = false;
    };
  }, []);
  return state;
}

function Countdown({ iso }) {
  const d = daysLeft(iso);
  const urgent = d <= 7;
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-bold tabular ${urgent ? "bg-saffron-50 text-saffron-700 ring-1 ring-saffron-200" : "bg-ink-50 text-ink-600"}`}
    >
      {d === 0 ? "Closes today" : d === 1 ? "1 day left" : `${d} days left`}
    </span>
  );
}

// Real deadlines, counting down. The visitor sees what they lose by waiting.
function ClosingSoon({ state }) {
  if (state.phase === "error" || (state.phase === "done" && !state.calls.length)) return null;
  const next = state.phase === "done" ? state.calls.slice(0, 3) : [];

  return (
    <aside aria-labelledby="closing-h" className="reveal reveal-3 self-center rounded-3xl border border-ink-200/70 bg-white p-6 shadow-xl sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <h2 id="closing-h" className="flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-saffron" />
          </span>
          EU funding closing soon
        </h2>
      </div>

      {state.phase === "loading" ? (
        <div className="mt-5 space-y-4" aria-label="Loading open calls">
          {[0, 1, 2].map((k) => (
            <div key={k} className="h-14 animate-pulse rounded-xl bg-ink-50" />
          ))}
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink-100">
          {next.map((call) => (
            <li key={call.id + call.deadline}>
              <a href={call.url} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 py-3.5">
                <span className="min-w-0">
                  <span className="line-clamp-2 text-[15px] font-medium leading-snug text-ink group-hover:text-eu-700">{call.title}</span>
                  <span className="mt-1 block truncate text-[13px] text-ink-500">
                    {call.programme} · closes {shortDay(call.deadline)}
                  </span>
                </span>
                <Countdown iso={call.deadline} />
              </a>
            </li>
          ))}
        </ul>
      )}

      <Link
        to="/misc/eu-funding-and-tenders"
        className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-eu-50 px-4 py-3 text-[14px] font-semibold text-eu-800 transition hover:bg-eu-100"
      >
        <span>{state.phase === "done" ? `All ${state.total} calls closing in the next 30 days` : "All open calls"}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p className="meta mt-3 text-[12px]">Source: European Commission, Funding &amp; Tenders Portal</p>
    </aside>
  );
}

function Task({ to, icon, title, note }) {
  return (
    <li>
      <Link to={to} className="group flex items-center gap-4 rounded-2xl border border-ink-200/70 bg-white/80 px-4 py-3.5 backdrop-blur transition hover:border-eu-200 hover:bg-white hover:shadow-card">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-eu-50 text-eu-700" aria-hidden="true">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[16px] font-semibold leading-tight text-ink">{title}</span>
          <span className="mt-0.5 block text-[14px] leading-snug text-ink-500">{note}</span>
        </span>
        <ArrowRight size={18} className="shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-eu-700" aria-hidden="true" />
      </Link>
    </li>
  );
}

// The opportunity in one line, three things to do now, and the deadlines that will not wait.
export default function Start() {
  const closing = useClosingCalls();
  const showCard = closing.phase === "loading" || (closing.phase === "done" && closing.calls.length > 0);
  const fundingNote =
    closing.phase === "done" && closing.total ? `${closing.total} calls close in the next 30 days` : "Open calls, soonest deadline first";

  return (
    <section className="relative isolate overflow-hidden bg-hero-mesh" aria-labelledby="start-h">
      <div className={`wrap grid grid-cols-1 gap-10 pb-14 pt-10 lg:gap-14 lg:pb-20 lg:pt-16 ${showCard ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
        <div className="min-w-0">
          <Link
            to="/fta-2026"
            className="reveal inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/80 py-1 pl-1 pr-3 text-[13px] font-medium text-ink-700 backdrop-blur transition hover:border-eu-200"
          >
            <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">2026</span>
            The EU–India trade agreement is concluded
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          <h1 id="start-h" className="display reveal reveal-2 mt-6 max-w-3xl text-[clamp(2.3rem,4.6vw,4rem)] !leading-[1.04] text-ink">
            Europe and India are opening up. <span className="text-gradient italic">Get in before your competitors do.</span>
          </h1>
          <p className="reveal reveal-2 mt-5 max-w-xl text-[18px] leading-relaxed text-ink-600">
            Tariffs on more than 95% of goods are set to be cut or scrapped. Know your rate, your partner and your deadlines first: free, from official sources.
          </p>

          <ul className="reveal reveal-3 mt-8 max-w-xl space-y-3">
            <Task to="/misc/eu-funding-and-tenders" icon={<CalendarClock size={20} />} title="Catch EU funding before it closes" note={fundingNote} />
            <Task to="/tools/company-lookup" icon={<Building2 size={20} />} title="Check a company before you pay" note="Straight from the official EU registers" />
            <Task to="/tools/fta-duty-lookup" icon={<Percent size={20} />} title="See your duty under the deal" note="Any product: today’s rate and where it ends up" />
          </ul>
        </div>

        {showCard && <ClosingSoon state={closing} />}
      </div>
    </section>
  );
}
