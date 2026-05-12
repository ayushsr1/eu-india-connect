import InvestmentOverview from "../../components/sections/trade-and-economy/investment-flows/InvestmentOverview";
import GlobalGateway from "../../components/sections/trade-and-economy/investment-flows/GlobalGateway";
import InvestmentSources from "../../components/sections/trade-and-economy/investment-flows/InvestmentSources";
import FDI from "../../components/sections/trade-and-economy/investment-flows/FDI";
import KeySectors from "../../components/sections/trade-and-economy/investment-flows/KeySectors";
import { Helmet } from "react-helmet-async";

export default function InvestmentFlows() {
  return (
    <>
      <Helmet>
        <title>EU–India Investment Flows | FDI, Sectors & Global Gateway</title>

        <meta
          name="description"
          content="Analyse EU–India investment flows, foreign direct investment (FDI), key sectors, and Global Gateway initiatives shaping economic cooperation."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/investment-flows"
        />

        {/* Optional (recommended) */}
        <meta property="og:title" content="EU–India Investment Flows" />
        <meta
          property="og:description"
          content="Insights into FDI, investment sources, and strategic sectors in EU–India relations."
        />
      </Helmet>

      <InvestmentOverview />
      <GlobalGateway />
      <InvestmentSources />
      <FDI />
      <KeySectors />
    </>
  );
}