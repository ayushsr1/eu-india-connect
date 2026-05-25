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
          <div className="section-container max-w-4xl space-y-8">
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
          </div>
        </section>
      </div>
    </>
  );
}
