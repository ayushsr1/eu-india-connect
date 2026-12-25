import SEO from "../components/common/SEO";
import { getPillarFromHostname } from "../utils/subdomain";
import PillarDashboard from "./pillars/PillarDashboard";
import Start from "./home/start/Start";
import WhatsNew from "./home/start/WhatsNew";
import NextSteps from "./home/start/NextSteps";

// The homepage does one job: send each visitor to the right tool in one click.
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
      <WhatsNew />
      <NextSteps />
    </>
  );
}
