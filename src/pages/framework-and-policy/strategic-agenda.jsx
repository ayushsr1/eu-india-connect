// app/strategic-agenda/page.jsx
import HeroStrategicAgenda from "../../components/sections/framework-and-policy/strategic-agenda/HeroStrategicAgenda";
import ProsperitySection from "../../components/sections/framework-and-policy/strategic-agenda/ProsperitySection"
import TechInnovation from "../../components/sections/framework-and-policy/strategic-agenda/TechInnovation";
import ConnectivitySection from "../../components/sections/framework-and-policy/strategic-agenda/ConnectivitySection";

export default function StrategicAgenda() {
  return (
    <main>
      <HeroStrategicAgenda />
      <ProsperitySection />
      <TechInnovation/>
      <ConnectivitySection/>
    </main>
  );
}