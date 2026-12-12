import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X, ArrowRight } from "lucide-react";
import { markSeen, openGuide, shouldWelcome } from "../../utils/guide";
import { useMembership } from "../../utils/membership";

const noopSubscribe = () => () => {};

export default function WelcomeModal({ paused = false }) {
  const isMounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [showModal, setShowModal] = useState(false);
  const closeRef = useRef(null);
  const membership = useMembership();

  useEffect(() => {
    if (!isMounted || paused || membership.signedIn) return;

    if (shouldWelcome(window.location.pathname)) {
      const timer = setTimeout(() => {
        if (shouldWelcome(window.location.pathname)) setShowModal(true);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isMounted, paused, membership.signedIn]);

  useEffect(() => {
    if (showModal) closeRef.current?.focus();
  }, [showModal]);

  if (!isMounted || !showModal) return null;

  const handleStartTour = () => {
    setShowModal(false);
    markSeen("guest");
    openGuide();
  };

  const handleClose = () => {
    setShowModal(false);
    markSeen("guest");
  };

  return (
    <div
      className="fixed inset-0 z-[9997] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") handleClose();
      }}
    >
      <div
        className="relative max-h-[90dvh] max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto rounded-3xl border border-white bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Welcome tour"
      >
        {/* Animated gradient bar at top */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-eu-500 via-saffron-500 to-eu-500 animate-pulse" aria-hidden="true" />

        {/* Close button */}
        <button
          ref={closeRef}
          type="button"
          onClick={handleClose}
          className="absolute right-5 top-5 z-10 p-1.5 text-ink-500 hover:text-ink transition-colors"
          aria-label="Close welcome"
        >
          <X size={20} strokeWidth={2} />
        </button>

        {/* Content */}
        <div className="px-7 py-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-eu-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-eu-600 animate-pulse" aria-hidden="true" />
            <span className="text-[12px] font-semibold uppercase tracking-widest text-eu-700">New here?</span>
          </div>

          {/* Heading */}
          <h2 className="mt-5 text-[32px] font-semibold leading-tight text-ink">
            Let us show you around
          </h2>

          {/* Description */}
          <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
            Discover where to find EU funding calls, check company registrations, explore trade data, and more—with a guided tour of the platform.
          </p>

          {/* Features list */}
          <ul className="mt-6 space-y-2.5">
            {[
              "Find EU funding opportunities by deadline",
              "Verify EU companies instantly",
              "Explore bilateral trade figures",
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[14px] text-ink-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-500" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          {/* Action buttons */}
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleStartTour}
              className="btn-ink group flex items-center justify-center gap-2"
            >
              Start the tour
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="btn-line"
            >
              I'll explore on my own
            </button>
          </div>

          {/* Footer note */}
          <p className="meta mt-5 text-center">You can start the tour anytime by clicking "Show me around"</p>
        </div>
      </div>
    </div>
  );
}
