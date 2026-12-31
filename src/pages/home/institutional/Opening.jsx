import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiJson } from "../../../utils/api";
import { useMembership, fmtDay, FREE_CHECKS } from "../../../utils/membership";
import { goodsTradeSeries } from "../../../content/trade-and-economy/eu-india-trade/goodsTradeSeries";
import { VAT_COUNTRIES } from "../../../components/consultants/vatCountries";
import { openGuide } from "../../../utils/guide";
import { useHydrated } from "../../../utils/hydration";
import { ArrowRight, Building2, CalendarClock, ShieldCheck, TrendingUp } from "lucide-react";

const TONES = {
  eu: { tile: "bg-eu-50 text-eu-600 ring-eu-100", bar: "from-eu-500 to-eu-300" },
  saffron: { tile: "bg-saffron-50 text-saffron-600 ring-saffron-100", bar: "from-saffron-500 to-saffron-300" },
  green: { tile: "bg-verified-soft text-verified ring-verified/15", bar: "from-verified to-emerald-300" },
};

const lastYear = goodsTradeSeries[goodsTradeSeries.length - 1];
const today = () => new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortDay = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function Exposure({ icon, tone, label, figure, figureNote, children, link, linkLabel, source }) {
  const Icon = icon;
  const t = TONES[tone];
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200/70 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.bar} opacity-0 transition-opacity group-hover:opacity-100`} aria-hidden="true" />
      <div className="flex items-center gap-3">
        <span className={`icon-tile ring-1 ${t.tile}`} aria-hidden="true">
          <Icon size={20} strokeWidth={2} />
        </span>
        <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-500">{label}</p>
      </div>
      <p className="mt-5 min-h-[48px] text-[48px] font-semibold leading-none tracking-tight tabular text-ink">{figure}</p>
      <p className="mt-2 text-[15px] font-medium leading-snug text-ink">{figureNote}</p>
      <div className="mt-2 text-[14px] leading-relaxed text-ink-600">{children}</div>
      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <Link to={link} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-eu-700 hover:text-eu-900">
          {linkLabel}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        <p className="meta text-right text-[12px]">{source}</p>
      </div>
    </div>
  );
}

function QuickCheck({ membership }) {
  const [country, setCountry] = useState("DE");
  const [vat, setVat] = useState("");
  const [state, setState] = useState({ phase: "idle" });

  const run = async (e) => {
    e.preventDefault();
    if (!vat.trim()) {
      setState({ phase: "error", error: "Enter the company’s VAT number." });
      return;
    }
    setState({ phase: "loading" });
    try {
      const params = new URLSearchParams({ country, vat: vat.trim() });
      const data = await apiJson(`/api/company-check?${params}`, { auth: true });
      setState({ phase: "done", data });
    } catch (err) {
      setState({ phase: err.status === 402 ? "spent" : "error", error: err.message, data: err.data });
    }
  };

  const vies = state.data?.vies;
  const allowance = state.data?.allowance;

  return (
    <section className="relative" aria-labelledby="quick-check-h">
      <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-eu-200/60 via-white/0 to-saffron-200/60 blur-2xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-3xl border border-white bg-white/90 shadow-xl ring-1 ring-ink-200/60 backdrop-blur">
      <div className="flex items-center justify-between bg-aura-gradient px-6 py-3.5 text-white">
        <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live check
        </span>
        <span className="text-[12px] text-white/70">EU VAT register · VIES</span>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-start gap-3">
          <span className="icon-tile bg-eu-50 text-eu-600 ring-1 ring-eu-100" aria-hidden="true">
            <ShieldCheck size={20} />
          </span>
          <div>
        <h2 id="quick-check-h" className="display text-[26px] leading-tight text-ink">
          Is that EU company registered?
        </h2>
        <p className="mt-1 text-[14px] text-ink-600">Ask the European Commission’s VAT register before you sign, ship or pay.</p>
          </div>
        </div>

        <form onSubmit={run} className="mt-4 grid grid-cols-[7.5rem_1fr] gap-2">
          <label className="sr-only" htmlFor="qc-country">Country</label>
          <select id="qc-country" value={country} onChange={(e) => setCountry(e.target.value)} className="field">
            {VAT_COUNTRIES.map(([code, name]) => (
              <option key={code} value={code}>{code} · {name}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="qc-vat">VAT number</label>
          <input id="qc-vat" value={vat} onChange={(e) => setVat(e.target.value)} placeholder="VAT number" className="field" autoComplete="off" />
          <button type="submit" disabled={state.phase === "loading"} className="btn-ink col-span-2 disabled:opacity-60">
            {state.phase === "loading" ? "Asking the register…" : "Check now"}
          </button>
        </form>

        <div className="mt-4 min-h-[5.5rem]" aria-live="polite">
          {state.phase === "done" && vies && (
            <div className={`rounded-xl border-l-4 px-4 py-3 ${vies.status === "valid" ? "border-verified bg-verified-soft" : vies.status === "invalid" ? "border-saffron-700 bg-saffron-50" : "border-dashed border-ink-400 bg-paper-2"}`}>
              <p className="text-[15px] font-medium text-ink">
                {vies.status === "valid" ? vies.name || "Valid VAT registration" : vies.status === "invalid" ? "No active VAT registration found" : "The register did not answer"}
              </p>
              <p className="text-[13px] text-ink-700">
                {vies.status === "valid"
                  ? vies.address || "Registered in the EU VAT Information Exchange System."
                  : vies.status === "invalid"
                    ? "VIES has no active registration for this number. Ask the company to confirm it."
                    : "Member-state databases go down from time to time. This is not a negative result."}
              </p>
            </div>
          )}
          {state.phase === "error" && <p className="text-[14px] text-saffron-800" role="alert">{state.error}</p>}
          {state.phase === "spent" && (
            <p className="text-[14px] text-ink-800" role="alert">
              {state.error} Members check without limit and can save a signed record.{" "}
              <Link to="/membership-plans" className="link-u">Start your free month</Link>
            </p>
          )}
          {state.phase === "idle" && (
            <p className="meta">
              {membership.isMember ? "Unlimited checks with your membership." : `${FREE_CHECKS} free checks a month. Members: unlimited, with signed records.`}
            </p>
          )}
          {state.phase === "done" && (
            <p className="meta mt-2">
              {allowance
                ? `${allowance.remaining} of ${allowance.limit} free checks left this month.`
                : membership.isMember
                  ? "Unlimited checks with your membership."
                  : ""}{" "}
              <Link to="/tools/company-lookup" className="link-u">Add an LEI or save a signed record</Link>
            </p>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}

function MembershipLine({ membership }) {
  if (membership.isMember) {
    return (
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={openGuide} className="btn-ink">
          Show me where to start
        </button>
        <p className="meta max-w-sm">
          Your membership runs until <strong className="font-medium text-ink">{fmtDay(membership.memberUntil)}</strong>.{" "}
          <Link to="/member-space" className="link-u">Member space</Link>
        </p>
      </div>
    );
  }
  if (membership.signedIn) {
    return (
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={openGuide} className="btn-ink">
          Show me where to start
        </button>
        <Link to="/membership-plans" className="btn-line">Renew membership</Link>
        <p className="meta max-w-sm">
          {membership.memberUntil ? `Your membership ended on ${fmtDay(membership.memberUntil)}. ` : ""}
          Free access continues: every EU funding call, {FREE_CHECKS} checks a month and headline figures.
        </p>
      </div>
    );
  }
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <button type="button" onClick={openGuide} className="btn-ink">
        Show me where to start
      </button>
      <Link to="/membership-plans" className="btn-line">
        Start your free month
      </Link>
      <p className="meta w-full sm:w-auto">No card needed.</p>
    </div>
  );
}

export default function Opening() {
  const membership = useMembership();
  const hydrated = useHydrated();
  const [calls, setCalls] = useState({ phase: "loading" });

  useEffect(() => {
    let live = true;
    apiJson("/api/tenders?days=30")
      .then((data) => live && setCalls({ phase: "done", ...data }))
      .catch(() => live && setCalls({ phase: "error" }));
    return () => {
      live = false;
    };
  }, []);

  const soonest = calls.calls?.[0];

  return (
    <section className="relative isolate overflow-hidden bg-hero-mesh" aria-labelledby="opening-h">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:radial-gradient(rgba(23,54,138,.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="wrap pb-14 pt-10 lg:pb-20 lg:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="badge">
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
            Official EU and Indian sources, in plain language
          </p>
          {/* The visitor's own date, so it is left out of the prerendered page. */}
          <p className="meta hidden md:block">{hydrated ? today() : null}</p>
        </div>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 id="opening-h" className="display text-[clamp(2.5rem,5.2vw,4.5rem)] !leading-[1.02] text-ink">
              Funding, partners and duties between <span className="text-gradient italic">the EU and India</span>, from the official sources.
            </h1>
            <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink-600">
              EU funding calls, the EU’s company registers, Eurostat trade figures and the duty schedules negotiated in the
              EU–India agreement, followed for you and explained in plain language.
            </p>
            <MembershipLine membership={membership} />
          </div>
          <div className="lg:col-span-5">
            <QuickCheck membership={membership} />
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <Exposure
            icon={CalendarClock}
            tone="eu"
            label="Deadlines"
            figure={
              calls.phase === "done" ? (
                calls.total
              ) : calls.phase === "loading" ? (
                <span className="text-[14px] text-ink-600">Asking the Commission's portal…</span>
              ) : null
            }
            figureNote={calls.phase === "error" ? "EU funding calls, sorted by closing date." : "EU funding calls close in the next 30 days."}
            link="/misc/eu-funding-and-tenders"
            linkLabel="See all calls"
            source="European Commission, Funding & Tenders Portal"
          >
            {calls.phase === "error" && "Search them by keyword and see which close first."}
            {calls.phase === "done" && soonest && (
              <>
                Soonest: <span className="text-ink">{soonest.title}</span>, closing {shortDay(soonest.deadline)}.
              </>
            )}
          </Exposure>
          <Exposure
            icon={Building2}
            tone="saffron"
            label="Counterparties"
            figure="27"
            figureNote="EU countries’ VAT registers, checked live."
            link="/tools/company-lookup"
            linkLabel="Check a company"
            source="EU VIES · GLEIF"
          >
            Enter a VAT number and see what the register holds today, with the company’s legal-entity record where one exists.
          </Exposure>
          <Exposure
            icon={TrendingUp}
            tone="green"
            label="Trade"
            figure={`€${Math.round(lastYear.total / 1000)}bn`}
            figureNote={`EU–India goods trade in ${lastYear.year}.`}
            link="/explore-trade-data"
            linkLabel="Trade data"
            source="Eurostat"
          >
            Imports, exports and the balance, year by year since {goodsTradeSeries[0].year}.
          </Exposure>
        </div>
        {!membership.isMember && (
          <p className="meta mt-8 rounded-2xl border border-ink-200/70 bg-white/70 px-5 py-4 backdrop-blur">
            Free to use: every EU funding call, {FREE_CHECKS} company checks a month and the headline figures. Members check without limit and download the full tables.{" "}
            <Link to="/membership-plans" className="link-u">
              What members get
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
