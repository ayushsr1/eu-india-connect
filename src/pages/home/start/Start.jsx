import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ActionBar from "./ActionBar";
import SoonNote from "../../../components/funding/SoonNote";
import { useClosingCalls } from "../../../utils/closingCalls";
import { shortDay } from "../../../utils/deadlines";

// The next few EU funding deadlines, dated like a diary: the date, a quiet note when it is this week.
function ClosingSoon({ state }) {
  if (state.phase === "error" || (state.phase === "done" && !state.calls.length)) return null;
  const calls = state.phase === "done" ? state.calls.slice(0, 4) : [];

  return (
    <aside aria-labelledby="closing-h" className="reveal reveal-3 self-center rounded-3xl border border-ink-200/70 bg-white p-6 shadow-xl sm:p-7">
      <h2 id="closing-h" className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
        EU funding closing soon
      </h2>

      {state.phase === "loading" ? (
        <div className="mt-5 space-y-3" aria-label="Loading open calls">
          {[0, 1, 2, 3].map((k) => (
            <div key={k} className="h-12 animate-pulse rounded-xl bg-ink-50" />
          ))}
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-ink-100">
          {calls.map((call) => (
            <li key={call.id + call.deadline}>
              <a href={call.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[4.5rem_1fr] gap-3 py-3.5">
                <span>
                  <span className="block text-[14px] font-semibold tabular text-ink">{shortDay(call.deadline)}</span>
                  <SoonNote iso={call.deadline} className="block" />
                </span>
                <span className="min-w-0">
                  <span className="line-clamp-2 text-[14px] font-medium leading-snug text-ink group-hover:text-eu-700">{call.title}</span>
                  <span className="mt-0.5 block truncate text-[12px] text-ink-500">{call.programme}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}

      <Link
        to="/misc/eu-funding-and-tenders"
        className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-eu-700 px-4 py-3 text-[14px] font-semibold text-white transition hover:bg-eu-800"
      >
        <span>See all open calls</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p className="meta mt-3 text-[12px]">Source: European Commission, Funding &amp; Tenders Portal</p>
    </aside>
  );
}

const ALSO = [
  ["Check a new company or contact", "/tools/id-request"],
  ["Find an adviser", "/consultants"],
  ["Live stock markets", "/tools/markets"],
];

// The opportunity in one line, one box to start any task, and the next deadlines.
export default function Start() {
  const closing = useClosingCalls();
  const showCard = closing.phase === "loading" || (closing.phase === "done" && closing.calls.length > 0);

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
            Europe and India are opening up. <span className="text-gradient italic">Start here.</span>
          </h1>
          <p className="reveal reveal-2 mt-5 max-w-xl text-[18px] leading-relaxed text-ink-600">
            Duty rates under the trade deal, EU funding, checks on companies and contacts, and translation, from official sources.
          </p>

          <div className="reveal reveal-3">
            <ActionBar />
          </div>

          <p className="reveal reveal-4 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-ink-600">
            <span className="font-semibold text-ink">Also:</span>
            {ALSO.map(([label, to]) => (
              <Link key={to} to={to} className="link-u font-medium text-ink-700">
                {label}
              </Link>
            ))}
            <Link to="/services" className="inline-flex items-center gap-1 font-semibold text-eu-700 hover:text-eu-800">
              All services
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </p>
        </div>

        {showCard && <ClosingSoon state={closing} />}
      </div>
    </section>
  );
}
