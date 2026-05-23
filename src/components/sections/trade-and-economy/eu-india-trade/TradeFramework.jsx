import { tradeFramework } from "../../../../content/trade-and-economy/eu-india-trade//tradeFramework";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FILTERS = ["Policy", "Trade", "Investment", "People"];

const TAG_MAP = {
  Policy: "policy",
  Trade: "trade",
  Investment: "invest",
  People: "people",
};

const PILL_STYLES = {
  policy: "bg-indigo-50 text-indigo-700 border-indigo-100",
  trade: "bg-green-50 text-green-800 border-green-100",
  invest: "bg-primary/10 text-blue-800 border-blue-100",
  people: "bg-secondary/10 text-orange-800 border-orange-100",
};

export default function TradeFramework() {
  const [activeFilter, setActiveFilter] = useState("Policy");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = tradeFramework.filter((d) => d.tag === TAG_MAP[activeFilter]);

  return (
    <div className="w-full h-full">
      <div className="max-w-4xl mx-auto">

        {/* Section heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1 rounded-full">
            Institutional Framework
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mt-6 mb-6">
            EU–India Trade Framework
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Trade relations between the European Union and India are supported by
            several institutional mechanisms that promote economic cooperation,
            regulatory coordination and market access.
          </p>
        </div>

        {/* Filters - Blue/Orange theme */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((f, i) => {
            const isBlue = i % 2 === 0;
            return (
            <button
              key={f}
              onClick={() => {
                setActiveFilter(f);
                setOpenIndex(null); // Close accordion on filter change
              }}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200
                ${
                  activeFilter === f
                    ? isBlue
                      ? "bg-blue-600 text-white shadow-md ring-2 ring-blue-200 ring-offset-1"
                      : "bg-orange-600 text-white shadow-md ring-2 ring-orange-200 ring-offset-1"
                    : isBlue
                      ? "bg-surface text-slate-600 hover:bg-primary/10 hover:text-primary border border-border"
                      : "bg-surface text-slate-600 hover:bg-secondary/10 hover:text-secondary border border-border"
                }`}
            >
              {f}
            </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {filtered.map((item, i) => {
            const isOpen = openIndex === i;
            const isBlue = i % 2 === 0;
            return (
              <div 
                key={i} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen 
                    ? isBlue ? "border-primary/20 bg-primary/10/20 shadow-md" : "border-secondary/20 bg-secondary/10/20 shadow-md"
                    : "border-border bg-white hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none group"
                >
                  <div className="flex items-center gap-4">
                    {item.tag && (
                      <span
                        className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-1.5 rounded-md border ${PILL_STYLES[item.tag]}`}
                      >
                        {item.pillLabel}
                      </span>
                    )}
                    <h3 className={`text-lg font-bold transition-colors ${isOpen ? (isBlue ? "hover:text-primary/80" : "hover:text-secondary/80") : (isBlue ? "text-slate-900 group-hover:text-primary" : "text-slate-900 group-hover:text-secondary")}`}>
                      {item.title}
                    </h3>
                  </div>
                  <div className={`p-1.5 rounded-full transition-all duration-300 ${isOpen ? (isBlue ? "bg-blue-100 text-primary rotate-180" : "bg-orange-100 text-secondary rotate-180") : (isBlue ? "bg-surface text-slate-400 group-hover:bg-primary/10 group-hover:text-primary" : "bg-surface text-slate-400 group-hover:bg-secondary/10 group-hover:text-secondary")}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                
                {/* Accordion Content */}
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-60 opacity-100 pb-6 px-6" : "max-h-0 opacity-0 overflow-hidden px-6"
                  }`}
                >
                  <div className="pt-2 border-t border-border">
                    <p className="text-slate-600 text-base leading-relaxed pt-2">
                      {item.description}
                    </p>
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