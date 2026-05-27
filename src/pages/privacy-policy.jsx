import { Helmet } from "react-helmet-async";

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
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              Effective Date: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="section-container max-w-4xl space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">GDPR Compliance & Cookie Policy</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium mb-4">
                EU-India Connect is fully committed to user privacy and complies with the General Data Protection Regulation (GDPR). We enforce a strict "Consent-First" policy: no non-essential cookies or analytics tracking scripts (such as Google Analytics) are loaded on your device unless you explicitly opt-in using our cookie settings banner.
              </p>
              <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h4 className="text-base font-bold text-slate-800">Your Cookie Consent Choices</h4>
                  <p className="text-sm text-slate-500 mt-1">
                    You can reset your cookie settings to view the banner and change your preferences at any time.
                  </p>
                </div>
                <button
                  onClick={handleResetCookies}
                  className="px-4 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-all active:scale-98 shrink-0 self-start sm:self-center"
                >
                  Reset Cookie Preferences
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                We may collect personal information such as your name, email address, and other contact details when you subscribe to our newsletter or contact us. We also automatically collect certain information about your device and usage of our website to improve user experience.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                The information we collect is used to provide, maintain, and improve our services, communicate with you regarding updates or inquiries, and ensure the security of our platform. We do not sell your personal data to third parties.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Data Security</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                We implement reasonable security measures, including encryption and secure servers, to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet-based service can be guaranteed to be 100% secure.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Your Rights</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                You have the right to access, update, or delete the personal information we have on you. If you wish to exercise these rights, please contact us at info@euindiaconnect.com.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Contact Us</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                If you have any questions or concerns about this Privacy Policy or our data practices, please reach out to us at info@euindiaconnect.com.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
