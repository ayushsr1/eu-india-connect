import TradeOverview from "../../components/sections/trade-and-economy/eu-india-trade/TradeOverview";
import TradeFramework from "../../components/sections/trade-and-economy/eu-india-trade/TradeFramework";
import SectorBreakdown from "../../components/sections/trade-and-economy/eu-india-trade/SectorBreakdown";
import SupplyChains from "../../components/sections/trade-and-economy/eu-india-trade/SupplyChains";
import SustainableTrade  from "../../components/sections/trade-and-economy/eu-india-trade/SustainableTrade";
import { Helmet } from "react-helmet-async";

export default function EUIndiaTrade() {
  return (
    <>
      <Helmet>
        <title>EU–India Trade Relations | Strategic Partnership 2026</title>
        <meta
          name="description"
          content="Comprehensive analysis of EU–India trade relations, including sectoral breakdown, supply chain resilience, and sustainable trade frameworks."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/eu-india-trade"
        />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">
        
        {/* Trade Overview */}
        <section id="overview" className="section border-b border-border">
          <div className="section-container">
            <TradeOverview />
          </div>
        </section>

        {/* Trade Framework */}
        <section id="framework" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <TradeFramework />
          </div>
        </section>

        {/* Sector Breakdown */}
        <section id="sectors" className="section border-b border-border relative">
          <div className="section-container">
            <SectorBreakdown />
          </div>
        </section>

        {/* Supply Chains */}
        <section id="supply-chains" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <SupplyChains />
          </div>
        </section>

        {/* Sustainable Trade */}
        <section id="sustainable-trade" className="section bg-gradient-to-br from-primary/5 to-secondary/5 border-b border-border">
          <div className="section-container">
            <SustainableTrade />
          </div>
        </section>

      </main>
    </>
  );
}