"use client";
import { useState } from "react";
import { globalGateway } from "../../../../content/trade-and-economy/investment-flows/globalGateway";

// --- Sub-components ---

const MetricCard = ({ n, l }) => (
  <div className="py-4 border-b border-gray-100 last:border-0 group">
    <div className="font-bold text-3xl text-blue-700 group-hover:text-orange-600 transition-colors mb-0.5">
      {n}
    </div>
    <div className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
      {l}
    </div>
  </div>
);

const TabButton = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`font-mono text-[10px] tracking-widest uppercase px-6 py-4 transition-all relative ${
      isActive 
        ? "text-orange-600 font-semibold" 
        : "text-gray-400 hover:text-orange-500"
    }`}
  >
    {label}
    {isActive && (
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" />
    )}
  </button>
);

export default function GlobalGateway() {
  const [activeTab, setActiveTab] = useState(0);
  const active = globalGateway.corridors[activeTab];

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      
      {/* 1. Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          EU Investment Initiative
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          Global Gateway
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Connecting Europe and India through sustainable infrastructure, digital connectivity, 
          and clean energy partnerships.
        </p>
      </div>

      {/* Headline Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
        <div className="bg-gray-50 rounded-xl p-8 text-center hover:bg-orange-50 transition-all duration-300">
          <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2">
            {globalGateway.headline}
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-gray-500">
            {globalGateway.headlineSub}
          </div>
        </div>
        <div className="bg-gray-50 rounded-xl p-8 text-center hover:bg-orange-50 transition-all duration-300">
          <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2">
            €300B+
          </div>
          <div className="text-xs font-mono uppercase tracking-wider text-gray-500">
            Global Gateway Budget (2021-2027)
          </div>
        </div>
      </div>

      {/* 2. Tabs - Orange underline */}
      <nav className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide mb-12">
        {globalGateway.corridors.map((c, i) => (
          <TabButton 
            key={i} 
            label={c.tab} 
            isActive={activeTab === i} 
            onClick={() => setActiveTab(i)} 
          />
        ))}
      </nav>

      {/* 3. Content Body */}
      <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-12">
        
        {/* Left: Info */}
        <div>
          <h3 className={`text-2xl font-bold mb-5 transition-colors ${
            activeTab === 0 ? "text-orange-600" : "text-blue-700"
          }`}>
            {active.title}
          </h3>
          <p className="text-sm leading-relaxed text-gray-500 mb-8">
            {active.desc}
          </p>
          <div className="flex flex-wrap gap-2">
            {active.pills.map((p, i) => (
              <span key={i} className="font-mono text-[10px] px-3 py-1.5 bg-gray-50 border border-gray-100 text-gray-600 rounded-full">
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Metrics */}
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="mb-6">
            {active.metrics.map((m, i) => (
              <MetricCard key={i} n={m.n} l={m.l} />
            ))}
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-orange-600 hover:text-orange-700 group transition-all">
            Explore Corridor Detail
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* 4. Footer */}
      <footer className="mt-16 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-mono text-[9px] tracking-widest text-gray-400 uppercase">
          Source: EU–India Summit Report 2026 | Global Gateway Strategy
        </span>
        <a href="#" className="text-xs font-medium uppercase tracking-wider text-orange-600 hover:text-orange-700 transition-colors">
          View Full Roadmap →
        </a>
      </footer>

    </section>
  );
}