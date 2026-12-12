import { useState, useEffect, useSyncExternalStore } from "react";
import { initializeGA } from "../../content/analytics";

const STORAGE_KEY = "eu-india-cookie-consent";

const getStoredConsent = () => {
  if (typeof window === "undefined") return null;
  try {
    const savedConsent = localStorage.getItem(STORAGE_KEY);
    if (!savedConsent) return null;
    return JSON.parse(savedConsent);
  } catch {
    return null;
  }
};

const CATEGORIES = [
  {
    key: "necessary",
    title: "Strictly necessary",
    desc: "Saves security preferences and maintains essential portal sessions.",
    locked: true,
  },
  {
    key: "diplomatic",
    title: "Personalisation",
    desc: "Remembers your layout, language choice and regional priorities.",
  },
  {
    key: "analytics",
    title: "Performance & analytics",
    desc: "Loads Google Analytics to measure page speed and feature usage.",
  },
  {
    key: "cache",
    title: "Tools state",
    desc: "Remembers inputs to the tariff calculators and other tools for your next visit.",
  },
];

function Switch({ checked, locked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={locked}
      onClick={onChange}
      className={`relative h-6 w-12 shrink-0 border border-ink transition-colors ${checked ? "bg-ink" : "bg-paper-3"} ${locked ? "opacity-50" : ""}`}
    >
      <span className={`absolute top-0.5 h-[18px] w-[18px] transition-all ${checked ? "left-[26px] bg-saffron" : "left-0.5 bg-ink"}`} />
    </button>
  );
}

const noopSubscribe = () => () => {};

export default function CookieConsent({ onVisibilityChange, onPendingChange }) {
  // False during server render/hydration, true afterwards, so the prerendered
  // HTML never contains the notice.
  const isMounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [consentGiven, setConsentGiven] = useState(() => getStoredConsent()?.status ?? null);
  const [showSettings, setShowSettings] = useState(false);

  const [preferences, setPreferences] = useState(() => {
    const stored = getStoredConsent();
    const custom = stored?.status === "custom";
    return {
      necessary: true,
      diplomatic: custom ? (stored.diplomatic ?? false) : false,
      analytics: custom ? (stored.analytics ?? false) : false,
      cache: custom ? (stored.cache ?? false) : false,
    };
  });

  // Re-enable analytics for visitors who already opted in.
  useEffect(() => {
    if (getStoredConsent()?.analytics) initializeGA();
  }, []);

  // The compact notice sits bottom-right, so tell the layout to lift the chat button.
  useEffect(() => {
    if (!onVisibilityChange) return;
    onVisibilityChange(isMounted && consentGiven === null && !showSettings);
  }, [isMounted, consentGiven, showSettings, onVisibilityChange]);

  // True until a choice is saved, including while the settings dialog is open.
  useEffect(() => {
    onPendingChange?.(isMounted && consentGiven === null);
  }, [isMounted, consentGiven, onPendingChange]);

  if (!isMounted || consentGiven !== null) return null;

  const save = (status, values) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, ...values, timestamp: new Date().toISOString() }));
    } catch {
      // storage may be unavailable; the choice still applies for this visit
    }
    setConsentGiven(status);
    setShowSettings(false);
    if (values.analytics) initializeGA();
  };

  const acceptAll = () => save("accepted", { analytics: true, diplomatic: true, cache: true });
  const rejectAll = () => save("declined", { analytics: false, diplomatic: false, cache: false });
  const saveCustom = () =>
    save("custom", { analytics: preferences.analytics, diplomatic: preferences.diplomatic, cache: preferences.cache });

  const toggle = (key) => setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));

  if (!showSettings) {
    return (
      <div
        role="region"
        aria-label="Cookie notice"
        className="fixed bottom-4 left-4 right-4 z-[9998] border border-ink bg-paper-3 p-5 shadow-xl sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm"
      >
        <p className="eyebrow !text-ink">Cookies</p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-700">
          We use a few cookies to remember your preferences and measure how the site is used. You decide which.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={rejectAll} className="btn-line !px-3 !py-2.5 text-[13px]">
            Reject optional
          </button>
          <button type="button" onClick={acceptAll} className="btn-ink !px-3 !py-2.5 text-[13px]">
            Accept all
          </button>
        </div>
        <button type="button" onClick={() => setShowSettings(true)} className="link-u mt-3 text-[13px]">
          Choose individually
        </button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center bg-ink/60 p-0 sm:items-center sm:p-4"
      onClick={() => setShowSettings(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Cookie settings"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto border border-ink bg-paper-3 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink p-6">
          <div>
            <p className="eyebrow">Privacy</p>
            <h3 className="display mt-1 text-[34px] text-ink">Your cookie choices</h3>
          </div>
          <button
            type="button"
            onClick={() => setShowSettings(false)}
            className="border border-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider hover:bg-ink hover:text-paper"
          >
            Close
          </button>
        </div>

        <ul className="divide-y divide-rule px-6">
          {CATEGORIES.map((c) => (
            <li key={c.key} className="flex items-start justify-between gap-6 py-5">
              <div>
                <p className="text-[15px] font-medium text-ink">
                  {c.title}
                  {c.locked && <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-ink-500">Always on</span>}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{c.desc}</p>
              </div>
              <Switch
                checked={preferences[c.key]}
                locked={c.locked}
                onChange={() => toggle(c.key)}
                label={`${c.title}${c.locked ? " (always on)" : ""}`}
              />
            </li>
          ))}
        </ul>

        <div className="grid gap-2 border-t border-ink p-6 sm:grid-cols-3">
          <button type="button" onClick={rejectAll} className="btn-line">Reject optional</button>
          <button type="button" onClick={saveCustom} className="btn-line">Save my choices</button>
          <button type="button" onClick={acceptAll} className="btn-ink">Accept all</button>
        </div>
      </div>
    </div>
  );
}
