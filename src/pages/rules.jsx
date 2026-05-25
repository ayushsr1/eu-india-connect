import { Helmet } from "react-helmet-async";

export default function Rules() {
  return (
    <>
      <Helmet>
        <title>Community Rules | EU-India Connect</title>
        <meta name="description" content="Community guidelines and rules for engaging with EU-India Connect." />
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Community Rules
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              Guidelines for interacting with our platform and content.
            </p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="section-container max-w-4xl space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Respectful Discourse</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                We encourage open, constructive, and critical discussion on policy matters. However, harassment, hate speech, discrimination, and personal attacks will not be tolerated across any of our channels, forums, or events.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Accurate Information</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                When citing our work or contributing to discussions in our network, please ensure that information is accurate and properly sourced. The deliberate spread of misinformation or unverified claims is strictly prohibited and undermines the integrity of policy discourse.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Professional Conduct</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                As a platform dealing with international diplomacy, trade, and economics, we expect all community members, commentators, and partners to maintain a high standard of professional conduct.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. No Spam or Solicitation</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Our platforms are designed for policy analysis and strategic discussion. Spamming, unauthorized advertising, or soliciting services within our community spaces is not allowed.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Enforcement</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                EU-India Connect reserves the right to moderate, remove, or restrict access to users or content that violates these rules, at our sole discretion, to maintain a safe and productive environment for all users.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
