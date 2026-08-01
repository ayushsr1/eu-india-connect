import SEO from "../../components/common/SEO";
import PeopleHero from "../../components/sections/talent-and-innovation/premium-career-corridor/PeopleHero";
import TalentPipelines from "../../components/sections/talent-and-innovation/premium-career-corridor/TalentPipelines";
import StrategicEnablers from "../../components/sections/talent-and-innovation/premium-career-corridor/StrategicEnablers";
import PolicyArchitecture from "../../components/sections/talent-and-innovation/premium-career-corridor/PolicyArchitecture";
import BottomLine from "../../components/sections/talent-and-innovation/premium-career-corridor/BottomLine";

export default function PremiumCareerCorridor() {
  return (
    <>
      <SEO
        title="EU-India Premium Career Corridor & Executive Placement"
        description="Access elite executive pathways for EU-India talent. Navigate GCC expansions, high-ticket technical placement, and cross-border corporate leadership roles"
        canonical="https://euindiaconnect.com/talent-and-innovation/premium-career-corridor"      
      />

      <main className="w-full bg-surface dark:bg-slate-950">
        <PeopleHero />
        <TalentPipelines />
        <StrategicEnablers />
        <PolicyArchitecture />
        <BottomLine />
      </main>
    </>
  );
}