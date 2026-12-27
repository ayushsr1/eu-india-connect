import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AUDIENCES, SERVICES } from "../../../content/services";
import ServiceCard from "./ServiceCard";
import IdRequestCard from "./IdRequestCard";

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

const TOPICS = ["Hydrogen", "Artificial intelligence", "Health", "Climate", "Digital", "Agriculture", "Culture"];
const REGISTERS = [
  ["EU VIES", "VAT numbers in all 27 member states"],
  ["GLEIF", "Legal Entity Identifiers, worldwide"],
];

function FundingTopics() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Search calls by topic">
      {TOPICS.map((t) => (
        <li key={t}>
          <Link
            to={`/misc/eu-funding-and-tenders?q=${encodeURIComponent(t.toLowerCase())}`}
            className="inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white ring-1 ring-white/15 transition hover:bg-white/20"
          >
            {t}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function DutyLive() {
  return (
    <>
      <ul className="grid gap-2 sm:grid-cols-3">
        {DUTY_EXAMPLES.map((d) => (
          <li key={d.label}>
            <Link to={d.to} className="flex h-full flex-col justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-saffron-100 transition hover:ring-saffron-300">
              <span className="min-w-0">
                <span className="block text-[14px] font-semibold text-ink">{d.label}</span>
                <span className="block truncate text-[12px] text-ink-500">
                  {d.route} · {d.when}
                </span>
              </span>
              <span className="flex items-baseline gap-1.5 tabular">
                <s className="text-[14px] font-semibold text-saffron-700 decoration-2">{d.base}</s>
                <ArrowRight size={12} className="self-center text-ink-400" aria-hidden="true" />
                <span className="text-[20px] font-bold text-verified">{d.end}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[12px] text-ink-500">As negotiated. The agreement is not yet in force.</p>
    </>
  );
}

function Registers() {
  return (
    <ul className="space-y-2">
      {REGISTERS.map(([name, what]) => (
        <li key={name} className="flex items-baseline gap-2 text-[13px] text-ink-600">
          <span className="rounded-md bg-verified-soft px-2 py-0.5 text-[12px] font-semibold text-verified">{name}</span>
          {what}
        </li>
      ))}
    </ul>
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

// The core services, each with one look at what it does and one way in.
export default function Services() {
  return (
    <section aria-labelledby="svc-h" className="bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow">One place for EU–India business</p>
          <h2 id="svc-h" className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
            Everything you need to work across both markets.
          </h2>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 sm:grid-flow-row-dense lg:grid-cols-3">
          <ServiceCard service={byId.duties} tone="warm" className="sm:col-span-2">
            <DutyLive />
          </ServiceCard>
          <ServiceCard service={byId.funding} tone="dark">
            <FundingTopics />
          </ServiceCard>
          <IdRequestCard />
          <ServiceCard service={byId.company}>
            <Registers />
          </ServiceCard>
          <ServiceCard service={byId.advisers} />
          <ServiceCard service={byId.translate}>
            <TranslateLive />
          </ServiceCard>
          <ServiceCard service={byId.markets} className="sm:col-span-2 lg:col-span-3">
            <MarketsLive />
          </ServiceCard>
        </ul>

        <div className="mt-10 flex flex-col gap-5 border-t border-ink-200/70 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[14px] text-ink-600">
            <span className="font-semibold text-ink">Built for:</span> {AUDIENCES.join(" · ")}
          </p>
          <Link to="/services" className="btn-line self-start lg:self-auto">
            See all services
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
