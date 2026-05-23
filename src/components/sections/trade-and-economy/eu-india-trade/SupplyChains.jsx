import { supplyChains } from "../../../../content/trade-and-economy/eu-india-trade/supplyChains";
import { ShieldAlert, Factory, Cpu, Route, Shield, Truck, Landmark } from "lucide-react";

const ICON_MAP = {
  derisk: ShieldAlert,
  sectors: Factory,
  tech: Cpu,
  imec: Route,
  defense: Shield,
  logistics: Truck,
  policy: Landmark
};

const BENTO_CLASSES = [
  "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-slate-700 shadow-xl", // 0: De-risking
  "bg-white border-border hover:border-blue-300", // 1: Manufacturing
  "bg-white border-border hover:border-green-300", // 2: Tech
  "bg-white border-border hover:border-purple-300", // 3: IMEC
  "bg-white border-border hover:border-red-300", // 4: Defense
  "bg-white border-border hover:border-blue-300", // 5: Logistics
  "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-blue-50 to-orange-50 border-primary/20 hover:border-orange-300", // 6: Policy
];

const TICKER = [
  "Trade Diversion", "Semiconductor MoU", "IMEC Corridor", "Critical Minerals", 
  "Defence R&D", "Global Gateway", "Decarbonisation", "FDI Growth", "API Security"
];

export default function SupplyChains() {
  return (
    <div className="w-full h-full">
      <div className="w-full">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary bg-orange-50/50 px-4 py-1.5 rounded-full border border-orange-100/50">
            Strategic Cooperation
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-6 mb-6">
            Supply Chain Resilience
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            The EU-India FTA acts as a catalyst for a mutually reinforcing de-risking and diversification agenda, building democratic supply chains less reliant on China.
          </p>
        </div>
        
        {/* Ticker */}
        <div className="border-y border-border overflow-hidden py-3 mb-16 bg-white shadow-sm rounded-2xl">
          <div className="flex gap-12 animate-[ticker_25s_linear_infinite] whitespace-nowrap">
            {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-4 font-mono text-xs font-bold tracking-widest uppercase text-slate-400 shrink-0">
                <span className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? "bg-primary" : "bg-secondary"}`} />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
          {supplyChains.map((item, i) => {
            const isDark = i === 0;
            const bentoClass = BENTO_CLASSES[i] || "bg-white border-border";
            const Icon = ICON_MAP[item.id] || Factory;

            return (
              <div 
                key={item.id} 
                className={`group rounded-[2rem] p-8 border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between ${bentoClass}`}
              >
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${isDark ? "bg-white/10 text-white" : "bg-surface text-slate-800 border border-border group-hover:scale-110 transition-transform"}`}>
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full ${isDark ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}`}>
                      {item.tagLabel}
                    </span>
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm font-semibold mb-4 ${isDark ? "text-slate-300" : (i % 2 === 0 ? "text-secondary" : "text-primary")}`}>
                    {item.sub}
                  </p>
                  
                  <p className={`text-base leading-relaxed mb-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    {item.description}
                  </p>
                </div>

                <div className="flex gap-2 flex-wrap mt-auto">
                  {item.actions?.map(a => (
                    <span 
                      key={a} 
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${
                        isDark 
                          ? "border-slate-600 text-slate-200 bg-slate-800/50" 
                          : "border-border text-slate-600 bg-surface group-hover:bg-white group-hover:border-gray-300"
                      }`}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm font-medium text-slate-400">
          Source · EU–India Strategic Partnership Framework
        </div>

      </div>

      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-\[ticker_25s_linear_infinite\] {
          animation: ticker 25s linear infinite;
        }
      `}</style>
    </div>
  );
}