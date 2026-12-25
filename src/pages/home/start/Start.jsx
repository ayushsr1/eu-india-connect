import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarClock, Handshake, Percent } from "lucide-react";
import { apiJson } from "../../../utils/api";

const TONES = {
  eu: "bg-eu-50 text-eu-700",
  saffron: "bg-saffron-50 text-saffron-700",
  green: "bg-verified-soft text-verified",
  ink: "bg-ink-50 text-ink-700",
};

function Door({ to, icon, tone, title, text, fact }) {
  return (
    <li>
      <Link
        to={to}
        className="group flex h-full flex-col rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-eu-200 hover:shadow-xl"
      >
        <span className={`icon-tile ${TONES[tone]}`} aria-hidden="true">
          {icon}
        </span>
        <h3 className="mt-5 font-display text-[26px] leading-[1.1] text-ink">{title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{text}</p>
        <p className="mt-auto pt-6 text-[13px] font-medium text-ink-500">{fact}</p>
        <span className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-eu-700 transition-all group-hover:gap-3">
          Start
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}

// One sentence on top, then four doors. Each door is one task and goes to a page that does only that.
export default function Start() {
  const [calls, setCalls] = useState({ phase: "loading" });

  useEffect(() => {
    let live = true;
    apiJson("/api/tenders?days=30", { auth: true })
      .then((data) => live && setCalls({ phase: "done", total: data.total }))
      .catch(() => live && setCalls({ phase: "error" }));
    return () => {
      live = false;
    };
  }, []);

  const fundingFact =
    calls.phase === "done" ? (
      <>
        <strong className="font-semibold text-ink">{calls.total}</strong> {calls.total === 1 ? "call closes" : "calls close"} in the next 30 days
      </>
    ) : calls.phase === "loading" ? (
      <span className="inline-block h-3 w-40 animate-pulse rounded bg-ink-100 align-middle" aria-label="Loading" />
    ) : (
      "Sorted by closing date"
    );

  return (
    <section className="relative isolate overflow-hidden bg-hero-mesh" aria-labelledby="start-h">
      <div className="wrap pb-14 pt-12 lg:pb-20 lg:pt-20">
        <h1 id="start-h" className="display reveal max-w-4xl text-[clamp(2.4rem,5vw,4.25rem)] !leading-[1.04] text-ink">
          Find funding, check companies and look up import duties between{" "}
          <span className="text-gradient italic">the EU and India</span>.
        </h1>
        <p className="reveal reveal-2 mt-5 max-w-2xl text-[19px] leading-relaxed text-ink-600">
          Each one takes a single step, and everything comes from official EU and Indian sources.
        </p>

        <h2 className="sr-only">What would you like to do?</h2>
        <ul className="reveal reveal-3 mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Door
            to="/misc/eu-funding-and-tenders"
            icon={<CalendarClock size={22} />}
            tone="eu"
            title="Find EU funding"
            text="See which EU grants and tenders close soonest, and search them by keyword."
            fact={fundingFact}
          />
          <Door
            to="/tools/company-lookup"
            icon={<Building2 size={22} />}
            tone="saffron"
            title="Check a company"
            text="Confirm an EU company is really registered before you sign, ship or pay."
            fact="Registers of all 27 EU countries"
          />
          <Door
            to="/tools/fta-duty-lookup"
            icon={<Percent size={22} />}
            tone="green"
            title="Look up import duties"
            text="See the customs duty on a product under the EU–India agreement, year by year."
            fact="Search by product name or code"
          />
          <Door
            to="/fta-2026"
            icon={<Handshake size={22} />}
            tone="ink"
            title="Understand the trade deal"
            text="What the EU–India free trade agreement changes, explained in plain language."
            fact="Concluded on 27 January 2026"
          />
        </ul>

        <p className="meta mt-8">Sources: European Commission · Eurostat · European Central Bank · EU VIES · GLEIF</p>
      </div>
    </section>
  );
}
