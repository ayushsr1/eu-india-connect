import FoundationalCommitments from "../../components/sections/framework-and-policy/policy-briefs/FoundationalCommitments";
import PolicyProgressMatrix from "../../components/sections/framework-and-policy/policy-briefs/PolicyProgressMatrix";
import SEO from "../../components/common/SEO";

export default function PolicyBriefs() {
  return (
    <>
      <SEO
        title="Policy Briefs"
        description="Explore EU–India policy briefs covering trade and investment, digital and technology, and strategic cooperation."
        canonical="https://euindiaconnect.com/framework-and-policy/policy-briefs"
      />

      <main className="w-full bg-surface dark:bg-slate-950">
        <FoundationalCommitments />
        <PolicyProgressMatrix />
      </main>
    </>
  );
}