import { useState, useEffect } from "react";
import { Cookie, ShieldCheck, Lock, UserCheck, Activity, Database, X } from "lucide-react";
import { initializeGA } from "../../content/analytics";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [consentGiven, setConsentGiven] = useState(null);
  const [preferences, setPreferences] = useState({
    necessary: true,
    diplomatic: false,
    analytics: false,
    cache: false,
  });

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
      // Delay displaying the banner by 1.2 seconds for a premium entry transition
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const consentObject = { 
      status: "accepted", 
      analytics: true, 
      diplomatic: true,
      cache: true,
      timestamp: new Date().toISOString() 
    };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("accepted");
    setIsVisible(false);
    initializeGA();
  };

  const handleDeclineAll = () => {
    const consentObject = { 
      status: "declined", 
      analytics: false, 
      diplomatic: false,
      cache: false,
      timestamp: new Date().toISOString() 
    };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("declined");
    setIsVisible(false);
  };

  const handleSaveCustomSettings = () => {
    const consentObject = { 
      status: "custom", 
      analytics: preferences.analytics, 
      diplomatic: preferences.diplomatic,
      cache: preferences.cache,
      timestamp: new Date().toISOString() 
    };
    localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    setConsentGiven("custom");
    setIsVisible(false);
    
    if (preferences.analytics) {
      initializeGA();
    }
  };

  const togglePreference = (key) => {
    if (key === "necessary") return;
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!isVisible || consentGiven) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div 
        className="bg-white border border-slate-200/80 rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_30px_70px_rgba(15,23,42,0.25)] max-w-2xl w-full p-5 sm:p-8 relative overflow-hidden max-h-[92vh] overflow-y-auto transition-all duration-300"
        role="dialog"
        aria-label="Cookie consent settings banner"
      >
        {/* Background Decorative Blur */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-gradient-to-br from-blue-50 to-orange-100/30 text-blue-600 rounded-2xl shadow-inner">
              <Cookie className="w-6 h-6 animate-pulse text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                Privacy & Consent Center
              </h3>
              <p className="text-xs font-bold tracking-widest uppercase mt-0.5 aura-text">EU-India Connect</p>
            </div>
          </div>
          <button
            onClick={handleDeclineAll}
            className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all active:scale-90 shrink-0"
            aria-label="Dismiss banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Introduction Text */}
        <p className="text-sm text-slate-600 leading-relaxed mb-6 font-medium">
          To deliver a personalized diplomatic experience, customize strategic pillar displays, and analyze audience engagement, we request your consent to use cookies. Adjust your preferences below or accept all to enable the full experience.
        </p>

        {/* Options Stack */}
        <div className="space-y-4 mb-7 bg-slate-50/60 border border-slate-100 p-4 sm:p-5 rounded-2xl overflow-hidden">
          {/* Necessary */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="p-2 bg-white border border-slate-200/50 rounded-xl text-slate-500 mt-0.5 shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                  Strictly Necessary
                  <span className="text-[9px] bg-slate-200/80 text-slate-600 px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">Required</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-normal">
                  Saves security preferences and maintains essential portal sessions.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled
              className="relative inline-flex items-center h-6 rounded-full w-11 bg-aura-gradient opacity-60 cursor-not-allowed shrink-0 mt-0.5"
            >
              <span className="inline-block w-4 h-4 transform translate-x-6 bg-white rounded-full shadow-sm" />
            </button>
          </div>

          {/* Personalization */}
          <div className="flex items-start justify-between gap-3 pt-4 border-t border-slate-200/40">
            <div className="flex items-start gap-3 min-w-0">
              <div className="p-2 bg-white border border-slate-200/50 rounded-xl text-blue-500 mt-0.5 shrink-0">
                <UserCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                  Personalization & Feeds
                  <span className="text-[9px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">Recommended</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-normal">
                  Remembers your active strategic pillar layout, language choice, and regional priorities.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => togglePreference("diplomatic")}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none shrink-0 mt-0.5 ${
                preferences.diplomatic ? "bg-aura-gradient" : "bg-slate-200"
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
                  preferences.diplomatic ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Analytics */}
          <div className="flex items-start justify-between gap-3 pt-4 border-t border-slate-200/40">
            <div className="flex items-start gap-3 min-w-0">
              <div className="p-2 bg-white border border-slate-200/50 rounded-xl text-orange-500 mt-0.5 shrink-0">
                <Activity className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                  Performance & Analytics
                  <span className="text-[9px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">Recommended</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-normal">
                  Loads safe Google Analytics scripts to measure page speeds and feature usage.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => togglePreference("analytics")}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none shrink-0 mt-0.5 ${
                preferences.analytics ? "bg-aura-gradient" : "bg-slate-200"
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
                  preferences.analytics ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Cache */}
          <div className="flex items-start justify-between gap-3 pt-4 border-t border-slate-200/40">
            <div className="flex items-start gap-3 min-w-0">
              <div className="p-2 bg-white border border-slate-200/50 rounded-xl text-indigo-500 mt-0.5 shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-slate-800 flex flex-wrap items-center gap-1.5">
                  Simulation & Tools State
                  <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full font-extrabold uppercase tracking-wider">Recommended</span>
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-normal">
                  Caches inputs for Tariff Calculators and Regulatory Solver tools for your next visit.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => togglePreference("cache")}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none shrink-0 mt-0.5 ${
                preferences.cache ? "bg-aura-gradient" : "bg-slate-200"
              }`}
            >
              <span
                className={`inline-block w-4 h-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
                  preferences.cache ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Actions Section */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleSaveCustomSettings}
              className="flex-1 px-5 py-3.5 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-98 text-center"
            >
              Save Custom Choices
            </button>
            <button
              onClick={handleAcceptAll}
              className="flex-[2] px-6 py-3.5 text-sm font-bold text-white bg-aura-gradient hover:shadow-[0_10px_25px_rgba(29,78,216,0.35)] rounded-xl transition-all active:scale-98 text-center"
            >
              Accept All & Enable Experience
            </button>
          </div>
          
          <button
            onClick={handleDeclineAll}
            className="text-xs font-semibold text-slate-400 hover:text-slate-500 hover:underline text-center pt-2 transition-all"
          >
            Decline All Optional Cookies (Limited Experience)
          </button>
        </div>
      </div>
    </div>
  );
}
