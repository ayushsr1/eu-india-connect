import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { goodsTradeSeries } from "../../../content/trade-and-economy/eu-india-trade/goodsTradeSeries";

const first = goodsTradeSeries[0];
const last = goodsTradeSeries[goodsTradeSeries.length - 1];

const FIGURES = [
  { value: `€${Math.round(last.total / 1000)}bn`, label: `Goods traded between the EU and India in ${last.year}`, source: "Eurostat" },
  { value: `${(last.total / first.total).toFixed(1)}×`, label: `Growth in that trade since ${first.year}`, source: "Eurostat" },
  { value: "95%+", label: "Of goods exports set for tariff cuts or removal under the agreement", source: "PIB, 4 September 2026" },
];

// Three sourced numbers that say the window is open, and that others are already using it.
export default function Opportunity() {
  return (
    <section aria-labelledby="opp-h" className="bg-dark-mesh py-14 text-white lg:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="opp-h" className="display max-w-2xl text-[clamp(1.9rem,3vw,2.6rem)] !leading-[1.1]">
            The window is open. <span className="text-saffron-300">Your competitors already know it.</span>
          </h2>
          <Link to="/fta-2026" className="inline-flex items-center gap-2 text-[15px] font-semibold text-white/90 hover:text-white">
            What the agreement changes
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {FIGURES.map((f) => (
            <div key={f.label} className="border-t border-white/15 pt-5">
              <dt className="sr-only">{f.label}</dt>
              <dd className="text-[52px] font-semibold leading-none tracking-tight tabular">{f.value}</dd>
              <dd className="mt-3 max-w-xs text-[15px] leading-snug text-white/80">{f.label}</dd>
              <dd className="mt-1 text-[12px] text-white/50">Source: {f.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
