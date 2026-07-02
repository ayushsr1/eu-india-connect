import React from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";

export default function BottomLine() {
  const { bottomLine } = peopleToPeople;

  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-slate-900 to-orange-900/30" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-8 leading-tight">
          {bottomLine.headline}
        </h2>
        
        <p className="text-xl md:text-2xl text-slate-200 leading-relaxed font-light mb-12">
          {bottomLine.body}
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className="w-16 h-px bg-gradient-to-r from-transparent to-blue-500" />
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-slate-300">
            Research · Study · Work · Create · Heal
          </span>
          <span className="w-16 h-px bg-gradient-to-l from-transparent to-orange-500" />
        </div>
      </div>
    </section>
  );
}
