import { Helmet } from "react-helmet-async";
import { Shield } from "lucide-react";

export default function PrivacyPolicy() {
  const handleResetCookies = () => {
    localStorage.removeItem("eu-india-cookie-consent");
    window.location.reload();
  };

  return (
    <>
      <Helmet>
        <title>Privacy Policy | EU-India Connect</title>
        <meta name="description" content="Privacy Policy for EU-India Connect." />
        <link rel="canonical" href="https://euindiaconnect.com/privacy-policy" />
      </Helmet>

      <div className="w-full bg-slate-50/50 dark:bg-slate-950 py-16 md:py-24 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          
          {/* Header */}
          <header className="mb-16 text-center md:text-left relative">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 text-[11px] font-bold tracking-[0.15em] uppercase mb-4 border border-slate-200 dark:border-slate-700/50">
              <Shield className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              Privacy & compliance
            </div>
            
            <h1 className="text-4xl md:text-5xl font-light text-slate-900 dark:text-white tracking-tight mb-4">
              Privacy Policy
            </h1>
            
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-widest">
              Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </header>

          {/* Document Content */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-[2.5rem] p-8 sm:p-12 md:p-16 shadow-[0_8px_30px_rgba(0,0,0,0.015)] space-y-16">
            
            {/* GDPR Compliance & Cookie Policy Banner Reset */}
            <div className="pb-12 border-b border-slate-100 dark:border-slate-800 space-y-6">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                GDPR Compliance & Cookie Policy
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                EU-India Connect is fully committed to user privacy and complies with the General Data Protection Regulation (GDPR). We enforce a strict "Consent-First" policy: no non-essential cookies or analytics tracking scripts (such as Google Analytics) are loaded on your device unless you explicitly opt-in using our cookie settings banner.
              </p>
              
              <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border border-slate-200/50 dark:border-slate-800/60 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">
                    Your Cookie Consent Choices
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">
                    You can reset your cookie settings to view the banner and change your preferences at any time.
                  </p>
                </div>
                <button
                  onClick={handleResetCookies}
                  className="px-4 py-2.5 text-[11px] font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 shadow-sm rounded-xl transition-all active:scale-98 shrink-0 self-start sm:self-center uppercase tracking-wider"
                >
                  Reset Cookie Preferences
                </button>
              </div>
            </div>

            {/* Section 1 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 01
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Information We Collect
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                We may collect personal information such as your name, email address, and other contact details when you subscribe to our newsletter or contact us. If you explicitly grant consent through our cookie settings, we also collect anonymized performance indicators, device details, and site usage data via Google Analytics to optimize website performance and user experience. No automated tracking occurs if you decline cookies.
              </p>
            </div>

            {/* Section 2 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 02
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                How We Use Your Information
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                The information we collect is used to provide, maintain, and improve our services, communicate with you regarding updates or inquiries, and ensure the security of our platform. We do not sell your personal data to third parties.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 03
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Data Security
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                We implement reasonable security measures, including encryption and secure servers, to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet-based service can be guaranteed to be 100% secure.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 04
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Your Rights
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                You have the right to access, update, or delete the personal information we have on you. If you wish to exercise these rights, please contact us at info@euindiaconnect.com.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-4">
              <div className="text-[11px] font-bold text-primary dark:text-accent uppercase tracking-[0.2em]">
                Section 05
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Contact Us
              </h2>
              <p className="text-[15px] sm:text-[16px] text-slate-700 dark:text-slate-300 leading-relaxed font-normal antialiased">
                If you have any questions or concerns about this Privacy Policy or our data practices, please reach out to us at info@euindiaconnect.com.
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
