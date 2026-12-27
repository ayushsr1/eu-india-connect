import SEO from "../components/common/SEO";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import Start from "./home/start/Start";
import Services from "./home/start/Services";
import TrustBar from "./home/start/TrustBar";
import Opportunity from "./home/start/Opportunity";
import WhatsNew from "./home/start/WhatsNew";
import Briefings from "./home/start/Briefings";
import NextSteps from "./home/start/NextSteps";

// The homepage, top to bottom: one box to start any service, the next funding deadlines,
// the core services, why the site can be trusted, the numbers, the news, the briefings
// (trade, talent, pillars, policy), and what membership adds.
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
        description="One place for EU–India business: import duties under the trade deal, EU funding, checks on new companies and contacts, consultants and advisers, EU translation and live stock markets, from official sources."
        canonical="https://euindiaconnect.com/"
      />

      <Start />
      <Services />
      <TrustBar />
      <Opportunity />
      <WhatsNew />
      <Briefings />
      <NextSteps />
    </>
  );
}
