import TradeOverview from "../../components/sections/trade-and-economy/eu-india-trade/TradeOverview";
import TradeFramework from "../../components/sections/trade-and-economy/eu-india-trade/TradeFramework";
import SectorBreakdown from "../../components/sections/trade-and-economy/eu-india-trade/SectorBreakdown";
import SupplyChains from "../../components/sections/trade-and-economy/eu-india-trade/SupplyChains";
import SustainableTrade  from "../../components/sections/trade-and-economy/eu-india-trade/SustainableTrade";

export default function EUIndiaTrade() {
  return (
    <>
      <TradeOverview />
      <TradeFramework />
      <SectorBreakdown/>
      <SupplyChains/>
      <SustainableTrade/>
    </>
  );
}