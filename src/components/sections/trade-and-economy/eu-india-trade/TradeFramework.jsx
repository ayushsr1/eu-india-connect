import { tradeFramework } from "../../../../content/trade-and-economy/eu-india-trade/tradeFramework";
import { useState } from "react";
import {
  ChevronDown,
  Users,
  Building2,
  Calendar,
  Target,
  ExternalLink,
  Globe2,
  Cpu,
  Shield,
  Network,
  BriefcaseBusiness,
} from "lucide-react";

/*
|--------------------------------------------------------------------------
| EU–INDIA STRATEGIC AGENDA — 2026
|--------------------------------------------------------------------------
| Pillars follow the Joint EU–India Comprehensive Strategic Agenda:
|
| 1. Prosperity & Sustainability
| 2. Technology & Innovation
| 3. Security & Defence
| 4. Connectivity & Global Issues
| 5. Enablers
|
| The underlying tradeFramework objects can continue using their own
| granular tags (trade, technology, security, etc.).
|--------------------------------------------------------------------------
*/

const FILTERS = [
  "Prosperity",
  "Technology",
  "Security",
  "Connectivity",
  "Enablers",
];

const FILTER_ICONS = {
  Prosperity: "📈",
  Technology: "⚙️",
  Security: "🛡️",
  Connectivity: "🌐",
  Enablers: "🤝",
};

const FILTER_COLORS = {
  Prosperity:
    "border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20",
  Technology:
    "border-blue-400 bg-blue-50/50 dark:bg-blue-950/20",
  Security:
    "border-red-400 bg-red-50/50 dark:bg-red-950/20",
  Connectivity:
    "border-violet-400 bg-violet-50/50 dark:bg-violet-950/20",
  Enablers:
    "border-amber-400 bg-amber-50/50 dark:bg-amber-950/20",
};

const PILL_STYLES = {
  trade:
    "bg-emerald-50 text-emerald-800 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/50",

  sustainability:
    "bg-green-50 text-green-800 border-green-100 dark:bg-green-950/40 dark:text-green-300 dark:border-green-900/50",

  technology:
    "bg-blue-50 text-blue-800 border-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900/50",

  research:
    "bg-cyan-50 text-cyan-800 border-cyan-100 dark:bg-cyan-950/40 dark:text-cyan-300 dark:border-cyan-900/50",

  security:
    "bg-red-50 text-red-800 border-red-100 dark:bg-red-950/40 dark:text-red-300 dark:border-red-900/50",

  connectivity:
    "bg-violet-50 text-violet-800 border-violet-100 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-900/50",

  global:
    "bg-indigo-50 text-indigo-800 border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-900/50",

  people:
    "bg-amber-50 text-amber-800 border-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/50",

  business:
    "bg-orange-50 text-orange-800 border-orange-100 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-900/50",

  institution:
    "bg-slate-100 text-slate-800 border-slate-200 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700",
};

/*
|--------------------------------------------------------------------------
| Map granular object tags → 2026 Strategic Agenda pillars
|--------------------------------------------------------------------------
*/

const PILLAR_MAP = {
  trade: "Prosperity",
  sustainability: "Prosperity",

  technology: "Technology",
  research: "Technology",

  security: "Security",

  connectivity: "Connectivity",
  global: "Connectivity",

  people: "Enablers",
  business: "Enablers",
  institution: "Enablers",
};

const PILLAR_DESCRIPTIONS = {
  Prosperity:
    "Trade, investment, strategic value chains, clean transition and economic resilience.",

  Technology:
    "AI, semiconductors, quantum, digital cooperation, research and innovation.",

  Security:
    "Security, defence, cyber, maritime security and strategic resilience.",

  Connectivity:
    "Transport, energy, digital connectivity and cooperation on global issues.",

  Enablers:
    "Skills mobility, business engagement and institutional mechanisms.",
};

const PILLAR_ICONS = {
  Prosperity: Globe2,
  Technology: Cpu,
  Security: Shield,
  Connectivity: Network,
  Enablers: BriefcaseBusiness,
};

export default function TradeFramework() {
  const [activeFilter, setActiveFilter] = useState("Prosperity");
  const [openIndex, setOpenIndex] = useState(null);

  /*
   * Map each existing object to the new 2026 strategic pillar.
   */
  const getFiltered = (filter) =>
    tradeFramework.filter(
      (item) => PILLAR_MAP[item.tag] === filter
    );

  const filtered = getFiltered(activeFilter);

  /*
   * Render accordion list
   */
  const renderAccordionList = (items) => (
    <div className="flex flex-col gap-3 w-full">
      {items.map((item, i) => {
        const itemKey = `${item.tag}-${i}`;
        const isOpen = openIndex === itemKey;

        return (
          <div
            key={itemKey}
            id={`accordion-${itemKey}`}
            style={{ scrollMarginTop: "90px" }}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-white dark:bg-slate-900 ${
              isOpen
                ? "border-orange-200 dark:border-orange-900/60 shadow-md ring-1 ring-orange-100 dark:ring-orange-900/20"
                : "border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs"
            }`}
          >
            {/* ---------------------------------------------------------
                Accordion Trigger
            --------------------------------------------------------- */}

            <button
              onClick={() => {
                const willOpen = !isOpen;

                if (willOpen) {
                  let targetY = window.scrollY;

                  const el = document.getElementById(
                    `accordion-${itemKey}`
                  );

                  if (el) {
                    const currentTop =
                      el.getBoundingClientRect().top +
                      window.scrollY;

                    targetY = currentTop - 90;

                    /*
                     * If another accordion above this one is open,
                     * account for its height before scrolling.
                     */
                    if (openIndex && openIndex !== itemKey) {
                      const [openTag, openIdxStr] =
                        openIndex.split("-");

                      const [clickedTag, clickedIdxStr] =
                        itemKey.split("-");

                      const openIdx = parseInt(openIdxStr, 10);
                      const clickedIdx = parseInt(
                        clickedIdxStr,
                        10
                      );

                      if (
                        openTag === clickedTag &&
                        openIdx < clickedIdx
                      ) {
                        const openEl =
                          document.getElementById(
                            `accordion-${openIndex}`
                          );

                        if (openEl) {
                          const contentWrapper =
                            openEl.querySelector(
                              ".accordion-content"
                            );

                          if (contentWrapper) {
                            targetY -=
                              contentWrapper.offsetHeight;
                          }
                        }
                      }
                    }
                  }

                  setOpenIndex(itemKey);

                  window.scrollTo({
                    top: targetY,
                    behavior: "smooth",
                  });
                } else {
                  setOpenIndex(null);
                }
              }}
              className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between focus:outline-none group cursor-pointer"
            >
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap sm:flex-nowrap min-w-0">
                {/* Tag */}
                {item.tag && (
                  <span
                    className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-md border shrink-0 ${
                      PILL_STYLES[item.tag] ||
                      "bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    {item.pillLabel || item.tag}
                  </span>
                )}

                <div className="min-w-0">
                  <h4
                    className={`text-base sm:text-lg font-bold transition-colors leading-tight ${
                      isOpen
                        ? "text-orange-600 dark:text-orange-400"
                        : "text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400"
                    }`}
                  >
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                    Oversight: {item.oversight}
                  </p>
                </div>
              </div>

              <div
                className={`p-1.5 rounded-full transition-all duration-300 shrink-0 ${
                  isOpen
                    ? "bg-orange-100 text-orange-600 dark:bg-orange-950 dark:text-orange-400 rotate-180"
                    : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 group-hover:bg-orange-50 group-hover:text-orange-600 dark:group-hover:bg-orange-950 dark:group-hover:text-orange-400"
                }`}
              >
                <ChevronDown size={18} />
              </div>
            </button>

            {/* ---------------------------------------------------------
                Accordion Content
            --------------------------------------------------------- */}

            <div
              className={`accordion-content transition-all duration-300 ease-in-out ${
                isOpen
                  ? "max-h-[5000px] overflow-visible border-t border-slate-100 dark:border-slate-800"
                  : "max-h-0 overflow-hidden"
              }`}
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

                {/* Metadata */}
                <div className="grid sm:grid-cols-2 gap-4">

                  {/* Oversight */}
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                    <Building2
                      size={20}
                      className="text-orange-500 shrink-0 mt-0.5"
                    />

                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 block">
                        Oversight Agency
                      </span>

                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                        {item.oversight}
                      </span>
                    </div>
                  </div>

                  {/* Frequency */}
                  <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                    <Calendar
                      size={20}
                      className="text-orange-500 shrink-0 mt-0.5"
                    />

                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 block">
                        Status & Frequency
                      </span>

                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                        {item.frequency}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Objectives + Working Groups */}
                <div className="grid md:grid-cols-2 gap-6 pt-2">

                  {/* Strategic Objectives */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Target
                        size={16}
                        className="text-orange-500"
                      />

                      <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                        Strategic Objectives
                      </h5>
                    </div>

                    <ul className="space-y-2.5">
                      {item.strategicObjectives?.map(
                        (obj, idx) => (
                          <li
                            key={idx}
                            className="flex gap-2.5 items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0 mt-2" />

                            <span>{obj}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Working Groups */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users
                        size={16}
                        className="text-orange-500"
                      />

                      <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                        Working Mechanisms
                      </h5>
                    </div>

                    <div className="space-y-3">
                      {item.workingGroups?.map(
                        (group, idx) => (
                          <div
                            key={idx}
                            className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs"
                          >
                            <h6 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                              <span className="w-1 h-3 rounded-full bg-orange-500 dark:bg-orange-400" />

                              {group.name}
                            </h6>

                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed pl-2.5">
                              {group.description}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* -----------------------------------------------------
                    Official Sources
                ----------------------------------------------------- */}

                {item.officialLinks?.length > 0 && (
                  <div className="pt-2">
                    <div className="flex items-center gap-2 mb-3">
                      <ExternalLink
                        size={16}
                        className="text-orange-500"
                      />

                      <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                        Official Sources
                      </h5>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {item.officialLinks.map(
                        (link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-orange-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                          >
                            {link.name}

                            <ExternalLink size={12} />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  /*
  |--------------------------------------------------------------------------
  | Main UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="w-full h-full text-slate-800 dark:text-slate-100">
      <div className="max-w-5xl mx-auto">

        {/* -------------------------------------------------------------
            Section Heading
        ------------------------------------------------------------- */}

        <div className="text-center mb-16">

          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-1.5 rounded-full dark:bg-blue-950/50 dark:text-blue-300">
            EU–India Strategic Agenda 2030
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-6 mb-6 tracking-tight">
            EU–India Strategic Cooperation Framework
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore the bilateral mechanisms, strategic priorities and
            institutional architecture underpinning EU–India cooperation
            towards 2030.
          </p>
        </div>

        {/* -------------------------------------------------------------
            Pillar Description
        ------------------------------------------------------------- */}

        <div className="mb-8 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {PILLAR_DESCRIPTIONS[activeFilter]}
          </p>
        </div>

        {/* -------------------------------------------------------------
            Pillar Filters
        ------------------------------------------------------------- */}

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 mb-8">

          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count = getFiltered(filter).length;

            return (
              <div
                key={filter}
                className="flex flex-col items-center w-full sm:w-auto"
              >

                <button
                  id={`filter-btn-${filter}`}
                  onClick={() => {
                    setActiveFilter(filter);
                    setOpenIndex(null);

                    if (
                      typeof window !== "undefined" &&
                      window.innerWidth < 640
                    ) {
                      setTimeout(() => {
                        const el =
                          document.getElementById(
                            `filter-btn-${filter}`
                          );

                        if (el) {
                          const y =
                            el.getBoundingClientRect().top +
                            window.scrollY -
                            80;

                          window.scrollTo({
                            top: y,
                            behavior: "smooth",
                          });
                        }
                      }, 150);
                    }
                  }}
                  className={`w-full sm:w-auto px-5 py-3.5 sm:py-2.5 rounded-2xl sm:rounded-full text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-200 dark:ring-blue-900/40 ring-offset-2 dark:ring-offset-slate-950"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span className="text-base">
                    {FILTER_ICONS[filter]}
                  </span>

                  {filter}

                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-white/20 border border-white/30"
                        : "bg-slate-100 dark:bg-slate-800"
                    }`}
                  >
                    {count}
                  </span>

                  {isActive && (
                    <span className="text-[9px] font-mono bg-white/20 border border-white/30 px-1.5 py-0.5 rounded uppercase tracking-wider">
                      Active
                    </span>
                  )}
                </button>

                {/* Mobile inline content */}
                {isActive && (
                  <div
                    className={`sm:hidden w-full mt-3 mb-4 border-l-[3px] ${
                      FILTER_COLORS[filter]
                    } rounded-r-2xl pl-4 pr-1 py-4`}
                  >
                    <div className="flex items-center gap-2 mb-3">

                      <span className="text-lg">
                        {FILTER_ICONS[filter]}
                      </span>

                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        {filter} — {count} mechanisms
                      </span>
                    </div>

                    {renderAccordionList(
                      getFiltered(filter)
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* -------------------------------------------------------------
            Desktop Accordion
        ------------------------------------------------------------- */}

        <div className="hidden sm:flex sm:flex-col gap-4">
          {renderAccordionList(filtered)}
        </div>

        {/* -------------------------------------------------------------
            Source Note
        ------------------------------------------------------------- */}

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
          <p className="text-[11px] text-slate-500 dark:text-slate-700 text-center leading-relaxed">
            Framework aligned with the Joint EU–India Comprehensive
            Strategic Agenda endorsed at the 16th EU–India Summit on
            27 January 2026. Individual mechanisms should be read
            alongside their respective official EU and Indian institutional
            sources.
          </p>
        </div>

      </div>
    </div>
  );
}