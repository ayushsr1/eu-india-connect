import SEO from "../components/common/SEO";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import Start from "./home/start/Start";
import Services from "./home/start/Services";
import TrustBar from "./home/start/TrustBar";
import Opportunity from "./home/start/Opportunity";
import WhatsNew from "./home/start/WhatsNew";
import NextSteps from "./home/start/NextSteps";

// The homepage, top to bottom: the opportunity and what to do now (with deadlines that
// will not wait), the core services free to start, why the site can be trusted, the numbers,
// the news, and what is free against what membership adds.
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
        description="One place for EU–India business: vetted advisers, EU funding, EBSI verification, EU translation, live stock markets and company checks. Free to start, from official sources."
        canonical="https://euindiaconnect.com/"
      />

      <Start />
      <Services />
      <TrustBar />
      <Opportunity />
      <WhatsNew />
      <NextSteps />
    </>
  );
}
