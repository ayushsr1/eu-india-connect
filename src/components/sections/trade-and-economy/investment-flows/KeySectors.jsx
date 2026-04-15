"use client";
import { useState } from "react";
import { keySectors } from "../../../../content/trade-and-economy/investment-flows/keySectors";

const SECTOR_COLORS = ["#f97316", "#f59e0b", "#fdba74", "#1a1a2e", "#2d2d44", "#0f766e"];

// --- Sub-components ---

const SectorDetail = ({ s, isOpen }) => (
  <div className={`overflow-hidden transition-all duration-500 ease-in-out bg-orange-50/30 ${isOpen ? "max-h-[500px] border-b border-gray-100" : "max-h-0"}`}>
    <div className="grid md:grid-cols-2 gap-8 p-8 ml-12">
      {/* Left: Description & Tags */}
      <div>
        <p className="text-sm leading-relaxed text-gray-600 mb-6">
          {s.desc}
        </p>
        <div className="flex flex-wrap gap-2">
          {s.actions.map((a, ai) => (
            <button key={ai} className="font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 border border-gray-200 rounded-full hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-gray-500">
              {a} ↗
            </button>
          ))}
        </div>
      </div>

      {/* Right: Key Stats */}
      <div className="grid grid-cols-2 gap-6 border-l border-gray-100 pl-8">
        {s.stats.map((st, si) => (
          <div key={si}>
            <div className="text-2xl font-bold text-blue-700 mb-1 tracking-tight">
              {st.n}
            </div>
            <div className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              {st.l}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default function KeySectors() {
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      
      {/* 1. Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Strategic Focus · EU–India 2026
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          Priority <span className="text-orange-500">Sectors</span> for EU Capital
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Based on the FEBI Survey 2026 and the 2030 Strategic Agenda — 
          identifying where expansion is deepest.
        </p>
      </div>

      {/* 2. Interactive Sector List */}
      <div className="flex flex-col border border-gray-100 rounded-xl overflow-hidden bg-white">
        {keySectors.map((s, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={i} className="group">
              {/* Row */}
              <div
                onClick={() => setOpenIdx(isOpen ? null : i)}
                className={`flex items-center justify-between py-5 px-6 cursor-pointer transition-all border-b border-gray-100 last:border-b-0 ${
                  isOpen ? "bg-orange-50" : "hover:bg-gray-50"
                }`}
              >
                {/* Left: Index, Color Bar, Title */}
                <div className="flex items-center gap-5 flex-1">
                  <span className={`font-mono text-sm font-semibold transition-colors ${
                    isOpen ? "text-orange-600" : "text-gray-400"
                  }`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`w-1 h-8 rounded-full transition-all ${
                    isOpen ? "bg-orange-500" : ""
                  }`} style={{ backgroundColor: isOpen ? "#f97316" : SECTOR_COLORS[i % SECTOR_COLORS.length] }} />
                  <div>
                    <h3 className={`text-base font-bold tracking-tight transition-colors ${
                      isOpen ? "text-orange-600" : "text-gray-900"
                    }`}>
                      {s.name}
                    </h3>
                    <p className="font-mono text-[9px] tracking-widest uppercase text-gray-400">{s.sub}</p>
                  </div>
                </div>

                {/* Right: Progress & Toggle */}
                <div className="flex items-center gap-6">
                  <div className="hidden sm:flex items-center gap-3">
                    <div className="w-28 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-700 ease-out" 
                        style={{ 
                          width: isOpen ? `${s.pct}%` : "15%", 
                          backgroundColor: isOpen ? "#f97316" : SECTOR_COLORS[i % SECTOR_COLORS.length]
                        }} 
                      />
                    </div>
                    <span className={`font-mono text-xs font-bold w-8 text-right transition-colors ${
                      isOpen ? "text-orange-600" : "text-gray-900"
                    }`}>
                      {s.pct}%
                    </span>
                  </div>
                  <span className={`text-gray-400 transition-all duration-300 text-lg ${
                    isOpen ? "rotate-90 text-orange-500" : ""
                  }`}>
                    ›
                  </span>
                </div>
              </div>

              {/* Collapsible Content */}
              <SectorDetail s={s} isOpen={isOpen} />
            </div>
          );
        })}
      </div>

      {/* 3. Footer */}
      <footer className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
        <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
          Source: FEBI Business Sentiment Survey 2026
        </span>
        <a href="#" className="text-xs font-medium uppercase tracking-wider text-orange-600 hover:text-orange-700 transition-colors">
          Full Sector Analysis →
        </a>
      </footer>

    </section>
  );
}