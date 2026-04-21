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
        <meta property="og:title" content="EU–India Trade & Economy" />
        <meta
          property="og:description"
          content="Explore the EU–India trade partnership and economic landscape."
        />
      </Helmet>

      <TradeOverview />
      <TradeFramework />
      <SectorBreakdown/>
      <SupplyChains/>
      <SustainableTrade/>
      </>
  );
}