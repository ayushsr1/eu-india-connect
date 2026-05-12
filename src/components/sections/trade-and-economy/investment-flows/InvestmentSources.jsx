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
      className="group relative p-6 bg-white dark:bg-slate-900 border border-border rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/50 cursor-pointer flex flex-col h-full"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center justify-between mb-5">
        <span className="text-4xl filter grayscale group-hover:grayscale-0 transition-all duration-300 drop-shadow-sm">
          {s.flag}
        </span>
        <span className="text-slate-400 group-hover:text-primary transition-colors font-mono text-xl font-bold bg-slate-50 dark:bg-slate-800 w-8 h-8 rounded-full flex items-center justify-center">
          {expanded ? '−' : '+'}
        </span>
      </div>

      <h3 className="font-extrabold text-2xl md:text-3xl text-slate-900 dark:text-white tracking-tight mb-1">
        {s.country}
      </h3>
      <p className="font-bold text-[10px] tracking-widest uppercase text-slate-500 mb-4">
        {s.role}
      </p>
      
      <p className={`text-[15px] font-medium leading-relaxed text-slate-600 dark:text-slate-400 mb-6 transition-all ${expanded ? '' : 'line-clamp-2'}`}>
        {s.desc}
      </p>

      {/* Expanded Detail */}
      {expanded && (
        <div className="mb-6 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-sm border border-border animate-fade-in">
          <p className="font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">📍 Key Sectors</p>
          <p className="text-slate-600 dark:text-slate-400 font-medium mb-3">{s.sectors || 'Manufacturing, Financial Services, IT'}</p>
          <p className="font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">🏢 Major Investors</p>
          <p className="text-slate-600 dark:text-slate-400 font-medium">{s.companies || 'Multiple EU MNCs present'}</p>
        </div>
      )}

      {/* Bar + Tooltip */}
      <div className="relative h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-visible mt-auto">
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out cursor-help"
          style={{ 
            width: inView ? `${barValue}%` : '0%', 
            backgroundColor: BAR_COLORS[index % BAR_COLORS.length]
          }}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
        />
        
        {showTooltip && inView && (
          <div className="absolute bottom-4 left-0 px-3 py-1.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-[11px] font-bold tracking-wider rounded shadow-xl z-20 whitespace-nowrap animate-fade-in pointer-events-none">
            {metric === 'stock' ? `${s.bar}% of total EU FDI` : `€${(s.flow || s.bar * 0.15).toFixed(1)}B annual flow`}
          </div>
        )}
      </div>
    </div>
  );
};

export default function InvestmentSources() {
  const [metric, setMetric] = useState('stock');
  
  return (
    <section className="section bg-surface dark:bg-slate-950 border-t border-border">
      <div className="section-container">
        
        <header className="grid lg:grid-cols-2 gap-12 mb-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-6 shadow-sm">
              Capital Origin · EU Member States
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.15]">
              Where Europe's <span className="text-primary">Capital</span> Flows
            </h2>
          </div>
          <div className="lg:pt-6 space-y-6">
            <p className="text-lg md:text-xl font-medium leading-relaxed text-slate-600 dark:text-slate-400 border-l-4 border-primary pl-6">
              EU FDI in India is led by Netherlands, Cyprus, and Germany — reflecting 
              corporate headquarters and routing. <strong className="text-primary">67% of all EU FDI</strong> was recorded 
              in the last decade alone.
            </p>
            
            {/* Metric Toggle */}
            <div className="flex gap-3 pl-6">
              <button 
                onClick={() => setMetric('stock')}
                className={`text-sm font-bold px-5 py-2.5 rounded-xl transition-all ${
                  metric === 'stock' ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-slate-900 border border-border text-slate-600 dark:text-slate-400 hover:border-primary/50 hover:text-primary'
                }`}
              >
                FDI Stock (Total)
              </button>
              <button 
                onClick={() => setMetric('flow')}
                className={`text-sm font-bold px-5 py-2.5 rounded-xl transition-all ${
                  metric === 'flow' ? 'bg-primary text-white shadow-md' : 'bg-white dark:bg-slate-900 border border-border text-slate-600 dark:text-slate-400 hover:border-primary/50 hover:text-primary'
                }`}
              >
                Annual Flow (2024-25)
              </button>
            </div>
          </div>
        </header>

        {/* Decade Insight Bar */}
        <div className="mb-16">
          <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-3">
            <span>Pre-2015</span>
            <span>2015-2025: <span className="text-primary">67%</span> of total FDI</span>
          </div>
          <div className="relative h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full w-[67%] bg-primary rounded-full transition-all duration-1000" />
          </div>
        </div>

        {/* Country Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20">
          {investmentSources.map((s, i) => (
            <SourceCard key={i} s={s} index={i} metric={metric} />
          ))}
        </div>

        {/* Footer Stats */}
        <footer className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-border">
          {investmentSourcesFooter.map((f, i) => (
            <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left">
              <span className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
                {f.num}
              </span>
              <p className="text-xs font-bold tracking-widest uppercase text-slate-500">
                {f.label}
              </p>
            </div>
          ))}
        </footer>

      </div>
    </section>
  );
}