import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bookmark, CalendarPlus, ChevronUp, X } from "lucide-react";
import LiveCountdown from "./LiveCountdown";
import { downloadCalendar, useSavedCalls } from "../../utils/savedCalls";
import { shortDay } from "../../utils/deadlines";
import { useMembership } from "../../utils/membership";

const HIDDEN_ON = ["/auth", "/member-space", "/share-credential"];

// Saved EU funding calls, docked bottom-left on every page once the visitor saves one.
export default function SavedCallsDock({ cookieBannerActive }) {
  const { list, remove } = useSavedCalls();
  const membership = useMembership();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => panelRef.current && !panelRef.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (!list.length || HIDDEN_ON.some((p) => pathname.startsWith(p))) return null;

  const next = list[0];
  // Same offsets as the chat button, so both sit above the cookie bar.
  const bottom = cookieBannerActive ? (isDesktop ? "5.5rem" : "9rem") : "1.5rem";

  return (
    <div ref={panelRef} className="fixed left-4 z-50 animate-rise transition-[bottom] duration-300 sm:left-6" style={{ bottom }}>
      {open && (
        <section
          id="saved-calls"
          aria-label="Saved calls"
          className="mb-3 w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-2xl animate-fade-in"
        >
          <header className="flex items-center justify-between border-b border-rule px-5 py-3.5">
            <h2 className="text-[14px] font-bold text-ink">Saved calls</h2>
            <button type="button" onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full text-ink-500 hover:bg-ink-50 hover:text-ink" aria-label="Close saved calls">
              <X size={16} aria-hidden="true" />
            </button>
          </header>
          <ul className="max-h-[45vh] divide-y divide-rule overflow-y-auto">
            {list.map((call) => (
              <li key={call.key} className="flex items-start gap-3 px-5 py-3">
                <div className="min-w-0 flex-1">
                  <a href={call.url} target="_blank" rel="noopener noreferrer" className="line-clamp-2 text-[14px] font-medium leading-snug text-ink hover:text-eu-700">
                    {call.title}
                  </a>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-ink-500">
                    <span>Closes {shortDay(call.deadline)}</span>
                    <LiveCountdown iso={call.deadline} variant="plain" />
                  </p>
                </div>
                <button type="button" onClick={() => remove(call.key)} className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink-400 hover:bg-ink-50 hover:text-ink" aria-label={`Remove ${call.title}`}>
                  <X size={14} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <footer className="space-y-3 border-t border-rule bg-paper-2 px-5 py-4">
            <button type="button" onClick={() => downloadCalendar(list)} className="btn-ink w-full !py-2.5">
              <CalendarPlus size={16} aria-hidden="true" />
              Add {list.length === 1 ? "the deadline" : `all ${list.length} deadlines`} to my calendar
            </button>
            <p className="text-center text-[12px] text-ink-500">With reminders a week and a day before.</p>
            {membership.signedIn ? (
              <Link to="/misc/eu-funding-and-tenders#alerts-h" onClick={() => setOpen(false)} className="block text-center text-[13px] font-medium text-eu-700 hover:text-eu-800">
                Email me new calls like these
              </Link>
            ) : (
              <p className="text-center text-[13px] text-ink-600">
                <Link to="/auth?mode=signup" onClick={() => setOpen(false)} className="font-semibold text-eu-700 hover:text-eu-800">
                  Create a free account
                </Link>{" "}
                to get new calls like these by email.
              </p>
            )}
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="saved-calls"
        className="group flex max-w-[calc(100vw-9rem)] items-center gap-2.5 overflow-hidden rounded-full bg-white py-1.5 pl-1.5 pr-4 text-left shadow-xl ring-1 ring-saffron-200 transition hover:-translate-y-0.5 hover:ring-saffron-300 sm:max-w-none"
      >
        <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-saffron text-white" aria-hidden="true">
          <Bookmark size={15} fill="currentColor" />
          <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-bold leading-none text-white">{list.length}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[12px] font-semibold leading-tight text-ink">
            {list.length === 1 ? "1 saved call" : `${list.length} saved calls`}
          </span>
          <span className="flex items-center gap-1 overflow-hidden whitespace-nowrap text-[12px] leading-tight text-ink-500">
            <span className="shrink-0">Next:</span>
            <LiveCountdown iso={next.deadline} variant="plain" />
          </span>
        </span>
        <ChevronUp size={16} className={`shrink-0 text-ink-400 transition-transform ${open ? "" : "rotate-180"}`} aria-hidden="true" />
      </button>
    </div>
  );
}
