import TradeOverview from "../../components/sections/trade-and-economy/eu-india-trade/TradeOverview";
import TradeFramework from "../../components/sections/trade-and-economy/eu-india-trade/TradeFramework";
import SectorBreakdown from "../../components/sections/trade-and-economy/eu-india-trade/SectorBreakdown";
import SupplyChains from "../../components/sections/trade-and-economy/eu-india-trade/SupplyChains";
import SustainableTrade from "../../components/sections/trade-and-economy/eu-india-trade/SustainableTrade";
import MarketEntryChecklist from "../../components/sections/trade-and-economy/eu-india-trade/MarketEntryChecklist";
import TradeBodiesDirectory from "../../components/sections/trade-and-economy/eu-india-trade/TradeBodiesDirectory";
import { Helmet } from "react-helmet-async";

export default function EUIndiaTrade() {
  return (
    <>
      <Helmet>
        <title>EU–India Trade Relations 2026: FTA Status, Sector Opportunities & Market Entry Guide</title>
        <meta
          name="description"
          content="Explore EU–India trade relations: FTA 2026 status, top sector opportunities (automotive, pharma, tech), step-by-step market entry guide for EU companies in India, and a directory of European chambers of commerce in India."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/eu-india-trade"
        />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">

        {/* 1. FACTS — Trade Overview KPIs */}
        <section id="overview" className="section border-b border-border">
          <div className="section-container">
            <TradeOverview />
          </div>
        </section>

        {/* 2. POLICY IN PLACE — FTA, TTC, Chambers Framework */}
        <section id="framework" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <TradeFramework />
          </div>
        </section>

        {/* 3. OPPORTUNITIES — Sector Breakdown */}
        <section id="sectors" className="section border-b border-border relative">
          <div className="section-container">
            <SectorBreakdown />
          </div>
        </section>

        {/* 4. EXECUTION — Step-by-Step Market Entry Checklist */}
        <section id="market-entry" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <MarketEntryChecklist />
          </div>
        </section>

        {/* 5. BODIES RESPONSIBLE — EU Chambers & Trade Bodies Directory */}
        <section id="trade-bodies" className="section border-b border-border">
          <div className="section-container">
            <TradeBodiesDirectory />
          </div>
        </section>

        {/* 6. SUPPLY CHAINS — Supporting context */}
        <section id="supply-chains" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <SupplyChains />
          </div>
        </section>

        {/* 7. SUSTAINABLE TRADE */}
        <section id="sustainable-trade" className="section bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
          <div className="section-container">
            <SustainableTrade />
          </div>
        </section>

      </main>
    </>
  );
}