import { useState, useEffect } from "react";
import { Cookie, Settings, ShieldCheck, X } from "lucide-react";
import { initializeGA } from "../../content/analytics";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consentGiven, setConsentGiven] = useState(null);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    // Check if consent has already been recorded
    const savedConsent = localStorage.getItem("eu-india-cookie-consent");
    if (savedConsent) {
      const parsed = JSON.parse(savedConsent);
      setConsentGiven(parsed.status);
      if (parsed.analytics) {
        initializeGA();
      }
    } else {
      // Delay displaying the banner by 1.5 seconds for a premium, non-intrusive feel
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const consentObject = { status: "accepted", analytics: true, timestamp: new Date().toISOString() };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("accepted");
    setIsVisible(false);
    initializeGA();
  };

  const handleDeclineAll = () => {
    const consentObject = { status: "declined", analytics: false, timestamp: new Date().toISOString() };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("declined");
    setIsVisible(false);
  };

  const handleSaveCustomSettings = () => {
    const consentObject = { 
      status: "custom", 
      analytics: analyticsEnabled, 
      timestamp: new Date().toISOString() 
    };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("custom");
    setIsVisible(false);
    
    if (analyticsEnabled) {
      initializeGA();
    }
  };

  if (!isVisible || consentGiven) return null;

  return (
    <div
      className={`fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-md z-[1000] bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-[0_20px_50px_rgba(8,112,184,0.15)] p-6 transition-all duration-500 ease-out transform translate-y-0 opacity-100`}
      role="dialog"
      aria-label="Cookie consent banner"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
            <Cookie className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 leading-tight">
              Cookie Preferences
            </h3>
            <p className="text-xs text-blue-600/80 font-medium">EU-India Connect</p>
          </div>
        </div>
        <button
          onClick={handleDeclineAll}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Dismiss banner"
        >
          <X className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Primary Banner View */}
      {!showSettings ? (
        <>
          <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
            We use Google Analytics to analyze site traffic and improve your browsing experience. Accepting cookies helps us build a better platform.
          </p>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-end">
            <button
              onClick={() => setShowSettings(true)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-98"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button
              onClick={handleDeclineAll}
              className="px-4 py-2.5 text-sm font-semibold text-slate-500 hover:text-slate-700 border border-slate-200 hover:border-slate-300 rounded-xl transition-all active:scale-98"
            >
              Decline
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all hover:-translate-y-0.5 active:scale-98"
            >
              Accept All
            </button>
          </div>
        </>
      ) : (
        /* Customize Preference Settings Panel */
        <div className="space-y-5 animate-fadeIn">
          <div className="border-t border-slate-100 pt-4 space-y-4">
            
            {/* Essential Cookies */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  Strictly Necessary
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold uppercase">Required</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Required to save your cookie preferences. Cannot be disabled.
                </p>
              </div>
              <div className="relative inline-flex items-center h-6 rounded-full w-11 bg-blue-600 cursor-not-allowed opacity-60">
                <span className="inline-block w-4 h-4 transform translate-x-6 bg-white rounded-full" />
              </div>
            </div>

            {/* Analytics Cookies Toggle */}
            <div className="flex items-start justify-between gap-3 pt-3 border-t border-slate-100/70">
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  Analytics & Performance
                  <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold uppercase">Optional</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Enables Google Analytics tracking to help us understand how visitors interact with our content.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAnalyticsEnabled(!analyticsEnabled)}
                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none ${
                  analyticsEnabled ? "bg-blue-600" : "bg-slate-200"
                }`}
              >
                <span
                  className={`inline-block w-4 h-4 transform rounded-full bg-white transition-transform ${
                    analyticsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Action Buttons inside Settings */}
          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              onClick={() => setShowSettings(false)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
            >
              Back
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveCustomSettings}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all active:scale-98"
              >
                <ShieldCheck className="w-4 h-4" />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
