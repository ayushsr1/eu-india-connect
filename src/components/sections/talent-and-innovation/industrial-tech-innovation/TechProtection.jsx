import React from "react";
import { techProtection } from "../../../../content/talent-and-innovation/industrial-tech-innovation/industrialTechInnovation";
import { ShieldCheck } from "lucide-react";

export default function TechProtection() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-slate-900 to-orange-900/30" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-4xl text-center">
        
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            <ShieldCheck className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-8 leading-tight">
          {techProtection.headline}
        </h2>
        
        <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light mb-12">
          {techProtection.body}
        </p>

        <div className="flex items-center justify-center gap-4">
          <span className="w-16 h-px bg-gradient-to-r from-transparent to-blue-500" />
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-slate-400">
            Stability · Democracy · Autonomy
          </span>
          <span className="w-16 h-px bg-gradient-to-l from-transparent to-orange-500" />
        </div>
      </div>
    </section>
  );
}
