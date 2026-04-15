"use client";
import { tariffsData } from "../../../../content/trade-and-economy/market-access/tariffsAndTradeRules";
import { CheckCircle2, Car, Wine, Cpu, Shirt, ArrowUpRight, TrendingDown } from "lucide-react";

export default function TariffsAndTradeRules() {
  const { headline, savings, drops, coverage, rules, source } = tariffsData;
  
  const productIcons = {
    Cars: Car,
    Wine: Wine,
    Electronics: Cpu,
    Textiles: Shirt,
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      
      {/* Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Tariffs & Trade Rules
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {headline.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {headline.subtitle}
        </p>
      </div>

      {/* Big Savings Number - Orange Theme */}
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-10 mb-12 border border-orange-100">
        <div className="text-center">
          <div className="text-5xl md:text-6xl font-bold text-orange-600 mb-3">
            {savings.value}
          </div>
          <div className="text-gray-600">
            {savings.label}
          </div>
          <div className="inline-flex items-center gap-1 mt-3 text-sm text-orange-500">
            <TrendingDown className="w-4 h-4" />
            <span className="text-xs">Annual duty savings for businesses</span>
          </div>
        </div>
      </div>

      {/* Tariff Drops - Before → After */}
      <div className="mb-16">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Key Sector Reductions
          </span>
          <h3 className="text-xl font-semibold text-gray-800 mt-2">
            Tariff Reductions · Before → After
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {drops.map((d, i) => {
            const Icon = productIcons[d.product];
            return (
              <div key={i} className="bg-gray-50 rounded-xl p-6 hover:bg-orange-50 transition-all duration-300 border border-transparent hover:border-orange-200 group">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    {Icon && <Icon className="w-5 h-5 text-orange-500" />}
                    <span className="font-semibold text-gray-800">
                      {d.product}
                    </span>
                  </div>
                  <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${
                    d.impact === "Massive"
                      ? "bg-green-100 text-green-700"
                      : d.impact === "Full"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-orange-100 text-orange-700"
                  }`}>
                    {d.impact} Impact
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex-1 text-center">
                    <div className="text-2xl font-bold text-red-400 line-through">
                      {d.before}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1">Before FTA</div>
                  </div>
                  
                  <div className="text-gray-300 text-xl">→</div>
                  
                  <div className="flex-1 text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      {d.after}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-1">After FTA</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Coverage Bar - Orange Gradient */}
      <div className="mb-12 bg-gray-50 rounded-xl p-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-gray-700">
            {coverage.label}
          </span>
          <span className="font-mono text-xl font-bold text-orange-600">
            {coverage.pct}%
          </span>
        </div>
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
            style={{ width: `${coverage.pct}%`, transition: "width 1.2s ease-out" }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-3">
          of EU exports to India will benefit from reduced tariffs
        </p>
      </div>

      {/* Trade Rules - Blue Checkmarks */}
      <div className="pt-6 border-t border-gray-100">
        <div className="flex items-center gap-2 mb-6">
          <CheckCircle2 className="w-5 h-5 text-orange-500" />
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
            Key Trade Rules & Agreements
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {rules.map((r, i) => (
            <div key={i} className="flex items-center gap-2 group">
              <CheckCircle2 className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-600">{r}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-100">
          <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
            Source: {source}
          </span>
          <a href="#" className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
            View Full Tariff Schedule
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

    </section>
  );
}