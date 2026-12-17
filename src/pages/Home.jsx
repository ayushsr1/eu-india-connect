import SEO from "../components/common/SEO";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import NewsTicker from "./home/institutional/NewsTicker";
import Opening from "./home/institutional/Opening";
import LiveBriefing from "./home/institutional/LiveBriefing";
import Lead from "./home/institutional/Lead";
import KeyFigures from "./home/institutional/KeyFigures";
import LatestWork from "./home/institutional/LatestWork";
import LatestFromCms from "./home/institutional/LatestFromCms";
import Events from "./home/institutional/Events";
import DataTools from "./home/institutional/DataTools";
import Services from "./home/institutional/Services";
import AboutBlock from "./home/institutional/AboutBlock";

export default function Home() {
  const activePillar = getPillarFromHostname();

  if (activePillar) {
    return <PillarDashboard pillar={activePillar} />;
  }

  return (
    <>
      <SEO
        title="Europe–India Trade, Policy & Innovation"
        description="Independent platform covering EU–India trade, policy, innovation, research, technology, education and strategic partnerships."
        canonical="https://euindiaconnect.com/"
      />

      <NewsTicker />
      <Opening />
      <LiveBriefing />
      <Lead />
      <KeyFigures />
      <LatestFromCms />
      <LatestWork />
      <Events />
      <DataTools />
      <Services />
      <AboutBlock />
    </>
  );
}
