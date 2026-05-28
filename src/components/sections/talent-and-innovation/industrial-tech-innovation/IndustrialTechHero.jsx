import React from "react";
import { riMeta, riHeadlineStats, proposition } from "../../../../content/talent-and-innovation/industrial-tech-innovation/industrialTechInnovation";

export default function IndustrialTechHero() {
  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-slate-900 to-orange-900/20" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Header Text */}
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block animate-fade-in-up">
            {riMeta.kicker}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight animate-fade-in-up delay-100">
            {riMeta.title}
          </h1>
          <p className="text-xl md:text-3xl font-light text-slate-300 animate-fade-in-up delay-200">
            {riMeta.subtitle}
          </p>
        </div>

        {/* The Proposition Split */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto mb-20">
          
          {/* EU Contribution */}
          <div className="bg-blue-900/10 border border-blue-500/20 rounded-3xl p-8 md:p-10 backdrop-blur-md animate-fade-in-up delay-300 hover:border-blue-500/40 transition-colors">
            <h3 className="text-xl font-bold text-blue-400 mb-6 uppercase tracking-wider">
              {proposition.eu.title}
            </h3>
            <ul className="space-y-4">
              {proposition.eu.points.map((pt, i) => (
                <li key={i} className="flex gap-3 text-slate-300 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                  <span className="leading-relaxed text-lg">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Indian Contribution */}
          <div className="bg-orange-900/10 border border-orange-500/20 rounded-3xl p-8 md:p-10 backdrop-blur-md animate-fade-in-up delay-400 hover:border-orange-500/40 transition-colors">
            <h3 className="text-xl font-bold text-orange-400 mb-6 uppercase tracking-wider">
              {proposition.india.title}
            </h3>
            <ul className="space-y-4">
              {proposition.india.points.map((pt, i) => (
                <li key={i} className="flex gap-3 text-slate-300 items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2.5 flex-shrink-0" />
                  <span className="leading-relaxed text-lg">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Headline Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {riHeadlineStats.map((s, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center animate-fade-in-up hover:bg-white/10 transition-colors shadow-lg" style={{ animationDelay: `${500 + (i * 100)}ms` }}>
              <div className="text-[10px] tracking-wider uppercase text-slate-400 block mb-2 font-bold">
                {s.label}
              </div>
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-1">
                {s.value}
              </div>
              <div className="text-xs text-slate-500">
                {s.sub}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
