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
  invest: "bg-blue-50 text-blue-800 border-blue-100",
  people: "bg-orange-50 text-orange-800 border-orange-100",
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
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-orange-500 bg-orange-50 px-3 py-1 rounded-full">
            Institutional Framework
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-6 mb-6">
            EU–India Trade Framework
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Trade relations between the European Union and India are supported by
            several institutional mechanisms that promote economic cooperation,
            regulatory coordination and market access.
          </p>
        </div>

        {/* Filters - Blue/Orange theme */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => {
                setActiveFilter(f);
                setOpenIndex(null); // Close accordion on filter change
              }}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200
                ${
                  activeFilter === f
                    ? "bg-orange-600 text-white shadow-md ring-2 ring-orange-200 ring-offset-1"
                    : "bg-gray-50 text-gray-600 hover:bg-orange-50 hover:text-orange-600 border border-gray-200"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {filtered.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div 
                key={i} 
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-orange-200 bg-orange-50/20 shadow-md" : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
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
                    <h3 className={`text-lg font-bold transition-colors ${isOpen ? "text-orange-700" : "text-gray-900 group-hover:text-orange-600"}`}>
                      {item.title}
                    </h3>
                  </div>
                  <div className={`p-1.5 rounded-full transition-all duration-300 ${isOpen ? "bg-orange-100 text-orange-600 rotate-180" : "bg-gray-50 text-gray-400 group-hover:bg-orange-50 group-hover:text-orange-500"}`}>
                    <ChevronDown size={20} />
                  </div>
                </button>
                
                {/* Accordion Content */}
                <div 
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-60 opacity-100 pb-6 px-6" : "max-h-0 opacity-0 overflow-hidden px-6"
                  }`}
                >
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-gray-600 text-base leading-relaxed pt-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-6 text-center text-xs font-medium text-gray-400 border-t border-gray-200">
          Source · EU–India Strategic Partnership | Updated March 2026
        </div>

      </div>
    </div>
  );
}