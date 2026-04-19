import HeroCarousel from "../pages/home/home-hero/HomeHeroCarousel";
import AudienceSelector from "../pages/home/AudienceSelector";
import ImpactSnapshot from "../pages/home/ImpactSnapshot";
import InteractiveDashboard from "../pages/home/InteractiveDashboard";
import TradeDataInsights from "../pages/home/TradeData";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>EU-India Dashboard | Trade & FTA Insights</title>
        <meta
          name="description"
          content="Explore EU-India trade, FTA impact, investment drivers, and economic insights."
        />
        <link rel="canonical" href="https://euindiaconnect.com/" />
      </Helmet>

      <section>
        <HeroCarousel />
      </section>

      <div className="flex flex-col w-full overflow-hidden">
        <section id="audience" className="section bg-surface">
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

        <section id="trade-data" className="section bg-surface">
          <div className="section-container">
            <TradeDataInsights />
          </div>
        </section>

      </div>
    </>
  );
}