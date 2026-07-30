import InvestmentOverview from "../../components/sections/trade-and-economy/investment-flows/InvestmentOverview";
import GlobalGateway from "../../components/sections/trade-and-economy/investment-flows/GlobalGateway";
import InvestmentSources from "../../components/sections/trade-and-economy/investment-flows/InvestmentSources";
import FDI from "../../components/sections/trade-and-economy/investment-flows/FDI";
import KeySectors from "../../components/sections/trade-and-economy/investment-flows/KeySectors";
import SEO from "../../components/common/SEO";

export default function InvestmentFlows() {
  return (
    <>
      <SEO
        title="EU-India Foreign Direct Investment (FDI) & Capital Flows"
        description="Track EU investment stock in India, cumulative FDI inflows, top investing EU member states, and key growth sectors under the Free Trade Agreement"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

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