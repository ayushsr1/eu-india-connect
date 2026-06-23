import { useState } from "react";
import { supplyChains } from "../../../../content/trade-and-economy/eu-india-trade/supplyChains";
import { 
  ShieldAlert, Factory, Cpu, Route, Shield, Truck, Landmark, 
  Check, Lock, Unlock, Settings, Zap, Network, ArrowRight 
} from "lucide-react";

const ICON_MAP = {
  derisk: ShieldAlert,
  sectors: Factory,
  tech: Cpu,
  imec: Route,
  defense: Shield,
  logistics: Truck,
  policy: Landmark
};

const TICKER = [
  "Trade Diversion", "Semiconductor MoU", "IMEC Corridor", "Critical Minerals",
  "Defence R&D", "Global Gateway", "Decarbonisation", "FDI Growth", "API Security"
];

export default function SupplyChains() {
  // Widget states
  const [deriskVal, setDeriskVal] = useState(8);
  const [activeSector, setActiveSector] = useState("APIs");
  const [techScanned, setTechScanned] = useState(false);
  const [selectedImecNode, setSelectedImecNode] = useState("Mumbai");
  const [defenseSecure, setDefenseSecure] = useState(true);
  const [logisticYear, setLogisticYear] = useState("2030");
  const [policyAlloc, setPolicyAlloc] = useState("Renewables");

  const handleScanTech = () => {
    setTechScanned(true);
    setTimeout(() => {
      // Allow re-scanning
    }, 1500);
  };

  const getBentoBgClass = (id, index) => {
    if (id === "derisk") {
      return "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white border-slate-800 dark:border-slate-700 shadow-xl";
    }
    if (id === "policy") {
      return "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-blue-50/40 via-orange-50/20 to-orange-50/40 dark:from-slate-900/60 dark:via-slate-900/40 dark:to-slate-800/60 border-slate-200/80 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500/50 text-slate-800 dark:text-slate-100";
    }
    
    // Regular bento cards
    switch (id) {
      case "sectors":
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 text-slate-800 dark:text-slate-100";
      case "tech":
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 text-slate-800 dark:text-slate-100";
      case "imec":
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-purple-500 dark:hover:border-purple-500 text-slate-800 dark:text-slate-100";
      case "defense":
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-rose-500 dark:hover:border-rose-500 text-slate-800 dark:text-slate-100";
      case "logistics":
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-400 text-slate-800 dark:text-slate-100";
      default:
        return "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-100";
    }
  };

  return (
    <div className="w-full h-full">
      <div className="w-full">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30 px-4 py-1.5 rounded-full border border-orange-100 dark:border-orange-900/50">
            Strategic Cooperation
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-6 mb-6">
            Supply Chain Resilience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            The EU-India FTA acts as a catalyst for a mutually reinforcing diversification agenda, building robust, democratic supply chains and resilient trade pathways.
          </p>
        </div>

        {/* Ticker */}
        <div className="border-y border-slate-200 dark:border-slate-800 overflow-hidden py-3 mb-16 bg-white dark:bg-slate-900 shadow-sm rounded-2xl">
          <div className="flex gap-12 animate-[ticker_25s_linear_infinite] whitespace-nowrap">
            {[...TICKER, ...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-4 font-mono text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 shrink-0">
                <span className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? "bg-orange-500" : "bg-blue-600"}`} />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
          {supplyChains.map((item, i) => {
            const isDark = item.id === "derisk";
            const bentoClass = getBentoBgClass(item.id, i);
            const Icon = ICON_MAP[item.id] || Factory;

            return (
              <div
                key={item.id}
                className={`group rounded-[2rem] p-8 border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col justify-between ${bentoClass}`}
              >
                <div>
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${isDark ? "bg-white/10 text-white" : "bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 group-hover:scale-110 transition-transform"}`}>
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <span className={`text-xs font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full ${isDark ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`}>
                      {item.tagLabel}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-bold mb-2 tracking-tight ${isDark ? "text-white" : "text-slate-900 dark:text-white"}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm md:text-base font-semibold mb-4 ${isDark ? "text-orange-300" : (item.id === "policy" ? "text-orange-500 dark:text-orange-400" : "text-blue-600 dark:text-blue-400")}`}>
                    {item.sub}
                  </p>

                  <p className={`text-base leading-relaxed mb-6 ${isDark ? "text-slate-200" : "text-slate-600 dark:text-slate-400"}`}>
                    {item.description}
                  </p>

                  {/* INTERACTIVE WIDGETS FOR EACH CARD */}
                  <div className={`my-6 p-4 rounded-2xl border ${isDark ? "bg-white/5 border-white/10" : "bg-slate-50/50 dark:bg-slate-950/50 border-slate-100 dark:border-slate-800"}`}>
                    
                    {/* Widget 1: Strategic De-Risking */}
                    {item.id === "derisk" && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm font-bold text-white">
                          <span>Diversification Target:</span>
                          <span className="text-orange-400">{deriskVal}%</span>
                        </div>
                        <input 
                          type="range" 
                          min="5" 
                          max="15" 
                          value={deriskVal} 
                          onChange={(e) => setDeriskVal(parseInt(e.target.value))}
                          style={{
                            background: `linear-gradient(to right, #f97316 0%, #f97316 ${(deriskVal - 5) * 10}%, rgba(71, 85, 105, 0.4) ${(deriskVal - 5) * 10}%, rgba(71, 85, 105, 0.4) 100%)`
                          }}
                          className="w-full appearance-none h-2 rounded-full cursor-pointer focus:outline-none
                            [&::-webkit-slider-thumb]:appearance-none
                            [&::-webkit-slider-thumb]:h-5
                            [&::-webkit-slider-thumb]:w-5
                            [&::-webkit-slider-thumb]:rounded-full
                            [&::-webkit-slider-thumb]:bg-white
                            [&::-webkit-slider-thumb]:border-2
                            [&::-webkit-slider-thumb]:border-orange-500
                            [&::-webkit-slider-thumb]:shadow-lg
                            [&::-webkit-slider-thumb]:shadow-orange-500/20
                            [&::-webkit-slider-thumb]:transition-all
                            [&::-webkit-slider-thumb]:duration-150
                            [&::-webkit-slider-thumb]:hover:scale-110
                            [&::-webkit-slider-thumb]:active:scale-95
                            [&::-moz-range-thumb]:h-5
                            [&::-moz-range-thumb]:w-5
                            [&::-moz-range-thumb]:rounded-full
                            [&::-moz-range-thumb]:bg-white
                            [&::-moz-range-thumb]:border-2
                            [&::-moz-range-thumb]:border-orange-500
                            [&::-moz-range-thumb]:shadow-lg
                            [&::-moz-range-thumb]:shadow-orange-500/20
                            [&::-moz-range-thumb]:transition-all
                            [&::-moz-range-thumb]:duration-150
                            [&::-moz-range-thumb]:hover:scale-110
                            [&::-moz-range-thumb]:active:scale-95"
                        />
                        <div className="text-xs md:text-sm text-slate-200 font-medium bg-white/5 p-3 rounded-xl border border-white/10 leading-relaxed">
                          Bilateral Trade Value Optimized:<br />
                          <span className="text-white font-extrabold text-base">€{(deriskVal * 1.65).toFixed(1)} Billion</span> annually
                        </div>
                      </div>
                    )}

                    {/* Widget 2: Sectoral Opportunities */}
                    {item.id === "sectors" && (
                      <div className="space-y-3">
                        <div className="flex gap-1.5">
                          {["APIs", "Electronics", "Machinery"].map((sec) => (
                            <button
                              key={sec}
                              onClick={() => setActiveSector(sec)}
                              className={`flex-1 text-xs font-bold py-1.5 px-2 rounded-lg border transition-all ${
                                activeSector === sec
                                  ? "bg-blue-600 text-white border-blue-600"
                                  : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                              }`}
                            >
                              {sec}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs md:text-sm leading-relaxed font-medium text-slate-600 dark:text-slate-300 min-h-[50px]">
                          {activeSector === "APIs" && (
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">Active Ingredients: </span>
                              Strengthens bilateral supply security and self-reliance, with joint facilities reducing supply chain vulnerability by <span className="font-extrabold text-emerald-600 dark:text-emerald-400">35%</span>.
                            </div>
                          )}
                          {activeSector === "Electronics" && (
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">Assembly Integration: </span>
                              Targeting <span className="font-extrabold text-blue-600 dark:text-blue-400">+25%</span> YoY growth in European industrial inputs.
                            </div>
                          )}
                          {activeSector === "Machinery" && (
                            <div>
                              <span className="font-bold text-slate-900 dark:text-white">SME Suppliers: </span>
                              European machinery exports projected to expand by <span className="font-extrabold text-blue-600 dark:text-blue-400">€3.2B</span> post-tariff elimination.
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Widget 3: Key Technology */}
                    {item.id === "tech" && (
                      <div className="space-y-3">
                        <button
                          onClick={handleScanTech}
                          className="w-full flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3.5 rounded-xl shadow-sm transition-all"
                        >
                          <Zap className="w-4 h-4" />
                          {techScanned ? "Resilience Assessment Complete" : "Analyze Tech Synergy"}
                        </button>
                        {techScanned ? (
                          <div className="text-xs md:text-sm font-semibold text-emerald-600 dark:text-emerald-400 animate-fade-in leading-relaxed">
                            Bilateral Rating: <span className="font-extrabold">8.8/10</span><br />
                            <span className="text-slate-600 dark:text-slate-300 font-medium">Secured Semiconductor MoU & joint sourcing of Cobalt/Lithium.</span>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-400 text-center font-medium">
                            Click to scan critical materials & tech partnership status
                          </div>
                        )}
                      </div>
                    )}

                    {/* Widget 4: Strategic Corridors */}
                    {item.id === "imec" && (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400">
                          <span>Route Node:</span>
                          <span className="text-purple-600 dark:text-purple-400 font-extrabold">{selectedImecNode}</span>
                        </div>
                        <div className="flex justify-between items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                          {["Mumbai", "UAE", "Haifa", "Europe"].map((node) => (
                            <button
                              key={node}
                              onClick={() => setSelectedImecNode(node)}
                              className={`flex-1 text-[10px] md:text-xs font-bold py-1 rounded transition-all ${
                                selectedImecNode === node
                                  ? "bg-purple-600 text-white shadow-xs"
                                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                              }`}
                            >
                              {node}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs md:text-sm leading-relaxed font-medium text-slate-600 dark:text-slate-300 min-h-[40px]">
                          {selectedImecNode === "Mumbai" && "Origin Seaport: Connects western Indian industrial hubs."}
                          {selectedImecNode === "UAE" && "Middle East Transit Hub: Reduces transit times through Gulf rail networks."}
                          {selectedImecNode === "Haifa" && "Strategic Mediterranean Gateway: Bypasses Red Sea bottlenecks."}
                          {selectedImecNode === "Europe" && "Terminus: Slashes India-Europe shipment durations by 40%."}
                        </div>
                      </div>
                    )}

                    {/* Widget 5: Defence Cooperation */}
                    {item.id === "defense" && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">IP Safeguards:</span>
                          <button
                            onClick={() => setDefenseSecure(!defenseSecure)}
                            className={`flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
                              defenseSecure 
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400"
                                : "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-400"
                            }`}
                          >
                            {defenseSecure ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                            {defenseSecure ? "Secured" : "Bypass Mode"}
                          </button>
                        </div>
                        <div className="text-xs md:text-sm leading-relaxed font-medium text-slate-600 dark:text-slate-300 min-h-[40px]">
                          {defenseSecure ? (
                            <span><strong className="text-slate-900 dark:text-white">Active Protection:</strong> Joint defense manufacturing R&D operates under strict technology leakage rules.</span>
                          ) : (
                            <span className="text-rose-600 dark:text-rose-400 font-semibold">Warning: Bypassing safeguards increases intellectual property vulnerability.</span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Widget 6: Logistics & Decarbonisation */}
                    {item.id === "logistics" && (
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400">
                          <span>Target Year:</span>
                          <span className="text-blue-600 dark:text-blue-400 font-extrabold">{logisticYear}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                          {["2026", "2028", "2030"].map((y) => (
                            <button
                              key={y}
                              onClick={() => setLogisticYear(y)}
                              className={`text-xs font-bold py-1.5 rounded transition-all ${
                                logisticYear === y
                                  ? "bg-blue-600 text-white shadow-xs"
                                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
                              }`}
                            >
                              {y}
                            </button>
                          ))}
                        </div>
                        <div className="text-xs md:text-sm leading-normal font-medium text-slate-600 dark:text-slate-300 min-h-[38px]">
                          {logisticYear === "2026" && "Green logistics corridors initialized. Emissions target: -15%"}
                          {logisticYear === "2028" && "Automation expansion in Indian container hubs. Emissions target: -28%"}
                          {logisticYear === "2030" && "Net-Zero bilateral corridor active. Slashes carbon footprints by 45%"}
                        </div>
                      </div>
                    )}

                    {/* Widget 7: Investment & Policy */}
                    {item.id === "policy" && (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-xs md:text-sm font-bold text-slate-800 dark:text-slate-100">
                          <span>Global Gateway Focus Area:</span>
                          <span className="text-orange-500 font-extrabold uppercase font-mono tracking-wider">{policyAlloc}</span>
                        </div>
                        <div className="flex gap-2">
                          {["Renewables", "Digital Hub", "Urban Transit"].map((type) => (
                            <button
                              key={type}
                              onClick={() => setPolicyAlloc(type)}
                              className={`flex-1 text-xs font-bold py-2 px-3 rounded-xl border transition-all duration-200 ${
                                policyAlloc === type
                                  ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/10"
                                  : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>

                        {/* Detailed Dashboard Area */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800/60 mt-3">
                          {/* Left Column: Stat Card */}
                          <div className="bg-white/40 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/50 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-500 block mb-1">Target Funding</span>
                              <div className="text-3xl font-black text-slate-900 dark:text-white flex items-baseline gap-1">
                                {policyAlloc === "Renewables" && "€4.5B"}
                                {policyAlloc === "Digital Hub" && "€3.5B"}
                                {policyAlloc === "Urban Transit" && "€2.0B"}
                                <span className="text-xs font-semibold text-slate-500">Allocated</span>
                              </div>
                            </div>
                            <div className="mt-4 space-y-2">
                              <div className="flex justify-between text-[11px] font-semibold text-slate-500">
                                <span>Deployment Progress</span>
                                <span className="text-orange-500">
                                  {policyAlloc === "Renewables" && "35%"}
                                  {policyAlloc === "Digital Hub" && "15%"}
                                  {policyAlloc === "Urban Transit" && "60%"}
                                </span>
                              </div>
                              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div 
                                  className="bg-orange-500 h-full rounded-full transition-all duration-500" 
                                  style={{ 
                                    width: policyAlloc === "Renewables" ? "35%" : policyAlloc === "Digital Hub" ? "15%" : "60%" 
                                  }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Right Column: Key Focus Points */}
                          <div className="space-y-3 flex flex-col justify-center">
                            {policyAlloc === "Renewables" && (
                              <>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>10GW Clean Energy:</strong> Sourced through off-grid solar and wind hybrid systems.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Microgrid Sourcing:</strong> Energizing remote industrial hubs and farming clusters.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Green Hydrogen:</strong> Initial feasibility studies under bilateral clean hydrogen taskforce.
                                  </p>
                                </div>
                              </>
                            )}
                            {policyAlloc === "Digital Hub" && (
                              <>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Undersea Connectivity:</strong> Secure routing corridors linking Mumbai, Marseille, and Genoa.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>5G/6G Security:</strong> Collaborative core encryption standards and hardware testing labs.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Satellite Integration:</strong> Joint remote-sensing ground stations for farming/logistics.
                                  </p>
                                </div>
                              </>
                            )}
                            {policyAlloc === "Urban Transit" && (
                              <>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Metro Hub Expansion:</strong> Multi-modal connectivity in Tier-2 industrial zones.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Electric Bus Fleets:</strong> Deploying 2,500 electric buses with smart charging stations.
                                  </p>
                                </div>
                                <div className="flex gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-300">
                                    <strong>Unified Ticketing:</strong> Cross-platform transit fare cards using open security standards.
                                  </p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>

                      </div>
                    )}

                  </div>

                </div>

                <div className="flex gap-2 flex-wrap mt-auto">
                  {item.actions?.map(a => (
                    <span
                      key={a}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border ${isDark
                          ? "border-slate-600 text-slate-200 bg-slate-800/50"
                          : "border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 group-hover:bg-white dark:group-hover:bg-slate-800 group-hover:border-slate-300 dark:group-hover:border-slate-700"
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
        <div className="mt-16 text-center text-sm font-medium text-slate-400 dark:text-slate-500">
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