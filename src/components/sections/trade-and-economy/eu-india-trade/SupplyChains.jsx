// SupplyChains.jsx
import { supplyChains } from "../../../../content/trade-and-economy/eu-india-trade/supplyChains";
import { useState } from "react";

const TAG_STYLE = {
  semicon:  "bg-blue-50 text-blue-700 border-blue-100",
  pharma:   "bg-purple-50 text-purple-700 border-purple-100",
  energy:   "bg-green-50 text-green-700 border-green-100",
  digital:  "bg-indigo-50 text-indigo-700 border-indigo-100",
  raw:      "bg-orange-50 text-orange-700 border-orange-100",
  agri:     "bg-amber-50 text-amber-700 border-amber-100",
};

const TICKER = ["Semiconductor fabs","Pharmaceutical APIs","Solar components","Subsea cables","Rare earth elements","Cold chain logistics","Battery minerals","Green hydrogen","Chip design IP","Biosimilars"];

export default function SupplyChains() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header with orange accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Strategic Cooperation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Supply Chain Resilience
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            The EU and India are deepening cooperation to build resilient supply chains 
            in critical industries and reduce strategic dependencies.
          </p>
        </div>
        
        {/* Ticker */}
        <div className="border-y border-gray-100 overflow-hidden py-2 mb-12 bg-gray-50 rounded-xl">
          <div className="flex gap-12 animate-[ticker_18s_linear_infinite] whitespace-nowrap">
            {[...TICKER,...TICKER].map((t,i) => (
              <span key={i} className="flex items-center gap-4 font-mono text-[11px] tracking-widest uppercase text-gray-400 shrink-0">
                <span className="w-1 h-1 rounded-full bg-orange-400" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Section - Blue/Orange theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="p-8 border-b md:border-b-0 md:border-r border-gray-100 bg-gradient-to-br from-gray-50 to-white">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-orange-500 mb-6">
              EU — India · Strategic Cooperation
            </p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              Supply<br />
              <span className="text-orange-500">Chain</span><br />
              Resilience
            </h2>
          </div>
          <div className="p-8 flex flex-col justify-between">
            <p className="text-sm leading-relaxed text-gray-500">
              The EU and India are deepening cooperation to build resilient supply chains 
              in critical industries and reduce strategic dependencies.
            </p>
            <div className="flex gap-8 mt-6">
              {[["6","Priority Sectors"],["2","Strategic Blocs"],["∞","Opportunities"]].map(([n,l]) => (
                <div key={l}>
                  <div className="text-2xl font-bold text-blue-600">{n}</div>
                  <div className="font-mono text-[9px] tracking-widest uppercase text-gray-400 mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Bar - Orange */}
        <div className="h-1 bg-gray-100 rounded-full mt-4">
          <div
            className="h-full bg-orange-500 rounded-full transition-all duration-500"
            style={{ width: open !== null ? `${((open + 1) / supplyChains.length) * 100}%` : "0%" }}
          />
        </div>

        {/* Accordion */}
        <div className="flex flex-col border border-gray-100 rounded-xl overflow-hidden bg-white mt-4">
          {supplyChains.map((item, i) => (
            <div key={i} className="border-b last:border-b-0 border-gray-100">
              <div
                onClick={() => setOpen(open === i ? null : i)}
                className={`grid cursor-pointer transition-all duration-200 ${open === i ? "bg-orange-50" : "hover:bg-gray-50"}`}
                style={{ gridTemplateColumns: "48px 1fr auto", minHeight: 68 }}
              >
                <div className={`font-mono text-[11px] flex items-center justify-center border-r border-gray-100 transition-all ${open === i ? "text-orange-600 font-semibold" : "text-gray-400"}`}>
                  {String(i+1).padStart(2,"0")}
                </div>
                <div className="px-6 py-4 flex flex-col gap-1 justify-center">
                  <span className={`text-base font-semibold tracking-tight transition-colors ${open === i ? "text-orange-600" : "text-gray-900"}`}>
                    {item.title}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-gray-400">{item.sub}</span>
                </div>
                <div className="flex items-center gap-3 px-5 border-l border-gray-100">
                  <span className={`font-mono text-[9px] tracking-widest uppercase px-2.5 py-1 rounded-full border ${TAG_STYLE[item.sector]}`}>
                    {item.tagLabel}
                  </span>
                  <span className={`text-gray-400 transition-transform duration-300 ${open === i ? "rotate-90 text-orange-500" : ""}`}>›</span>
                </div>
              </div>

              {/* Expanded Content */}
              <div className={`overflow-hidden transition-all duration-300 bg-gray-50 ${open === i ? "max-h-80" : "max-h-0"}`}>
                <div className="grid border-t border-gray-100" style={{ gridTemplateColumns: "48px 1fr" }}>
                  <div className="flex justify-center pt-5">
                    <div className="w-px bg-orange-200 min-h-[80px]" />
                  </div>
                  <div className="py-5 pr-6">
                    <p className="text-sm leading-relaxed text-gray-600 mb-4">{item.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {item.actions?.map(a => (
                        <button key={a} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border border-gray-200 rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-gray-500">
                          {a} ↗
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-400">
          Source · EU–India Trade & Technology Council | Updated March 2026
        </div>

      </div>

      {/* Add animation keyframes */}
      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-\[ticker_18s_linear_infinite\] {
          animation: ticker 18s linear infinite;
        }
      `}</style>
    </section>
  );
}