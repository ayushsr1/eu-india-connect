import { tradeFramework } from "../../../../content/trade-and-economy/eu-india-trade/tradeFramework";
import { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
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

export default function TradeFramework() {
  const [activeFilter, setActiveFilter] = useState("Policy");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = tradeFramework.filter((d) => d.tag === TAG_MAP[activeFilter]);

  return (
    <div className="w-full h-full text-slate-800 dark:text-slate-100">
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-1.5 rounded-full dark:bg-blue-950/50 dark:text-blue-300">
            Institutional Architecture
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-6 mb-6 tracking-tight">
            EU–India Strategic Framework
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Bilateral cooperation is governed by a multi-tiered architecture that spans high-level 
            summit guidance, ministerial mechanisms, and specialized joint working groups.
          </p>
        </div>

        {/* Committees Explorer Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
            Governance & Joint Committees
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Select a theme to explore active dialogues, ministerial oversight bodies, and working groups.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f;
            return (
              <button
                key={f}
                onClick={() => {
                  setActiveFilter(f);
                  setOpenIndex(null);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer
                  ${isActive
                    ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-200 dark:ring-blue-900/40 ring-offset-2 dark:ring-offset-slate-950"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-250 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                  }`}
              >
                {f} & Committees
              </button>
            );
          })}
        </div>

        {/* Expanded Accordion list */}
        <div className="flex flex-col gap-4">
          {filtered.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 bg-white dark:bg-slate-900
                  ${isOpen
                    ? "border-blue-200 dark:border-blue-900/60 shadow-md ring-1 ring-blue-100 dark:ring-blue-900/20"
                    : "border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs"
                  }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group cursor-pointer"
                >
                  <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
                    {item.tag && (
                      <span
                        className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-1 rounded-md border ${PILL_STYLES[item.tag]}`}
                      >
                        {item.pillLabel}
                      </span>
                    )}
                    <div>
                      <h4 className={`text-lg font-bold transition-colors ${isOpen ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"}`}>
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 line-clamp-1">
                        Oversight: {item.oversight}
                      </p>
                    </div>
                  </div>
                  <div className={`p-1.5 rounded-full transition-all duration-300 shrink-0 ${isOpen ? "bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400 rotate-180" : "bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 dark:group-hover:bg-blue-950 dark:group-hover:text-blue-400"}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                {/* Accordion Content */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden
                    ${isOpen ? "max-h-[1000px] border-t border-slate-150 dark:border-slate-800" : "max-h-0"}`}
                >
                  <div className="p-6 bg-slate-50/50 dark:bg-slate-950/20 space-y-6">
                    
                    {/* Executive Description */}
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-550 block mb-1">
                        Executive Mandate
                      </span>
                      <p className="text-slate-700 dark:text-slate-350 text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                        <Building2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-550 block">
                            Oversight Agency
                          </span>
                          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block mt-0.5">
                            {item.oversight}
                          </span>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs flex gap-3">
                        <Calendar size={20} className="text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider font-mono text-slate-400 dark:text-slate-550 block">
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
                          <Target size={16} className="text-blue-500" />
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                            Strategic Objectives
                          </h5>
                        </div>
                        <ul className="space-y-2.5">
                          {item.strategicObjectives.map((obj, idx) => (
                            <li key={idx} className="flex gap-2.5 items-start text-sm text-slate-600 dark:text-slate-450 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-2" />
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Working Groups */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-blue-500" />
                          <h5 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                            Joint Working Groups (JWGs)
                          </h5>
                        </div>
                        <div className="space-y-3">
                          {item.workingGroups.map((group, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-2xs">
                              <h6 className="text-sm font-extrabold text-slate-805 dark:text-slate-200 flex items-center gap-1.5">
                                <span className="w-1 h-3 rounded-full bg-blue-600 dark:bg-blue-500" />
                                {group.name}
                              </h6>
                              <p className="text-xs text-slate-500 dark:text-slate-450 mt-1 leading-relaxed pl-2.5">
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

      </div>
    </div>
  );
}