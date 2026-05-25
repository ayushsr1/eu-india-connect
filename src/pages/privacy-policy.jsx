import { Helmet } from "react-helmet-async";

export default function PrivacyPolicy() {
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
