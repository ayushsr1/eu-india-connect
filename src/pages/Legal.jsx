import { FileText, AlertCircle } from "lucide-react";
import SEO from "../components/common/SEO";

export default function Legal() {
  return (
    <>
      <SEO
        title="Legal Notice | EU-India Connect"
        description="Legal notice for EU-India Connect: disclaimer, intellectual property, third-party data and API attribution, liability limits and commercial use."
        canonical ="https://euindiaconnect.com/legal"
        />
           
      <div className="w-full bg-slate-50/50 dark:bg-slate-950 py-16 md:py-24 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Header */}
          <header className="mb-16 text-center md:text-left relative">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-[11px] font-bold tracking-[0.15em] uppercase mb-4 border border-slate-200/60 dark:border-slate-700/50">
              <FileText className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              Legal Registry
            </div>
            
            <h1 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white tracking-tight mb-4">
              Legal Notice
            </h1>
            
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest">
              Terms of Use and Corporate Information
            </p>
          </header>

          {/* Document Content */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.015)] space-y-16">
            
            {/* Notice for Researchers and Corridor Partners */}
            <div className="pb-12 border-b border-slate-100 dark:border-slate-800 space-y-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl flex items-start gap-4">
                <AlertCircle className="w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                    Notice for Researchers and Corridor Partners
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    EU–India Connect is a trade policy portal operated under the registered trade name <strong>DIALEKTIKA</strong> (GSTIN: 09GBKPS8993F1ZL).
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-3 font-bold uppercase tracking-wider">
                    Last Updated: June 2026
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 01
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                General Purpose and Disclaimer
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                EU–India Connect is a platform dedicated to facilitating trade, career advancement, and regulatory understanding between the EU and India. The information provided on this platform is for <strong>research, educational, and informational purposes only</strong>. It does not constitute professional, legal, or investment advice.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 02
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Intellectual Property and Scope of Ownership
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                All original articles, custom analysis frameworks, synthesized policy summaries, platform UI/UX designs, custom code architecture, brand identity assets, and proprietary databases created directly by the EU–India Connect platform are the exclusive intellectual property of EU–India Connect. Third-party visitors may link to or reference our original content for non-commercial, educational purposes provided that clear and prominent attribution is given.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 03
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Third-Party Data, Official Feeds, and API Attribution
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                We pull directories, job listings, diplomatic resources, and research metrics from official national portals, public databases, open-data repositories, and partner chambers.
              </p>
              
              <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl space-y-2">
                <h4 className="text-[11px] font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest">
                  Explicit Ownership Clarification
                </h4>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-400 font-normal antialiased">
                  EU-India Connect does <strong>not</strong> claim ownership, copyright, or exclusive intellectual property rights over any imported third-party data, government feeds, official summit publications, or external chamber profiles. All external trademarks, service marks, logo assets, and source datasets remain the sole property of their respective creators, publishers, or licensing authorities. They are integrated here under open-data guidelines, public access APIs, or fair-use provisions for academic, research, and non-commercial coordination.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 04
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Data Accuracy and Liability Limitation
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                While we make every effort to sync and present accurate and timely information, we use third-party sources and APIs that we do not control. Consequently, we cannot and do not guarantee the completeness, reliability, or absolute accuracy of any data. Any actions taken based on the information provided by this portal are done strictly at your own risk, and EU-India Connect is not liable for any losses or damages incurred.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 05
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Commercial Use and Syndication
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                Unauthorized third-party republishing, commercial syndication, or automated scraping of our compiled databases for competing commercial services is strictly prohibited without explicit written permission from EU-India Connect. This restriction does not limit the platform operators of EU-India Connect from utilizing site data, databases, and structural assets for commercial purposes, monetization, or partner programs.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 06
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Contact Information
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                For questions, permission inquiries, or to report data inaccuracies, please contact:{" "}
                <a href="mailto:info@euindiaconnect.com" className="text-primary dark:text-accent hover:underline font-bold">
                  info@euindiaconnect.com
                </a>
              </p>
            </div>

          </div>

          
        </div>
      </div>
    </>
  );
}
