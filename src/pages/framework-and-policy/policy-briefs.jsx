import FTAAndTrade from "../../components/sections/framework-and-policy/policy-briefs/FTAAndTrade";
// import   from "../../../components/sections/insights/policy-briefs/ProsperitySection";
// import   from "../../../components/sections/insights/policy-briefs/TechInnovation";
// import   from "../../../components/sections/insights/policy-briefs/ConnectivitySection";
import { Helmet } from "react-helmet-async";

export default function PolicyBriefs() {
  return (
    <>
    <Helmet>
        <title>EU–India Policy Briefs | Trade, Digital & Strategic Insights</title>

        <meta
          name="description"
          content="Explore EU–India policy briefs covering trade and investment, digital and technology, and strategic and geopolitical cooperation."
        />

        <link
          rel="canonical"
          href="https://euindiaconnect.com/framework-and-policy/policy-briefs"
        />

        {/* Optional */}
        <meta property="og:title" content="EU–India Policy Briefs" />
        <meta
          property="og:description"
          content="Key policy insights on EU–India trade, digital cooperation, and strategic relations."
        />
      </Helmet>
      <main>
      <FTAAndTrade/>
      </main>
    </>
  );
}