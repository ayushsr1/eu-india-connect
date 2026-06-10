import { Helmet } from "react-helmet-async";

export default function Legal() {
  return (
    <>
      <Helmet>
        <title>Legal Notice | EU-India Connect</title>
        <meta name="description" content="Legal and regulatory information for EU-India Connect." />
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Legal Notice
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              Terms of Use and Corporate Information
            </p>
          </div>
        </section>

        <section className="section bg-white">
          {/* <div className="section-container max-w-4xl space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Terms of Service</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                By accessing and using EU-India Connect, you agree to comply with and be bound by these terms. All content provided on this platform, including text, graphics, and data, is for informational, research, and educational purposes only.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Intellectual Property</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                All original content, branding, architecture, and analysis on this website are the intellectual property of EU-India Connect and may not be reproduced, republished, or redistributed without explicit written permission, unless otherwise noted for open-source segments.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Disclaimer of Liability</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                While we strive for accuracy and timely updates, EU-India Connect makes no warranties regarding the completeness, reliability, or absolute accuracy of the information. Any action you take upon the information on this website is strictly at your own risk. We are not liable for any losses or damages in connection with the use of our website.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">External Links</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                Our website may contain links to external websites that are not provided or maintained by or in any way affiliated with EU-India Connect. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.
              </p>
            </div>
          </div> */}
          <div className="section-container max-w-4xl space-y-10 py-8 text-slate-700">
            <div className="border-l-4 border-primary pl-4 py-2 bg-slate-50 rounded-r-lg">
              <p className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Notice for Researchers and Corridor Partners</p>
              <p className="text-xs text-slate-500 mt-1">Last Updated: June 2026</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                1. General Purpose and Disclaimer
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                EU–India Connect is a platform dedicated to facilitating trade, career advancement, and regulatory understanding between the EU and India. The information provided on this platform is for <strong>research, educational, and informational purposes only</strong>. It does not constitute professional, legal, or investment advice.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                2. Intellectual Property and Scope of Ownership
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                All original research publications, custom analysis frameworks, synthesized policy briefs, platform UI/UX designs, custom code architecture, brand identity assets, and proprietary datasets are the exclusive intellectual property of EU–India Connect. You may link to or reference our original content for non-commercial, educational purposes provided that clear and prominent attribution is given.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                3. Third-Party Data, Official Feeds, and API Attribution
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                We pull directories, job listings, diplomatic resources, and research metrics from official national portals, public databases, and partner chambers (including <strong>Arbetsförmedlingen</strong>, <strong>Sveriges Dataportal</strong>, <strong>Sweden Abroad</strong>, <strong>EURES</strong>, <strong>JBC Nordic</strong>, and <strong>SCCI</strong>). 
              </p>
              <p className="text-sm leading-relaxed text-slate-600 font-normal bg-orange-50/50 border border-orange-100 p-4 rounded-xl">
                <strong>Explicit Ownership Clarification:</strong> EU-India Connect does <strong>not</strong> claim ownership, copyright, or exclusive intellectual property rights over any imported third-party data, government feeds, official summit publications, or external chamber profiles. All external trademarks, service marks, logo assets, and source datasets remain the sole property of their respective creators, publishers, or licensing authorities. They are integrated here under open-data guidelines, public access APIs, or fair-use provisions for academic, research, and non-commercial coordination.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                4. Data Accuracy and Liability Limitation
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                While we make every effort to sync and present accurate and timely information, we use third-party sources and APIs that we do not control. Consequently, we cannot and do not guarantee the completeness, reliability, or absolute accuracy of any data. Any actions taken based on the information provided by this portal are done strictly at your own risk, and EU-India Connect is not liable for any losses or damages incurred.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                5. Commercial Use and Syndication
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                Republishing, commercial syndication, or automated scraping of our compiled databases for commercial services is strictly prohibited without explicit written permission from EU-India Connect. 
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                6. Contact Information
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 font-normal">
                For questions, permission inquiries, or to report data inaccuracies, please contact:{" "}
                <a href="mailto:info@euindiaconnect.com" className="text-primary hover:underline font-semibold">
                  info@euindiaconnect.com
                </a>
              </p>
            </div>
          </div>
          
        </section>
      </div>
    </>
  );
}
