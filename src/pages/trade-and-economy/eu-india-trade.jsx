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
        <title>EU–India Trade Relations | Exports, Sectors & Supply Chains</title>
        <meta
          name="description"
          content="Explore EU–India trade relations including exports, sectoral breakdown, supply chains, and sustainable trade cooperation."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/eu-india-trade"
        />
        <meta property="og:title" content="EU–India Trade Relations" />
        <meta
          property="og:description"
          content="Insights into EU–India trade flows, sectors, and supply chains."
        />
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        
        {/* Trade Overview */}
        <section id="overview" className="section bg-white">
          <div className="section-container">
            <TradeOverview />
          </div>
        </section>

        {/* Trade Framework */}
        <section id="framework" className="section bg-white">
          <div className="section-container">
            <TradeFramework />
          </div>
        </section>

        {/* Sector Breakdown */}
        <section id="sectors" className="section bg-white relative">
          <div className="section-container">
            <SectorBreakdown />
          </div>
        </section>

        {/* Supply Chains */}
        <section id="supply-chains" className="section bg-gray-50 border-y border-gray-200">
          <div className="section-container">
            <SupplyChains />
          </div>
        </section>

        {/* Sustainable Trade */}
        <section id="sustainable-trade" className="section bg-gradient-to-br from-emerald-50/40 to-teal-50/20 border-y border-emerald-100/50">
          <div className="section-container">
            <SustainableTrade />
          </div>
        </section>

      </div>
    </>
  );
}