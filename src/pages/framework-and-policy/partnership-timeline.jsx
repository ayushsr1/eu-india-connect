import PartnershipTimeline from "../../components/sections/framework-and-policy/partnership-timeline/PartnershipTimeline";
// import   from "../../../components/sections/insights/policy-briefs/ProsperitySection";
// import   from "../../../components/sections/insights/policy-briefs/TechInnovation";
// import   from "../../../components/sections/insights/policy-briefs/ConnectivitySection";
import { Helmet } from "react-helmet-async";

export default function PolicyBriefs() {
  return (
    <>
    <Helmet>
        <title>EU–India Partnership Timeline | Key Milestones & Developments</title>

        <meta
          name="description"
          content="Explore the EU–India partnership timeline highlighting key milestones, agreements, and developments in bilateral relations."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/framework-and-policy/partnership-timeline"
        />

        {/* Optional */}
        <meta property="og:title" content="EU–India Partnership Timeline" />
        <meta
          property="og:description"
          content="Key milestones in EU–India cooperation and relations."
        />
      </Helmet>      
      <main>
        <PartnershipTimeline/>
      </main>
    </>
  );
}