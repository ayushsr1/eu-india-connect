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
        <title>EU–India Investment Flows | Global Gateway & FDI</title>
        <meta
          name="description"
          content="Analyse EU–India investment flows, foreign direct investment (FDI), key sectors, and Global Gateway initiatives shaping economic cooperation."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/trade-and-economy/investment-flows"
        />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">
        
        {/* Overview */}
        <section id="overview" className="section border-b border-border">
          <div className="section-container">
            <InvestmentOverview />
          </div>
        </section>

        {/* Global Gateway */}
        <section id="global-gateway" className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <GlobalGateway />
          </div>
        </section>

        {/* Investment Sources */}
        <section id="sources" className="section border-b border-border">
          <div className="section-container">
            <InvestmentSources />
          </div>
        </section>

        {/* FDI Analysis */}
        <section id="fdi" className="section pb-12 bg-slate-50 dark:bg-slate-900 border-b border-border">
          <div className="section-container">
            <FDI />
          </div>
        </section>

        {/* Key Sectors */}
        <section id="sectors" className="section pt-12 border-b border-border">
          <div className="section-container">
            <KeySectors />
          </div>
        </section>

      </main>
    </>
  );
}