"use client";
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { investmentSources, investmentSourcesFooter } from "../../../../content/trade-and-economy/investment-flows/investmentSources";

const BAR_COLORS = ["#e77c00", "#1a1a2e", "#003189", "#009b77", "#c0392b", "#006aa7"];

const SourceCard = ({ s, index, metric }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [showTooltip, setShowTooltip] = useState(false);
  const [expanded, setExpanded] = useState(false);
  
  const barValue = metric === 'stock' ? s.bar : s.flow || s.bar * 0.15;
  
  return (
    <div 
      ref={ref}
      className="group relative py-8 px-2 transition-all duration-300 border-b border-gray-50 hover:border-gray-200 cursor-pointer"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all">
          {s.flag}
        </span>
        <span className="text-gray-300 group-hover:text-gray-900 transition-colors">
          {expanded ? '−' : '+'}
        </span>
      </div>

      <h3 className="font-['Cormorant'] text-2xl font-semibold text-gray-900 leading-none">
        {s.country}
      </h3>
      <p className="font-['Overpass_Mono'] text-[10px] tracking-widest uppercase text-gray-400 mt-1 mb-4">
        {s.role}
      </p>
      
      <p className={`text-[13px] font-light leading-relaxed text-gray-500 mb-6 transition-all ${expanded ? '' : 'line-clamp-2'}`}>
        {s.desc}
      </p>

      {/* Expanded Detail */}
      {expanded && (
        <div className="mb-6 p-3 bg-gray-50 rounded-lg text-xs">
          <p className="font-semibold text-gray-700 mb-1">📍 Key Sectors</p>
          <p className="text-gray-600">{s.sectors || 'Manufacturing, Financial Services, IT'}</p>
          <p className="font-semibold text-gray-700 mt-2 mb-1">🏢 Major Investors</p>
          <p className="text-gray-600">{s.companies || 'Multiple EU MNCs present'}</p>
        </div>
      )}

      {/* Bar + Tooltip */}
      <div className="relative h-[2px] w-full bg-gray-100 overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full transition-all duration-1000 ease-out cursor-help"
          style={{ 
            width: inView ? `${barValue}%` : '0%', 
            backgroundColor: BAR_COLORS[index % BAR_COLORS.length]
          }}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        />
      </div>
      
      {showTooltip && inView && (
        <div className="absolute -bottom-6 left-0 text-[10px] text-gray-400 font-mono">
          {metric === 'stock' ? `${s.bar}% of total EU FDI` : `€${(s.flow || s.bar * 0.15).toFixed(1)}B annual flow`}
        </div>
      )}
    </div>
  );
};

export default function InvestmentSources() {
  const [metric, setMetric] = useState('stock');
  
  return (
    <section className="max-w-6xl mx-auto px-4 py-16 font-['Overpass'] bg-white dark:bg-transparent">
      
      <header className="grid md:grid-cols-2 gap-12 mb-12 items-start">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gray-300" />
            <span className="font-['Overpass_Mono'] text-[10px] tracking-[0.2em] uppercase text-gray-400">
              Capital Origin · EU Member States
            </span>
          </div>
          <h2 className="font-['Cormorant'] text-5xl md:text-6xl font-light leading-[0.9] text-gray-900">
            Where <br />
            <span className="italic opacity-50">Europe&apos;s Capital</span> <br />
            Flows
          </h2>
        </div>
        <div className="md:pt-12 space-y-4">
          <p className="text-lg font-light leading-relaxed text-gray-500 border-l border-gray-100 pl-8">
            EU FDI in India is led by Netherlands, Cyprus, and Germany — reflecting 
            corporate headquarters and routing. <strong className="text-orange-600">67% of all EU FDI</strong> was recorded 
            in the last decade alone.
          </p>
          
          {/* Metric Toggle */}
          <div className="flex gap-2 pl-8">
            <button 
              onClick={() => setMetric('stock')}
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                metric === 'stock' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              FDI Stock (Total)
            </button>
            <button 
              onClick={() => setMetric('flow')}
              className={`text-xs px-3 py-1.5 rounded-full transition ${
                metric === 'flow' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Annual Flow (2024-25)
            </button>
          </div>
        </div>
      </header>

      {/* Decade Insight Bar */}
      <div className="mb-12">
        <div className="flex justify-between text-xs text-gray-400 mb-2">
          <span>Pre-2015</span>
          <span>2015-2025: <span className="font-bold text-orange-600">67%</span> of total FDI</span>
        </div>
        <div className="relative h-1 bg-gray-100 rounded-full">
          <div className="absolute left-0 top-0 h-full w-[67%] bg-gradient-to-r from-orange-500 to-blue-600 rounded-full" />
        </div>
      </div>

      {/* Country Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-4 mb-16">
        {investmentSources.map((s, i) => (
          <SourceCard key={i} s={s} index={i} metric={metric} />
        ))}
      </div>

      {/* Footer Stats */}
      <footer className="grid grid-cols-1 md:grid-cols-2 border-t border-gray-100 pt-10 gap-8">
        {investmentSourcesFooter.map((f, i) => (
          <div key={i} className="flex flex-col">
            <span className="font-['Cormorant'] text-4xl font-medium text-gray-900 mb-2">
              {f.num}
            </span>
            <p className="text-xs tracking-widest uppercase text-gray-400 font-['Overpass_Mono']">
              {f.label}
            </p>
          </div>
        ))}
      </footer>

    </section>
  );
}