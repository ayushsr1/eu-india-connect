"use client";
import { fdiData } from "../../../../content/trade-and-economy/investment-flows/fdi";
import { useState } from "react";

const BAR_COLORS = ["#f97316", "#f59e0b", "#fdba74", "#1a1a2e", "#2d2d44", "#3d3d5c"];

export default function FDI() {
  const { kpis, collaborationAreas, insights, source } = fdiData;
  const [hoveredBar, setHoveredBar] = useState(null);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      
      {/* 1. Header & KPI Grid */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Foreign Direct Investment
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          Deep, Broad <span className="text-orange-500">and Growing</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          European FDI in India has surged over 100% in the last decade. 
          With the FTA concluded, FY2026 inflows are expected to set a new record 
          across manufacturing and digital sectors.
        </p>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {kpis.map((k, i) => (
          <div key={i} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer group">
            <div className="text-3xl md:text-4xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-2">
              {k.num}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-gray-500">
              {k.label}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Bar Chart Section (Priorities) */}
      <div className="mb-16">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            FEBI Survey 2026
          </span>
          <h3 className="text-xl font-semibold text-gray-900 mt-2">
            Future Collaboration Priority Areas
          </h3>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6">
          {collaborationAreas.map((b, i) => (
            <div 
              key={i} 
              className="group"
              onMouseEnter={() => setHoveredBar(i)}
              onMouseLeave={() => setHoveredBar(null)}
            >
              <div className="flex justify-between items-end mb-2">
                <span className={`text-sm font-medium transition-colors ${
                  hoveredBar === i ? "text-orange-600" : "text-gray-700"
                }`}>
                  {b.label}
                </span>
                <span className={`font-mono text-xs font-bold transition-colors ${
                  hoveredBar === i ? "text-orange-600" : "text-gray-900"
                }`}>
                  {b.pct}%
                </span>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-gray-100">
        {insights.map((ins, i) => (
          <div key={i} className="text-center md:text-left group">
            <div className="text-3xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-2">
              {ins.num}
            </div>
            <div className="text-sm text-gray-500 leading-relaxed">
              {ins.label}
            </div>
          </div>
        ))}
      </div>
      
      {/* Footer */}
      <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400 border-t border-gray-100">
        <span className="font-mono tracking-wider">
          Source: {source}
        </span>
        <a href="#" className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-medium transition-colors">
          Download Full Report
          <span className="text-sm">→</span>
        </a>
      </div>

    </section>
  );
}