import MarketAccessOverview from "../../components/sections/trade-and-economy/market-access/MarketAccessOverview";
import TariffsAndTradeRules from "../../components/sections/trade-and-economy/market-access/TariffsAndTradeRules";
import RegulatoryCooperation from "../../components/sections/trade-and-economy/market-access/RegulatoryCooperation";
import SMEOpportunities from "../../components/sections/trade-and-economy/market-access/SMEOpportunities";
import CustomsAndStandards from "../../components/sections/trade-and-economy/market-access/CustomsAndStandards";
import { Helmet } from "react-helmet-async";

export default function MarketAccess() {
  return (
    <>
      <Helmet>
        <title>EU–India Market Access | Tariffs, Regulations & SME Opportunities</title>

        <meta
          name="description"
          content="Explore EU–India market access including tariffs, trade rules, regulatory cooperation, customs standards, and SME opportunities."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/market-access"
        />

        {/* Optional */}
        <meta property="og:title" content="EU–India Market Access" />
        <meta
          property="og:description"
          content="Insights into tariffs, trade rules, and regulatory cooperation between the EU and India."
        />
      </Helmet>

      <MarketAccessOverview />
      <TariffsAndTradeRules />
      <RegulatoryCooperation />
      <SMEOpportunities />
      <CustomsAndStandards />
    </>
  );
}