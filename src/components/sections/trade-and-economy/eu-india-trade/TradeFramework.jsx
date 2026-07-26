import { tradeFramework } from "../../../../content/trade-and-economy/eu-india-trade/tradeFramework";
import { useState } from "react";
import { 
  ChevronDown, 
  Users, 
  CheckCircle2, 
  Building2, 
  Calendar, 
  Target
} from "lucide-react";

const FILTERS = ["Policy", "Trade", "Investment", "People"];

const TAG_MAP = {
  Policy: "policy",
  Trade: "trade",
  Investment: "invest",
  People: "people",
};

const PILL_STYLES = {
  policy: "bg-indigo-50 text-indigo-700 border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-900/50",
  trade: "bg-emerald-50 text-emerald-800 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/50",
  invest: "bg-blue-50 text-blue-800 border-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/50",
  people: "bg-amber-50 text-amber-800 border-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/50",
};

const FILTER_ICONS = {
  Policy: "🏛️",
  Trade: "📊",
  Investment: "💼",
  People: "👥",
};

const FILTER_COLORS = {
  Policy: "border-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20",
  Trade: "border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20",
  Investment: "border-blue-400 bg-blue-50/50 dark:bg-blue-950/20",
  People: "border-amber-400 bg-amber-50/50 dark:bg-amber-950/20",
};

export default function TradeFramework() {
  const [activeFilter, setActiveFilter] = useState("Policy");
  const [openIndex, setOpenIndex] = useState(null);

  const getFiltered = (filter) => tradeFramework.filter((d) => d.tag === TAG_MAP[filter]);
  const filtered = getFiltered(activeFilter);

  // Renders the accordion list for a given filter's items
  const renderAccordionList = (items) => (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item, i) => {
        const isOpen = openIndex === `${item.tag}-${i}`;
        const itemKey = `${item.tag}-${i}`;
        return (
          <div
            key={itemKey}
            id={`accordion-${itemKey}`}
            style={{ scrollMarginTop: '90px' }}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-white dark:bg-slate-900
              ${isOpen
                ? "border-orange-200 dark:border-orange-900/60 shadow-md ring-1 ring-orange-100 dark:ring-orange-900/20"
                : "border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs"
              }`}
          >
            {/* Accordion Trigger */}
            <button
              onClick={() => {
                const willOpen = !isOpen;
                
                if (willOpen) {
                  // Calculate the exact final scroll Y position before state updates
                  let targetY = window.scrollY;
                  const el = document.getElementById(`accordion-${itemKey}`);
                  if (el) {
                    const currentTop = el.getBoundingClientRect().top + window.scrollY;
                    targetY = currentTop - 90; // offset for sticky header

                    // If another card is already open and it is above the clicked card,
                    // it will collapse and shift our clicked card up. We must subtract
                    // its height from the target scroll Y to land perfectly.
                    if (openIndex && openIndex !== itemKey) {
                      const [openTag, openIdxStr] = openIndex.split('-');
                      const [clickedTag, clickedIdxStr] = itemKey.split('-');
                      const openIdx = parseInt(openIdxStr, 10);
                      const clickedIdx = parseInt(clickedIdxStr, 10);

                      if (openTag === clickedTag && openIdx < clickedIdx) {
                        const openEl = document.getElementById(`accordion-${openIndex}`);
                        if (openEl) {
                          const contentWrapper = openEl.querySelector('.transition-all');
                          if (contentWrapper) {
                            targetY -= contentWrapper.offsetHeight;
                          }
                        }
                      }
                    }
                  }

                  setOpenIndex(itemKey);

                  // Scroll immediately in parallel with the animations
                  window.scrollTo({ top: targetY, behavior: "smooth" });
                } else {
                  setOpenIndex(null);
                }
              }}
              className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between focus:outline-none group cursor-pointer"
            >
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap min-w-0">
                {item.tag && (
                  <span
                    className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-md border shrink-0 ${PILL_STYLES[item.tag]}`}
                  >
                    {item.pillLabel}
                  </span>
                )}
                <div className="min-w-0">
                  <h4 className={`text-base sm:text-lg font-bold transition-colors leading-tight ${isOpen ? "text-orange-600 dark:text-orange-400" : "text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400"}`}>
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                    Oversight: {item.oversight}
                  </p>
                </div>
              </div>
              <div className={`p-1.5 rounded-full transition-all duration-300 shrink-0 ${isOpen ? "bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 rotate-180" : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 group-hover:bg-orange-50 group-hover:text-orange-600 dark:group-hover:bg-orange-950 dark:group-hover:text-orange-400"}`}>
                <ChevronDown size={18} />
              </div>
            </button>

            <div
              className={`transition-all duration-300 ease-in-out
                ${isOpen ? "max-h-[5000px] overflow-visible border-t border-slate-100 dark:border-slate-800" : "max-h-0 overflow-hidden"}`}
            >
              <div className="p-5 sm:p-6 bg-slate-50/50 dark:bg-slate-950/20 space-y-6">
                
                {/* Executive Description */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 block mb-1">
                    Executive Mandate
                  </span>
                  <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Metadata Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                    <Building2 size={20} className="text-orange-500 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 block">
                        Oversight Agency
                      </span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                        {item.oversight}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                    <Calendar size={20} className="text-orange-500 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 block">
                        Session Frequency & Status
                      </span>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                        {item.frequency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Objectives and Groups layout */}
                <div className="grid md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Strategic Objectives */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Target size={16} className="text-orange-500" />
                      <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                        Strategic Objectives
                      </h5>
                    </div>
                    <ul className="space-y-2.5">
                      {item.strategicObjectives.map((obj, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Working Groups */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-orange-500" />
                      <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                        Joint Working Groups (JWGs)
                      </h5>
                    </div>
                    <div className="space-y-3">
                      {item.workingGroups.map((group, idx) => (
                        <div key={idx} className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs">
                          <h6 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                            <span className="w-1 h-3 rounded-full bg-orange-500 dark:bg-orange-400" />
                            {group.name}
                          </h6>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed pl-2.5">
                            {group.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="w-full h-full text-slate-800 dark:text-slate-100">
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-1.5 rounded-full dark:bg-blue-950/50 dark:text-blue-300">
            Actionable B2B Architecture
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-6 mb-6 tracking-tight">
            EU–India Trade & Regulatory Framework
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Practical mechanisms, bilateral chambers of commerce, and single-window entry portals connecting European and Indian enterprises with state-level investment support.
          </p>
        </div>

        {/* Committees Explorer Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
            Trade Desks, Chambers & Regulatory Committees
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Select a theme to explore bilateral chambers, single-window desks, visa portals, and regulatory bodies.
          </p>
        </div>

        {/* Filter Buttons — MOBILE: vertical stack with inline content; DESKTOP: horizontal row */}
        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <div key={f} className="flex flex-col items-center w-full sm:w-auto">
                <button
                  id={`filter-btn-${f}`}
                  onClick={() => {
                    setActiveFilter(f);
                    setOpenIndex(null);
                    // On mobile, scroll to the button so user sees inline content
                    if (typeof window !== 'undefined' && window.innerWidth < 640) {
                      setTimeout(() => {
                        const el = document.getElementById(`filter-btn-${f}`);
                        if (el) {
                          const y = el.getBoundingClientRect().top + window.scrollY - 80;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }
                      }, 150);
                    }
                  }}
                  className={`w-full sm:w-auto px-6 py-3.5 sm:py-2.5 rounded-2xl sm:rounded-full text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2
                    ${isActive
                      ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-200 dark:ring-blue-900/40 ring-offset-2 dark:ring-offset-slate-950"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                    }`}
                >
                  <span className="text-base">{FILTER_ICONS[f]}</span>
                  {f} & Committees
                  {isActive && (
                    <span className="text-[9px] font-mono bg-white/20 border border-white/30 px-1.5 py-0.5 rounded uppercase tracking-wider">
                      Active
                    </span>
                  )}
                </button>

                {/* MOBILE ONLY: Render content inline below the active button */}
                {isActive && (
                  <div className={`sm:hidden w-full mt-3 mb-4 border-l-[3px] ${FILTER_COLORS[f]} rounded-r-2xl pl-4 pr-1 py-4`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">{FILTER_ICONS[f]}</span>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        {f} Committees — {getFiltered(f).length} bodies
                      </span>
                    </div>
                    {renderAccordionList(getFiltered(f))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* DESKTOP ONLY: Render accordion list below all buttons */}
        <div className="hidden sm:flex sm:flex-col gap-4">
          {renderAccordionList(filtered)}
        </div>

      </div>
    </div>
  );
}