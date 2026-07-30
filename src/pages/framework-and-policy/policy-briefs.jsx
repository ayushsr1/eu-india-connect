import FoundationalCommitments from "../../components/sections/framework-and-policy/policy-briefs/FoundationalCommitments";
import PolicyProgressMatrix from "../../components/sections/framework-and-policy/policy-briefs/PolicyProgressMatrix";
import SEO from "../../components/common/SEO";

export default function PolicyBriefs() {
  return (
    <>
      <SEO
        title="EU-India Policy Briefs, Trade Roadmap & Commitments"
        description="Access expert policy briefs on EU-India regulatory frameworks, EIB climate investments, digital commerce rules, and bilateral trade commitments"
        canonical="https://euindiaconnect.com/framework-and-policy/policy-briefs"
      />

      <main className="w-full bg-surface dark:bg-slate-950">
        <FoundationalCommitments />
        <PolicyProgressMatrix />
      </main>
    </>
  );
}