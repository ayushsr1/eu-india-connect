import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, Check } from "lucide-react";
import { AUDIENCES, SERVICES } from "../../../content/services";
import ServiceCard from "./ServiceCard";
import IdRequestCard from "./IdRequestCard";
import { useClosingCalls } from "../../../utils/closingCalls";
import { LIVE_WITHIN, clock, daysLeft, spoken, useTimeLeft } from "../../../utils/deadlines";
import { useSavedCalls } from "../../../utils/savedCalls";
import { useFreeChecks } from "../../../utils/freeChecks";

const byId = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

// From the two schedules as negotiated (public/data/fta): base rate and end point.
const DUTY_EXAMPLES = [
  { label: "Cotton T-shirts", route: "India → EU", base: "12%", end: "0%", when: "at entry into force", to: "/tools/fta-duty-lookup?q=6109" },
  { label: "Chocolate", route: "EU → India", base: "33%", end: "0%", when: "by year 6", to: "/tools/fta-duty-lookup?dir=in&q=1806" },
  { label: "Wine", route: "EU → India", base: "150%", end: "20–30%", when: "by year 8", to: "/tools/fta-duty-lookup?dir=in&q=wine" },
];

const LANGS = ["FR", "DE", "ES", "IT", "NL", "PL", "PT", "SV"];
const MARKETS = [
  ["IN", "India"],
  ["DE", "Germany"],
  ["FR", "France"],
  ["GB", "United Kingdom"],
  ["CH", "Switzerland"],
  ["US", "United States"],
];

const WEEKS = [
  [0, 7, "Next 7 days"],
  [8, 14, "8–14 days"],
  [15, 21, "15–21 days"],
  [22, 30, "22–30 days"],
];

function FundingPanel({ calls, total, saved }) {
  const next = calls[0];
  const { ms, now } = useTimeLeft(next.deadline);
  const live = ms < LIVE_WITHIN;
  const weeks = WEEKS.map(([from, to, label]) => ({
    label,
    count: calls.filter((c) => {
      const d = daysLeft(c.deadline, now);
      return d >= from && d <= to;
    }).length,
  }));
  const most = Math.max(1, ...weeks.map((w) => w.count));
  return (
    <div className="grid gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 sm:grid-cols-2 sm:p-5">
      <div className="min-w-0">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-saffron-300">Next deadline</p>
        <p role="timer" aria-label={spoken(ms)} className="mt-1 font-mono text-[34px] font-semibold leading-none tracking-tight text-white tabular">
          {live ? (clock(ms) ?? "Closed") : `${daysLeft(next.deadline, now)} days`}
        </p>
        <a href={next.url} target="_blank" rel="noopener noreferrer" className="mt-2 line-clamp-2 text-[14px] text-white/80 hover:text-white">
          {next.title}
        </a>
        {saved > 0 && (
          <p className="mt-3 flex items-center gap-1 text-[13px] text-saffron-300">
            <Bookmark size={12} fill="currentColor" aria-hidden="true" />
            {saved} saved
          </p>
        )}
      </div>
      <div className="min-w-0 border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
        <p className="text-[13px] text-white/75">
          <strong className="text-[15px] font-semibold text-white">{total}</strong> calls close in the next 30 days
        </p>
        <ul className="mt-3 space-y-2">
          {weeks.map((w, i) => (
            <li key={w.label} className="grid grid-cols-[5.5rem_1fr_1.75rem] items-center gap-2 text-[12px]">
              <span className="text-white/65">{w.label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-white/10">
                <span className={`block h-full rounded-full ${i === 0 ? "bg-saffron-400" : "bg-white/45"}`} style={{ width: `${(w.count / most) * 100}%` }} />
              </span>
              <span className="text-right font-semibold text-white tabular">{w.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FundingLive() {
  const closing = useClosingCalls();
  const { list } = useSavedCalls();
  if (closing.phase === "error" || (closing.phase === "done" && !closing.calls.length)) return null;
  if (closing.phase === "loading") return <div className="h-[150px] animate-pulse rounded-2xl bg-white/[0.06]" />;
  return <FundingPanel calls={closing.calls} total={closing.total} saved={list.length} />;
}

function DutyLive() {
  return (
    <>
      <ul className="space-y-2">
        {DUTY_EXAMPLES.map((d) => (
          <li key={d.label}>
            <Link to={d.to} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-saffron-100 transition hover:ring-saffron-300">
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold text-ink">{d.label}</span>
                <span className="block truncate text-[12px] text-ink-500">
                  {d.route} · {d.when}
                </span>
              </span>
              <span className="flex shrink-0 items-baseline gap-1.5 tabular">
                <s className="text-[14px] font-semibold text-saffron-700 decoration-2">{d.base}</s>
                <ArrowRight size={12} className="self-center text-ink-400" aria-hidden="true" />
                <span className="text-[18px] font-bold text-verified">{d.end}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] text-ink-500">As negotiated. The agreement is not yet in force.</p>
    </>
  );
}

function CompanyLive() {
  const { limit, remaining, renews } = useFreeChecks();
  return (
    <div className="rounded-2xl bg-verified-soft/60 p-4 ring-1 ring-verified/15">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-semibold text-ink">Your free checks</span>
        <span className="text-[12px] text-ink-500">renew {renews.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}</span>
      </div>
      <div className="mt-2.5 flex gap-1" aria-hidden="true">
        {Array.from({ length: limit }, (_, i) => (
          <span key={i} className={`h-2.5 flex-1 rounded-full ${i < remaining ? "bg-verified" : "bg-ink-200"}`} />
        ))}
      </div>
      <p className="mt-2 text-[13px] text-ink-600">
        <strong className="font-semibold text-ink">
          {remaining} of {limit}
        </strong>{" "}
        left this month
      </p>
    </div>
  );
}

function FreeLine({ text }) {
  return (
    <p className="flex gap-2 rounded-2xl bg-verified-soft/60 p-4 text-[14px] leading-snug text-ink-700">
      <Check size={16} className="mt-0.5 shrink-0 text-verified" aria-hidden="true" />
      {text}
    </p>
  );
}

function TranslateLive() {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Some of the 21 languages">
      {LANGS.map((code) => (
        <li key={code} className="rounded-lg bg-eu-50 px-2 py-1 font-mono text-[12px] font-semibold text-eu-700">
          {code}
        </li>
      ))}
      <li className="rounded-lg bg-ink-50 px-2 py-1 text-[12px] font-semibold text-ink-500">+{21 - LANGS.length} more</li>
    </ul>
  );
}

function MarketsLive() {
  return (
    <ul className="flex flex-wrap gap-2">
      {MARKETS.map(([code, name]) => (
        <li key={code}>
          <Link to={`/tools/markets?country=${code}`} className="chip-soft !px-3.5 !py-1.5 !text-[13px] hover:border-eu-200 hover:bg-eu-50 hover:text-eu-700">
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// The core services, up front and free to use: the pitch is one place for everything
// EU–India, for businesses and for public bodies on both sides.
export default function Services() {
  return (
    <section aria-labelledby="svc-h" className="bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow">One place for EU–India business</p>
          <h2 id="svc-h" className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
            Everything you need to work across both markets. <span className="text-gradient italic">Free to start.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-600">
            Advisers, funding, verification, wallet ID requests, translation, markets, company checks and import duties. No card, and most of it needs no account.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 sm:grid-flow-row-dense lg:grid-cols-3">
          <ServiceCard service={byId.funding} tone="dark" className="sm:col-span-2">
            <FundingLive />
          </ServiceCard>
          <ServiceCard service={byId.duties} tone="warm">
            <DutyLive />
          </ServiceCard>
          <IdRequestCard />
          <ServiceCard service={byId.company}>
            <CompanyLive />
          </ServiceCard>
          <ServiceCard service={byId.advisers}>
            <FreeLine text={byId.advisers.free} />
          </ServiceCard>
          <ServiceCard service={byId.translate}>
            <TranslateLive />
          </ServiceCard>
          <ServiceCard service={byId.ebsi}>
            <FreeLine text={byId.ebsi.free} />
          </ServiceCard>
          <ServiceCard service={byId.markets} className="lg:col-span-2">
            <MarketsLive />
          </ServiceCard>
        </ul>

        <div className="mt-10 flex flex-col gap-5 border-t border-ink-200/70 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[14px] text-ink-600">
            <span className="font-semibold text-ink">Built for:</span> {AUDIENCES.join(" · ")}
          </p>
          <Link to="/services" className="btn-line self-start lg:self-auto">
            See every service and what is free
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
