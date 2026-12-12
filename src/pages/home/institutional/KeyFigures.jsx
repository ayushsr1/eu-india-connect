import { goodsTradeSeries } from "../../../content/trade-and-economy/eu-india-trade/goodsTradeSeries";
import useEurInr from "../../../components/common/useEurInr";
import SectionHead from "./SectionHead";
import TradeChart from "./TradeChart";

const first = goodsTradeSeries[0];
const last = goodsTradeSeries[goodsTradeSeries.length - 1];
const fmtDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Figure({ value, label, source, accent }) {
  return (
    <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.1]">
      <p className={`text-[38px] font-semibold leading-none tracking-tight tabular ${accent ? "text-saffron-300" : "text-white"}`}>{value}</p>
      <p className="mt-3 text-[14px] leading-snug text-white/80">{label}</p>
      <p className="mt-1 text-[12px] text-white/50">{source}</p>
    </div>
  );
}

export default function KeyFigures() {
  const fx = useEurInr();

  return (
    <section aria-labelledby="figures-h" className="relative isolate overflow-hidden bg-dark-mesh py-16 lg:py-24">
      <div className="wrap">
        <SectionHead
          id="figures-h"
          tone="dark"
          eyebrow="By the numbers"
          title="The partnership in numbers"
          intro="Two decades of goods trade, the balance between both sides and today’s exchange rate."
          link="/explore-trade-data"
          linkLabel="All trade data"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 self-start lg:col-span-5">
            <Figure accent value={`€${Math.round(last.total / 1000)}bn`} label={`EU–India goods trade in ${last.year}`} source="Eurostat" />
            <Figure value={`${(last.total / first.total).toFixed(1)}×`} label={`Growth in goods trade since ${first.year}`} source="Eurostat" />
            <Figure
              value={`${last.balance < 0 ? "−" : "+"}€${Math.abs(last.balance / 1000).toFixed(1)}bn`}
              label={`EU goods trade balance with India, ${last.year}`}
              source="Eurostat"
            />
            {fx ? (
              <Figure value={fx.latest.rate.toFixed(2)} label="Rupees per euro" source={`ECB reference rate, ${fmtDate(fx.latest.date)}`} />
            ) : (
              <Figure value={`€${(last.imports / 1000).toFixed(1)}bn`} label={`EU imports from India, ${last.year}`} source="Eurostat" />
            )}
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-2xl sm:p-7 lg:col-span-7">
            <TradeChart />
          </div>
        </div>
      </div>
    </section>
  );
}
