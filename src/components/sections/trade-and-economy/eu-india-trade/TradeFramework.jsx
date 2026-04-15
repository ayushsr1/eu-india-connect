import { tradeFramework } from "../../../../content/trade-and-economy/eu-india-trade//tradeFramework";
import { useState } from "react";

const FILTERS = ["All Areas", "Policy", "Trade", "Investment", "People"];

const TAG_MAP = {
  "All Areas": "all",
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
  const [active, setActive] = useState("All Areas");

  const filtered =
    active === "All Areas"
      ? tradeFramework
      : tradeFramework.filter((d) => d.tag === TAG_MAP[active]);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section heading */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Institutional Framework
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            EU–India Trade Framework
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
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
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${
                  active === f
                    ? "bg-orange-600 text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-orange-50 hover:text-orange-600 border border-gray-200"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-300"
            >
              {/* Pill */}
              {item.tag && (
                <span
                  className={`inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${PILL_STYLES[item.tag]}`}
                >
                  {item.pillLabel}
                </span>
              )}

              {/* Title */}
              <h3 className="text-lg font-semibold mt-3 mb-2 text-gray-900 group-hover:text-orange-600 transition-colors">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>

              {/* Subtle hover indicator */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-orange-600 font-medium">Learn more →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 text-center text-xs text-gray-400 border-t border-gray-200">
          Source · EU–India Strategic Partnership | Updated March 2026
        </div>

      </div>
    </section>
  );
}