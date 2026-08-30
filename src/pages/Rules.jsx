import { Helmet } from "react-helmet-async";
import { Scale } from "lucide-react";

export default function Rules() {
  return (
    <>
      <Helmet>
        <title>Community Rules | EU-India Connect</title>
        <meta name="description" content="Community guidelines and rules for engaging with EU-India Connect." />
        <link rel="canonical" href="https://euindiaconnect.com/rules" />
      </Helmet>

      <div className="w-full bg-slate-50/50 dark:bg-slate-950 py-16 md:py-24 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Header */}
          <header className="mb-16 text-center md:text-left relative">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-[11px] font-bold tracking-[0.15em] uppercase mb-4 border border-slate-200/60 dark:border-slate-700/50">
              <Scale className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              Community Guidelines
            </div>
            
            <h1 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white tracking-tight mb-4">
              Community Rules
            </h1>
            
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest">
              Guidelines for interacting with our platform, network, and content.
            </p>
          </header>

          {/* Document Content */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.015)] space-y-16">
            
            {/* Section 1 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 01
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Respectful Discourse
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                We encourage open, constructive, and critical discussion on policy matters. However, harassment, hate speech, discrimination, and personal attacks will not be tolerated across any of our channels, forums, or events.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 02
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Accurate Information
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                When citing our work or contributing to discussions in our network, please ensure that information is accurate and properly sourced. The deliberate spread of misinformation or unverified claims is strictly prohibited and undermines the integrity of policy discourse.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 03
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Professional Conduct
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                As a platform dealing with international diplomacy, trade, and economics, we expect all community members, commentators, and partners to maintain a high standard of professional conduct.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 04
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                No Spam or Solicitation
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                Our platforms are designed for policy analysis and strategic discussion. Spamming, unauthorized advertising, or soliciting services within our community spaces is not allowed.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 05
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Enforcement
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                EU-India Connect reserves the right to moderate, remove, or restrict access to users or content that violates these rules, at our sole discretion, to maintain a safe and productive environment for all users.
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
