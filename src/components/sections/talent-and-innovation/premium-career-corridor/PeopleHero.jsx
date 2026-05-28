import React from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";

export default function PeopleHero() {
  const { kicker, title, subtitle, byline, headline } = peopleToPeople;

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-orange-900/20" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl text-center">
        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block animate-fade-in-up">
          {kicker}
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight max-w-5xl mx-auto break-words animate-fade-in-up delay-100 whitespace-pre-line">
          {title}
        </h1>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-4 animate-fade-in-up delay-200">
          {subtitle}
        </p>
        <p className="text-sm text-slate-500 max-w-2xl mx-auto mb-16 animate-fade-in-up delay-300">
          {byline}
        </p>

        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 md:p-12 max-w-4xl mx-auto text-left animate-fade-in-up delay-400 hover:bg-white/10 transition-colors shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:border-r border-white/10 md:pr-8">
              <div className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-2">
                {headline.stat}
              </div>
              <div className="text-sm font-bold uppercase tracking-wider text-white mb-1">
                {headline.label}
              </div>
              <div className="text-xs text-slate-400 font-mono">
                {headline.context}
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-slate-300 leading-relaxed text-lg">
                {headline.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
