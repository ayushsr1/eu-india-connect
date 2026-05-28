import React from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";
import { Building2, ArrowRight } from "lucide-react";

export default function PolicyArchitecture() {
  const { policyLayers } = peopleToPeople;

  return (
    <section className="section bg-white dark:bg-slate-950 border-b border-border relative overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-50 dark:bg-blue-900/10 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="section-container relative z-10">
        
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-sm">
              Governance
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            {policyLayers.title}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            {policyLayers.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {policyLayers.layers.map((layer, i) => (
            <div key={i} className="aura-card p-8 group relative flex flex-col animate-fade-in-up" style={{ animationDelay: `${i * 150}ms` }}>
              
              <div className="absolute top-0 right-8 w-px h-8 bg-gradient-to-b from-transparent to-slate-200 dark:to-white/10" />
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 relative inline-block">
                {layer.level}
                <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 rounded-full transition-all duration-300 group-hover:w-full" style={{ backgroundColor: layer.color }} />
              </h3>

              <ul className="space-y-4 flex-grow">
                {layer.items.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <ArrowRight className="w-4 h-4 mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-1" style={{ color: layer.color }} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
