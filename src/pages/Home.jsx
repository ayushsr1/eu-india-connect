import SEO from "../components/common/SEO";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import Start from "./home/start/Start";
import TrustBar from "./home/start/TrustBar";
import Opportunity from "./home/start/Opportunity";
import WhatsNew from "./home/start/WhatsNew";
import NextSteps from "./home/start/NextSteps";

// The homepage, top to bottom: the opportunity and what to do now (with deadlines
// that will not wait), why the site can be trusted, the numbers, the news, and help.
// The older sections (ticker, briefing, slideshow, key figures, latest work, events,
// data tools, services, about) are still in ./home/institutional but no longer shown here.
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

      <Start />
      <TrustBar />
      <Opportunity />
      <WhatsNew />
      <NextSteps />
    </>
  );
}
