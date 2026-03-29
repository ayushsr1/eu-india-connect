import MarketAccessOverview from "../../components/sections/trade-and-economy/market-access/MarketAccessOverview";
import TariffsAndTradeRules  from "../../components/sections/trade-and-economy/market-access/TariffsAndTradeRules";
import RegulatoryCooperation  from "../../components/sections/trade-and-economy/market-access/RegulatoryCooperation";
import  SMEOpportunities  from "../../components/sections/trade-and-economy/market-access/SMEOpportunities";
import  CustomsAndStandards   from "../../components/sections/trade-and-economy/market-access/CustomsAndStandards";

export default function MarketAccess() {
  return (
    <>
      <MarketAccessOverview/>
      <TariffsAndTradeRules  />
      <RegulatoryCooperation/>
      <SMEOpportunities/>
      <CustomsAndStandards/>
    </>
  );
}