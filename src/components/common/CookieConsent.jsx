import { useState, useEffect } from "react";
import { Cookie, Lock, UserCheck, Activity, Database, X } from "lucide-react";
import { initializeGA } from "../../content/analytics";

const getStoredConsent = () => {
  if (typeof window === "undefined") return null;
  try {
    const savedConsent = localStorage.getItem("eu-india-cookie-consent");
    if (!savedConsent) return null;
    return JSON.parse(savedConsent);
  } catch (error) {
    return null;
  }
};

export default function CookieConsent({ onVisibilityChange }) {
  // 💡 FIX 1: Add a mount state tracker to prevent hydration mismatch
  const [isMounted, setIsMounted] = useState(false);
  const [consentGiven, setConsentGiven] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const [preferences, setPreferences] = useState({
    necessary: true,
    diplomatic: false,
    analytics: false,
    cache: false,
  });

  // 💡 FIX 2: Check localStorage ONLY after mounting safely on the client
  useEffect(() => {
    setIsMounted(true);
    const stored = getStoredConsent();
    
    if (stored) {
      setConsentGiven(stored.status);
      setPreferences({
        necessary: true,
        diplomatic: stored.status === "custom" ? (stored.diplomatic ?? false) : false,
        analytics: stored.status === "custom" ? (stored.analytics ?? false) : false,
        cache: stored.status === "custom" ? (stored.cache ?? false) : false,
      });

      if (stored.analytics) {
        initializeGA();
      }
    }
  }, []);

  // Notify parent when the minimized cookie widget is visible at bottom-right.
  // The full modal has a backdrop so it doesn't matter; only the small widget
  // physically overlaps the AI chat button.
  useEffect(() => {
    if (!onVisibilityChange) return;
    const miniWidgetVisible = isMounted && consentGiven === null && isMinimized;
    onVisibilityChange(miniWidgetVisible);
  }, [isMounted, consentGiven, isMinimized, onVisibilityChange]);

  // 💡 FIX 3: If not mounted yet (Prerender Phase), return null.
  // This keeps the generated HTML safe and free of the cookie box.
  if (!isMounted || consentGiven !== null) return null;
  
  const handleAcceptAll = () => {
    const consentObject = { 
      status: "accepted", 
      analytics: true, 
      diplomatic: true,
      cache: true,
      timestamp: new Date().toISOString() 
    };
    try {
      localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    } catch (e) {}
    setConsentGiven("accepted");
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
    try {
      localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    } catch (e) {}
    setConsentGiven("declined");
    setIsMinimized(false);
  };

  const handleDismiss = () => {
    setIsMinimized(true);
  };

  const handleSaveCustomSettings = () => {
    const consentObject = { 
      status: "custom", 
      analytics: preferences.analytics, 
      diplomatic: preferences.diplomatic,
      cache: preferences.cache,
      timestamp: new Date().toISOString() 
    };
    try {
      localStorage.setItem("eu-india-cookie-consent", JSON.stringify(consentObject));
    } catch (e) {}
    setConsentGiven("custom");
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

  // Minimized Floating Widget
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-[9998] max-w-sm sm:max-w-md bg-white/95 dark:bg-slate-900/95 border-2 border-blue-500/30 dark:border-blue-500/50 backdrop-blur-md rounded-xl sm:rounded-2xl shadow-[0_15px_40px_rgba(30,41,59,0.2)] p-3 sm:p-5 flex items-center sm:items-start gap-3 sm:gap-4 touch-manipulation">
        <div className="relative p-2 sm:p-3 bg-blue-500/10 text-blue-600 rounded-lg sm:rounded-xl shrink-0">
          <Cookie className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500 shadow-lg"></span>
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
              type="button"
              onClick={() => setIsMinimized(false)}
              className="px-3 py-2 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-md sm:rounded-lg shadow-sm transition-all"
            >
              Open Options
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="px-3 py-2 sm:px-3.5 sm:py-1.5 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-md sm:rounded-lg transition-all"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Full Modal Banner
  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={() => setIsMinimized(true)}
      aria-live="polite"
    >
      <div 
        className="bg-white border border-slate-200/80 rounded-t-3xl sm:rounded-[2rem] shadow-[0_30px_70px_rgba(15,23,42,0.25)] w-full max-w-md sm:max-w-2xl mx-auto p-4 sm:p-8 relative overflow-hidden max-h-[90dvh] overflow-y-auto touch-manipulation"
        role="dialog"
        aria-label="Cookie consent settings banner"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background Decorative Blur (hidden on small screens) */}
        <div className="hidden sm:block absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="hidden sm:block absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header with Close Button */}
        <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5 pb-4 border-b border-slate-100 relative">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <div className="p-2.5 sm:p-3 bg-gradient-to-br from-blue-50 to-orange-100/30 text-blue-600 rounded-xl sm:rounded-2xl shadow-inner shrink-0">
              <Cookie className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-tight">
                Privacy & Consent Center
              </h3>
              <p className="text-[10px] sm:text-xs font-bold tracking-widest uppercase mt-0.5 text-blue-600">EU-India Connect</p>
            </div>
          </div>
          
          {/* Explicit Close Button added here */}
          <button
            type="button"
            onClick={() => setIsMinimized(true)}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            aria-label="Minimize consent banner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Introduction Text */}
        <p className="text-[13px] sm:text-sm text-slate-600 leading-relaxed mb-5 sm:mb-6 font-medium">
          To deliver a personalized diplomatic experience, customize strategic pillar displays, and analyze audience engagement, we request your consent to use cookies. Adjust your preferences below or accept all to enable the full experience.
        </p>

        {/* Options Stack */}
        <div className="space-y-4 mb-6 sm:mb-7 bg-slate-50/60 border border-slate-100 p-3.5 sm:p-5 rounded-2xl overflow-hidden">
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
              className="relative inline-flex items-center h-6 rounded-full w-11 bg-blue-600 opacity-60 cursor-not-allowed shrink-0 mt-0.5"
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
                preferences.diplomatic ? "bg-blue-600" : "bg-slate-200"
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
                preferences.analytics ? "bg-blue-600" : "bg-slate-200"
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
                preferences.cache ? "bg-blue-600" : "bg-slate-200"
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
              type="button"
              onClick={handleSaveCustomSettings}
              className="flex-1 px-4 py-3 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all text-center"
            >
              Save Custom Choices
            </button>
            <div className="relative flex-[2]">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="w-full px-4 py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition-all text-center relative overflow-visible"
              >
                Accept All & Enable Experience
              </button>
              {/* Attention indicator: pulsing dot until user makes a choice */}
              {consentGiven === null && (
                <span className="absolute -top-2 -right-2 flex pointer-events-none" title="Waiting for cookie choice">
                  <span className="animate-ping inline-flex h-3 w-3 rounded-full bg-amber-400 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500 shadow-lg"></span>
                </span>
              )}
            </div>
          </div>
          
          <button
            type="button"
            onClick={handleDeclineAll}
            className="text-xs font-semibold text-slate-400 hover:text-slate-500 hover:underline text-center pt-2 transition-all leading-relaxed"
          >
            Decline All Optional Cookies (Limited Experience)
          </button>
        </div>
      </div>
    </div>
  );
}