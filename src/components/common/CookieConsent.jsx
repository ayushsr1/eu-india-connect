import { useState, useEffect } from "react";
import { Cookie, ShieldCheck, Lock, UserCheck, Activity, Database } from "lucide-react";
import { initializeGA } from "../../content/analytics";

const getStoredConsent = () => {
  if (typeof window === "undefined") return null;
  try {
    const savedConsent = localStorage.getItem("eu-india-cookie-consent");
    if (!savedConsent) return null;
    return JSON.parse(savedConsent).status;
  } catch (error) {
    return null;
  }
};

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [consentGiven, setConsentGiven] = useState(getStoredConsent);
  const [preferences, setPreferences] = useState({
    necessary: true,
    diplomatic: false,
    analytics: false,
    cache: false,
  });

  useEffect(() => {
    if (consentGiven) {
      const savedConsent = localStorage.getItem("eu-india-cookie-consent");
      if (savedConsent) {
        const parsed = JSON.parse(savedConsent);
        if (parsed.analytics) {
          initializeGA();
        }
      }
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [consentGiven]);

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
    setIsMinimized(false);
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
    setIsMinimized(false);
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
    setIsMinimized(false);
    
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

  if (isMinimized) {
    return (
      <div
        className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-[9998] max-w-sm sm:max-w-md bg-white/95 dark:bg-slate-900/95 border-2 border-blue-500/30 dark:border-blue-500/50 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-[0_15px_40px_rgba(30,41,59,0.2)] p-3 sm:p-5 animate-fadeIn transition-all duration-300 flex items-center sm:items-start gap-3 sm:gap-4"
      >
        <div className="relative p-2 sm:p-3 bg-blue-500/10 text-blue-600 rounded-lg sm:rounded-xl shrink-0">
          <Cookie className="w-5 h-5 sm:w-6 h-6 text-blue-600 dark:text-blue-400 transition-transform duration-700 hover:rotate-180" />
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 sm:h-3 sm:w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-blue-500"></span>
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-tight mb-0.5 sm:mb-1">
            Cookie Preferences
          </h4>
          <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 font-medium mb-3 leading-snug">
            Help us personalize your EU-India diplomatic portal experience.
          </p>
          <div className="flex gap-2 mt-1 sm:mt-0">
            <button
              onClick={() => setIsMinimized(false)}
              className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-md sm:rounded-lg shadow-sm transition-all duration-200"
            >
              Open Options
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-md sm:rounded-lg transition-all duration-200"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn"
      onClick={() => setIsMinimized(true)}
    >
      <div 
        className="bg-white border border-slate-200/80 rounded-t-[2rem] sm:rounded-[2rem] shadow-[0_30px_70px_rgba(15,23,42,0.25)] max-w-2xl w-full p-5 sm:p-8 relative overflow-hidden max-h-[92vh] overflow-y-auto transition-all duration-300"
        role="dialog"
        aria-label="Cookie consent settings banner"
        onClick={(e) => e.stopPropagation()}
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
