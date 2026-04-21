import HeroStrategicAgenda from "../../components/sections/framework-and-policy/strategic-agenda/HeroStrategicAgenda";
import ProsperitySection from "../../components/sections/framework-and-policy/strategic-agenda/ProsperitySection";
import TechInnovation from "../../components/sections/framework-and-policy/strategic-agenda/TechInnovation";
import ConnectivitySection from "../../components/sections/framework-and-policy/strategic-agenda/ConnectivitySection";
import { Helmet } from "react-helmet-async";

export default function StrategicAgenda() {
  return (
    <>
      <Helmet>
        <title>EU–India Strategic Agenda | Connectivity, Innovation & Growth</title>

        <meta
          name="description"
          content="Explore the EU–India Strategic Agenda covering prosperity, technology innovation, connectivity, and long-term policy cooperation."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/framework-and-policy/strategic-agenda"
        />

        {/* Optional */}
        <meta property="og:title" content="EU–India Strategic Agenda" />
        <meta
          property="og:description"
          content="Insights into EU–India cooperation on innovation, connectivity, and strategic growth."
        />
      </Helmet>

      <main>
        <HeroStrategicAgenda />
        <ProsperitySection />
        <TechInnovation />
        <ConnectivitySection />
      </main>
    </>
  );
}