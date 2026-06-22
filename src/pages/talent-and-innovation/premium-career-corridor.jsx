import { Helmet } from "react-helmet-async";
import PeopleHero from "../../components/sections/talent-and-innovation/premium-career-corridor/PeopleHero";
import TalentPipelines from "../../components/sections/talent-and-innovation/premium-career-corridor/TalentPipelines";
import StrategicEnablers from "../../components/sections/talent-and-innovation/premium-career-corridor/StrategicEnablers";
import PolicyArchitecture from "../../components/sections/talent-and-innovation/premium-career-corridor/PolicyArchitecture";
import BottomLine from "../../components/sections/talent-and-innovation/premium-career-corridor/BottomLine";

export default function PremiumCareerCorridor() {
  return (
    <>
      <Helmet>
        <title>Premium Career Corridor | EU-India Connect</title>
        <meta
          name="description"
          content="Discover the premium career opportunities and corporate talent networks bridging Europe and India."
        />
        <meta property="og:title" content="EU-India Premium Career Corridor" />
        <meta
          property="og:description"
          content="Strengthening the human bridge between Europe and India through cultural and educational exchange."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/premium-career-corridor" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/premium-career-corridor" />
      </Helmet>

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