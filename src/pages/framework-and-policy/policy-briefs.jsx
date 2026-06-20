import FoundationalCommitments from "../../components/sections/framework-and-policy/policy-briefs/FoundationalCommitments";
import PolicyProgressMatrix from "../../components/sections/framework-and-policy/policy-briefs/PolicyProgressMatrix";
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
        <meta property="og:title" content="EU–India Policy Briefs" />
        <meta
          property="og:description"
          content="Key policy insights on EU–India trade, digital cooperation, and strategic relations."
        />
      </Helmet>
      
      <main className="w-full bg-surface dark:bg-slate-950">
        <FoundationalCommitments />
        <PolicyProgressMatrix />
      </main>
    </>
  );
}