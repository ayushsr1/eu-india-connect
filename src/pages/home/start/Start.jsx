import { Link } from "react-router-dom";
import { ArrowRight, Bookmark } from "lucide-react";
import ActionBar from "./ActionBar";
import LiveCountdown from "../../../components/funding/LiveCountdown";
import SaveCallButton from "../../../components/funding/SaveCallButton";
import { useClosingCalls } from "../../../utils/closingCalls";
import { LIVE_WITHIN, clock, shortDay, spoken, useTimeLeft } from "../../../utils/deadlines";
import { useSavedCalls } from "../../../utils/savedCalls";

// The soonest call, with its clock running when it is under three days away.
function NextCall({ call }) {
  const { ms } = useTimeLeft(call.deadline);
  const live = ms < LIVE_WITHIN;

  return (
    <div className="mt-4 rounded-2xl bg-gradient-to-br from-saffron-50 to-white p-4 ring-1 ring-saffron-200/70">
      <div className="flex items-start gap-3">
        <a href={call.url} target="_blank" rel="noopener noreferrer" className="group min-w-0 flex-1">
          <span className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink group-hover:text-eu-700">{call.title}</span>
          <span className="mt-1 block truncate text-[13px] text-ink-500">
            {call.programme} · closes {shortDay(call.deadline)}
          </span>
        </a>
        <SaveCallButton call={call} />
      </div>
      {live ? (
        <p role="timer" aria-label={spoken(ms)} className="mt-3 flex items-baseline gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-saffron-700">Closes in</span>
          <span className="font-mono text-[26px] font-semibold leading-none tracking-tight text-ink tabular">{clock(ms) ?? "Closed"}</span>
        </p>
      ) : (
        <p className="mt-3">
          <LiveCountdown iso={call.deadline} />
        </p>
      )}
    </div>
  );
}

function ClosingSoon({ state }) {
  const { list } = useSavedCalls();
  if (state.phase === "error" || (state.phase === "done" && !state.calls.length)) return null;
  const [first, ...rest] = state.phase === "done" ? state.calls.slice(0, 4) : [];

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
        {list.length > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-saffron-50 px-2.5 py-1 text-[12px] font-semibold text-saffron-700">
            <Bookmark size={12} fill="currentColor" aria-hidden="true" />
            {list.length} saved
          </span>
        )}
      </div>

      {state.phase === "loading" ? (
        <div className="mt-5 space-y-4" aria-label="Loading open calls">
          <div className="h-28 animate-pulse rounded-2xl bg-ink-50" />
          {[0, 1].map((k) => (
            <div key={k} className="h-12 animate-pulse rounded-xl bg-ink-50" />
          ))}
        </div>
      ) : (
        <>
          <NextCall call={first} />
          <ul className="mt-2 divide-y divide-ink-100">
            {rest.map((call) => (
              <li key={call.id + call.deadline} className="flex items-start gap-3 py-3">
                <a href={call.url} target="_blank" rel="noopener noreferrer" className="group min-w-0 flex-1">
                  <span className="line-clamp-1 text-[14px] font-medium leading-snug text-ink group-hover:text-eu-700">{call.title}</span>
                  <span className="mt-0.5 block truncate text-[12px] text-ink-500">
                    {call.programme} · closes {shortDay(call.deadline)}
                  </span>
                </a>
                <LiveCountdown iso={call.deadline} className="mt-0.5" />
                <SaveCallButton call={call} className="!h-8 !w-8" />
              </li>
            ))}
          </ul>
        </>
      )}

      <Link
        to="/misc/eu-funding-and-tenders"
        className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-eu-700 px-4 py-3 text-[14px] font-semibold text-white shadow-glow-eu transition hover:bg-eu-800"
      >
        <span>{state.phase === "done" ? `All ${state.total} calls closing in the next 30 days` : "All open calls"}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <p className="meta mt-3 text-[12px]">Source: European Commission, Funding &amp; Tenders Portal</p>
    </aside>
  );
}

const ALSO = [
  ["Find an adviser", "/consultants"],
  ["Live stock markets", "/tools/markets"],
  ["Ask for a Doctor or Engineer ID", "/tools/id-request"],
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
            Europe and India are opening up. <span className="text-gradient italic">Start here, free.</span>
          </h1>
          <p className="reveal reveal-2 mt-5 max-w-xl text-[18px] leading-relaxed text-ink-600">
            Your duty under the deal, EU funding deadlines, company checks, translation and EBSI verification, from official sources. No card, and most of it needs no account.
          </p>

          <div className="reveal reveal-3">
            <ActionBar />
          </div>

          <p className="reveal reveal-4 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-ink-600">
            <span className="font-semibold text-ink">Also free:</span>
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
