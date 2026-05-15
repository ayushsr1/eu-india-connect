"use client";
import { fdiData } from "../../../../content/trade-and-economy/investment-flows/fdi";
import { useState } from "react";

const BAR_COLORS = ["#EA580C", "#2563EB", "#F97316", "#0F172A", "#1E40AF", "#C2410C"];

export default function FDI() {
  const { kpis, collaborationAreas, insights } = fdiData;
  const [hoveredBar, setHoveredBar] = useState(null);

  return (
    <div className="w-full h-full">
      
      {/* 1. Header & KPI Grid */}
      <div className="text-center mb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-secondary">
          Foreign Direct Investment
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-4">
          Deep, Broad <span className="text-secondary">and Growing</span>
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          European FDI in India has surged over 100% in the last decade. 
          With the FTA concluded, FY2026 inflows are expected to set a new record 
          across manufacturing and digital sectors.
        </p>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
        {kpis.map((k, i) => (
          <div key={i} className="text-center group p-6 rounded-3xl hover:bg-slate-50 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold aura-text mb-3">
              {k.num}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              {k.label}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Bar Chart Section (Priorities) */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            FEBI Survey 2026
          </span>
          <h3 className="text-2xl font-bold text-slate-900 mt-2">
            Collaboration Priority Areas
          </h3>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-8 bg-white p-8 rounded-[2rem] border border-border shadow-sm">
          {collaborationAreas.map((b, i) => (
            <div 
              key={i} 
              className="group"
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <div className="flex justify-between items-end mb-3">
                <span className={`text-sm font-bold transition-colors ${
                  hoveredBar === i ? "text-primary" : "text-slate-700"
                }`}>
                  {b.label}
                </span>
                <span className={`font-mono text-xs font-bold transition-colors ${
                  hoveredBar === i ? "text-secondary" : "text-slate-900"
                }`}>
                  {b.pct}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ 
                    width: `${b.pct}%`, 
                    backgroundColor: hoveredBar === i ? "#f97316" : BAR_COLORS[i % BAR_COLORS.length]
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bottom Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-slate-100">
        {insights.map((ins, i) => (
          <div key={i} className="text-center group">
            <div className="text-4xl font-bold aura-text mb-3">
              {ins.num}
            </div>
            <div className="text-[13px] text-slate-500 font-bold leading-relaxed uppercase tracking-wider">
              {ins.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
