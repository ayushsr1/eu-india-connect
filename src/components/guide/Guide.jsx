import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Building2, Briefcase, Check, Compass, GraduationCap, X } from "lucide-react";
import { PERSONAS, PERSONA_ORDER } from "../../content/guideTours";
import { findMenuLink } from "../../content/navigation";
import { markSeen, onOpenGuide, readTour, saveTour } from "../../utils/guide";
import { useMembership } from "../../utils/membership";

const noopSubscribe = () => () => {};
const CARD_W = 360;
const GAP = 46; // room between the card and the element for the pointing arrow
const PAD = 6;
const PERSONA_ICONS = { corporate: Building2, professional: Briefcase, academic: GraduationCap };

const visible = (el) => Boolean(el) && el.getClientRects().length > 0;
const pageName = (path) => findMenuLink(path)?.link.name ?? "the page";

// Where the visitor is relative to the stop: already on the page, with the right
// menu open, with the menu closed, or on a screen without the desktop menu.
function locate(stop, pathname) {
  if (pathname === stop.path) {
    const el = document.querySelector(`[data-guide="${stop.target}"]`);
    if (visible(el)) return { phase: "page", el };
    const h1 = document.querySelector("#main-content h1");
    return { phase: "page", el: visible(h1) ? h1 : null };
  }
  const link = document.querySelector(`#nav-panel [data-guide-link="${stop.path}"]`);
  if (visible(link)) return { phase: "link", el: link };
  const menu = findMenuLink(stop.path)?.menu;
  const tab = menu && document.querySelector(`[data-guide-tab="${menu.id}"]`);
  if (visible(tab)) return { phase: "tab", el: tab };
  return { phase: "go", el: null };
}

const round = (r) => r && [r.top, r.left, r.width, r.height].map(Math.round).join();

function useStopTarget(stop, pathname) {
  const [state, setState] = useState({ phase: null, el: null, rect: null });
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const { phase, el } = locate(stop, pathname);
      const r = el?.getBoundingClientRect();
      const rect = r ? { top: r.top, left: r.left, width: r.width, height: r.height } : null;
      setState((prev) => (prev.phase === phase && prev.el === el && round(prev.rect) === round(rect) ? prev : { phase, el, rect }));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    const mutations = new MutationObserver(schedule);
    mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-expanded", "class"] });
    const sizes = new ResizeObserver(schedule);
    sizes.observe(document.body);
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      sizes.disconnect();
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [stop, pathname]);
  return state;
}

const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi);

// Places the card below or above the element with the arrow lined up on its
// centre; beside it when the element is too tall for that; otherwise docked in
// the corner (small screens, elements off screen).
function placeCard(rect, cardH) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!rect || vw < 640 || rect.top > vh || rect.top + rect.height < 0) return { mode: "dock" };
  const width = Math.min(CARD_W, vw - 24);
  const centre = rect.left + rect.width / 2;
  const left = clamp(centre - width / 2, 12, vw - width - 12);
  const arrowX = clamp(centre - left, 24, width - 24);
  const below = rect.top + rect.height + PAD + GAP;
  if (below + cardH <= vh - 12) return { mode: "below", top: below, left, width, arrowX };
  const above = rect.top - PAD - GAP - cardH;
  if (above >= 76) return { mode: "above", top: above, left, width, arrowX };

  const visTop = Math.max(rect.top, 76);
  const visBottom = Math.min(rect.top + rect.height, vh - 12);
  const top = clamp(visTop, 76, Math.max(76, vh - cardH - 12));
  const arrowY = clamp((Math.max(visTop, top) + Math.min(visBottom, top + cardH)) / 2 - top, 24, cardH - 24);
  const right = rect.left + rect.width + PAD + GAP;
  if (right + width <= vw - 12) return { mode: "right", top, left: right, width, arrowY };
  const leftSide = rect.left - PAD - GAP - width;
  if (leftSide >= 12) return { mode: "left", top, left: leftSide, width, arrowY };
  return { mode: "dock" };
}

const ARROWS = {
  up: { w: 28, h: 34, d: "M14 2 L26 16 H18 V32 H10 V16 H2 Z" },
  down: { w: 28, h: 34, d: "M14 32 L26 18 H18 V2 H10 V18 H2 Z" },
  left: { w: 34, h: 28, d: "M2 14 L16 2 V10 H32 V18 H16 V26 Z" },
  right: { w: 34, h: 28, d: "M32 14 L18 2 V10 H2 V18 H18 V26 Z" },
};

// Card mode -> where the arrow sits on the card and which way it points.
const ARROW_FOR = {
  below: (p) => ({ dir: "up", style: { top: -42, left: p.arrowX - 14 } }),
  above: (p) => ({ dir: "down", style: { bottom: -42, left: p.arrowX - 14 } }),
  right: (p) => ({ dir: "left", style: { left: -42, top: p.arrowY - 14 } }),
  left: (p) => ({ dir: "right", style: { right: -42, top: p.arrowY - 14 } }),
};

function Arrow({ dir }) {
  const { w, h, d } = ARROWS[dir];
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" className={`guide-nudge-${dir}`}>
      <path d={d} fill="#E9780E" stroke="#15130F" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function Progress({ index, total }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-1 flex-1 ${i <= index ? "bg-saffron" : "bg-ink-200"}`} />
      ))}
    </div>
  );
}

function TourCard({ tour, onIndex, onEnd }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const persona = PERSONAS[tour.persona];
  const stop = persona.stops[tour.index];
  const total = persona.stops.length;
  const { phase, el, rect } = useStopTarget(stop, pathname);
  const cardRef = useRef(null);
  const [cardH, setCardH] = useState(230);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return undefined;
    const sizes = new ResizeObserver(() => setCardH(card.offsetHeight));
    sizes.observe(card);
    return () => sizes.disconnect();
  }, [phase]);

  // Bring the highlighted element into view once per stop, after the page's own scroll to the top.
  const scrolled = useRef(null);
  useEffect(() => {
    const key = `${tour.persona}:${tour.index}`;
    if (phase !== "page" || !el || scrolled.current === key) return undefined;
    const timer = setTimeout(() => {
      scrolled.current = key;
      const r = el.getBoundingClientRect();
      window.scrollTo({ top: Math.max(0, r.top + window.scrollY - 110), behavior: "smooth" });
    }, 450);
    return () => clearTimeout(timer);
  }, [phase, el, tour.persona, tour.index]);

  if (!phase) return null;

  const menu = findMenuLink(stop.path)?.menu;
  const name = pageName(stop.path);
  const place = placeCard(rect, cardH);
  const last = tour.index === total - 1;

  let body;
  if (phase === "tab") body = <>{name} is under <strong className="font-medium text-ink">{menu.label}</strong>. Click {menu.label}, up here.</>;
  else if (phase === "link") body = <>Now click <strong className="font-medium text-ink">{name}</strong>.</>;
  else if (phase === "go") body = <>Next stop: <strong className="font-medium text-ink">{name}</strong>.</>;
  else body = stop.body;

  const floating = place.mode !== "dock";
  const arrow = floating && ARROW_FOR[place.mode](place);

  return (
    <>
      {rect && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-[1990] border-2 border-saffron transition-all duration-300"
          style={{
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
            boxShadow: "0 0 0 9999px rgba(21, 19, 15, 0.42)",
          }}
        >
          <div className="guide-pulse absolute inset-0" />
        </div>
      )}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="false"
        aria-labelledby="guide-step-h"
        className={`z-[1991] border border-ink bg-paper-3 shadow-2xl ${
          floating ? "fixed transition-[top,left] duration-300" : "fixed inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[360px]"
        }`}
        style={floating ? { top: place.top, left: place.left, width: place.width } : undefined}
      >
        {arrow && (
          <div className="pointer-events-none absolute" style={arrow.style}>
            <Arrow dir={arrow.dir} />
          </div>
        )}

        <div className="p-5">
          <Progress index={tour.index} total={total} />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-500">
            Stop {tour.index + 1} of {total} · {name}
          </p>
          <h2 id="guide-step-h" className="display mt-1 text-[24px] leading-tight text-ink">
            {stop.title}
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-700" aria-live="polite">
            {body}
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={onEnd} className="text-[13px] text-ink-500 underline-offset-4 hover:text-ink hover:underline">
              End tour
            </button>
            <div className="flex gap-2">
              {phase === "page" ? (
                <>
                  {tour.index > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onIndex(tour.index - 1);
                        navigate(persona.stops[tour.index - 1].path);
                      }}
                      className="btn-line !px-3 !py-2 text-[13px]"
                    >
                      Back
                    </button>
                  )}
                  <button type="button" onClick={() => onIndex(tour.index + 1)} className="btn-ink !px-4 !py-2 text-[13px]">
                    {last ? "Finish" : `Next: ${pageName(persona.stops[tour.index + 1].path)}`}
                  </button>
                </>
              ) : (
                <button type="button" onClick={() => navigate(stop.path)} className={`${phase === "go" ? "btn-ink" : "btn-line"} !px-4 !py-2 text-[13px]`}>
                  Take me there
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Finish({ persona, membership, onEnd }) {
  const ref = useRef(null);
  const total = PERSONAS[persona].stops.length;
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div className="fixed inset-0 z-[1995] flex items-end justify-center bg-ink/40 p-3 sm:items-center" onClick={onEnd}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-done-h"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === "Escape" && onEnd()}
        className="w-full max-w-md border border-ink bg-paper-3 p-6 shadow-2xl outline-none animate-fade-in"
      >
        <Progress index={total} total={total} />
        <p className="eyebrow mt-4">Tour complete</p>
        <h2 id="guide-done-h" className="display mt-1 text-[30px] leading-tight text-ink">
          Now you know where things are.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
          {membership.isMember
            ? "Your membership covers everything on the route."
            : "The first month of membership is free and needs no card. It opens every funding call with email alerts, unlimited company checks and every year of the duty schedules."}
        </p>
        <p className="meta mt-3">To take the tour again, use “Show me around” at the top of any page.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {!membership.isMember && (
            <Link to={membership.signedIn ? "/membership-plans" : `/auth?mode=signup&plan=${persona}`} onClick={onEnd} className="btn-ink">
              {membership.signedIn ? "Renew membership" : "Start your free month"}
            </Link>
          )}
          <button type="button" onClick={onEnd} className="btn-line">
            Explore on my own
          </button>
        </div>
      </div>
    </div>
  );
}

function Welcome({ onPick, onClose }) {
  const [persona, setPersona] = useState(null);
  const firstRef = useRef(null);
  const chosen = persona && PERSONAS[persona];

  useEffect(() => {
    firstRef.current?.focus();
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9997] flex items-end justify-center bg-ink/30 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-h"
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        className="relative max-h-[85dvh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-paper shadow-2xl motion-safe:animate-rise sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline-saffron md:bg-paper-2 md:text-ink-600 md:hover:bg-ink-100"
          aria-label="Close the guide"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="md:grid md:grid-cols-[250px_1fr]">
          <div className="bg-eu-900 px-6 py-6 text-white md:flex md:flex-col md:p-8">
            <Compass size={32} className="mb-5 hidden text-saffron-400 md:block" strokeWidth={1.5} aria-hidden="true" />
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-saffron-300">A tour, tailored to you</p>
            <h2 id="guide-h" className="display mt-3 pr-8 text-[36px] leading-none md:pr-0 md:text-[42px]">
              Choose<br className="hidden md:block" /> your route.
            </h2>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-eu-100">
              Start with what brings you here. We’ll point you to the tools and ideas that matter to you.
            </p>
            <div className="mt-auto hidden pt-10 md:block" aria-hidden="true">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border border-saffron-400 bg-saffron-400" />
                <span className="h-px flex-1 bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full border border-white/50" />
                <span className="h-px flex-1 bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full border border-white/50" />
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-eu-200">Your next stop starts here</p>
            </div>
          </div>

          <div className="p-5 sm:p-6 md:p-8 md:pt-12">
            <p className="mb-3 text-[13px] font-medium text-ink-600">Which sounds most like you?</p>
            <ul className="grid gap-3 sm:grid-cols-3">
              {PERSONA_ORDER.map((id, i) => {
                const Icon = PERSONA_ICONS[id];
                const selected = persona === id;
                return (
                  <li key={id}>
                    <button
                      ref={i === 0 ? firstRef : undefined}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPersona(id)}
                      className={`group flex h-full w-full items-start gap-3 rounded-2xl border p-4 text-left transition-colors sm:flex-col ${
                        selected ? "border-eu-600 bg-eu-50 ring-1 ring-eu-600" : "border-rule bg-paper hover:border-eu-300 hover:bg-paper-2"
                      }`}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${selected ? "bg-eu-700 text-white" : "bg-paper-2 text-eu-700"}`}>
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[15px] font-semibold leading-snug text-ink">{PERSONAS[id].label}</span>
                        <span className="mt-1 block text-[12px] leading-relaxed text-ink-600">{PERSONAS[id].hint}</span>
                      </span>
                      <span className={`flex items-center gap-1.5 text-[11px] font-medium sm:mt-2 ${selected ? "text-eu-700" : "text-ink-500"}`}>
                        {selected ? <Check size={14} aria-hidden="true" /> : <ArrowRight size={14} aria-hidden="true" />}
                        <span className="hidden sm:inline">{selected ? "Selected" : "Preview route"}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5" aria-live="polite" aria-atomic="true">
              {chosen ? (
                <div className="rounded-2xl bg-paper-2 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-saffron-700">Your itinerary · {chosen.stops.length} stops</p>
                  <h3 className="mt-1 text-[16px] font-semibold text-ink">{chosen.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">{chosen.intro}</p>
                  <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                    {chosen.stops.map((stop, i) => (
                      <li key={stop.path} className="flex items-start gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-eu-200 bg-white font-mono text-[10px] text-eu-700">{String(i + 1).padStart(2, "0")}</span>
                        <span>
                          <span className="block text-[13px] font-medium leading-snug text-ink">{stop.title}</span>
                          <span className="mt-0.5 block text-[11px] text-ink-500">{pageName(stop.path)}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-ink-300 px-4 py-5 text-[13px] leading-relaxed text-ink-500">
                  Pick a route to preview your stops. Just looking around? You can skip this and explore freely.
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={onClose} className="text-[13px] text-ink-500 underline-offset-4 hover:text-ink hover:underline">
                Explore on my own
              </button>
              {chosen && (
                <button type="button" onClick={() => onPick(persona)} className="btn-ink">
                  Let’s go <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// WelcomeModal owns the automatic invitation; this route picker opens only on request.
// Mounted once in Layout; "Show me around" buttons also open it with openGuide().
export default function Guide() {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const membership = useMembership();
  const [welcome, setWelcome] = useState(false);
  const [tour, setTourState] = useState(readTour);

  const setTour = (next) => {
    saveTour(next);
    setTourState(next);
  };

  useEffect(
    () =>
      onOpenGuide(() => {
        markSeen();
        saveTour(null);
        setTourState(null);
        setWelcome(true);
      }),
    [],
  );

  if (!mounted) return null;

  if (welcome) {
    return (
      <Welcome
        onClose={() => {
          markSeen();
          setWelcome(false);
        }}
        onPick={(persona) => {
          markSeen(persona);
          setWelcome(false);
          setTour({ persona, index: 0 });
        }}
      />
    );
  }

  if (!tour || !PERSONAS[tour.persona]) return null;
  const end = () => setTour(null);
  if (tour.index >= PERSONAS[tour.persona].stops.length) return <Finish persona={tour.persona} membership={membership} onEnd={end} />;
  return <TourCard key={tour.persona} tour={tour} onIndex={(index) => setTour({ ...tour, index })} onEnd={end} />;
}
