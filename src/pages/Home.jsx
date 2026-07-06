import HeroCarousel from "../pages/home/home-hero/HomeHeroCarousel";
import AudienceSelector from "../pages/home/AudienceSelector";
import ImpactSnapshot from "../pages/home/ImpactSnapshot";
import InteractiveDashboard from "../pages/home/InteractiveDashboard";
import TradeDataInsights from "../pages/home/TradeData";
import { Helmet } from "react-helmet-async";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import carousel1 from "../assets/images/carousel_1.webp";

export default function Home() {
  const activePillar = getPillarFromHostname();

  if (activePillar) {
    return <PillarDashboard pillar={activePillar} />;
  }

  return (
    <>
      <Helmet>
        <title>EU-India Connect | Trade & FTA Insights Dashboard</title>
        <meta
          name="description"
          content="Explore EU-India trade, FTA impact, investment drivers, and economic insights."
        />
        <link rel="canonical" href="https://euindiaconnect.com/" />
        <link rel="preload" as="image" href={carousel1} fetchpriority="high" />
      </Helmet>

      <section>
        <HeroCarousel />
      </section>

      <div className="flex flex-col w-full overflow-hidden">
        <section id="audience" className="section bg-white">
          <div className="section-container">
            <AudienceSelector />
          </div>
        </section>

        <section id="dashboard" className="section bg-surface">
          <div className="section-container">
            <InteractiveDashboard />
          </div>
        </section>

        <section id="impact" className="section bg-surface">
          <div className="section-container">
            <ImpactSnapshot />
          </div>
        </section>

        <div id="trade-data">
          <TradeDataInsights />
        </div>

      </div>
    </>
  );
}