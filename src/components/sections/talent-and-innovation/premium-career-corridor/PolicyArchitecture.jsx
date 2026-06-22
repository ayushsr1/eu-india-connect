import React from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";
import { 
  Building2, 
  ArrowRight, 
  Compass, 
  Briefcase, 
  Sliders, 
  Users
} from "lucide-react";

const TIER_METADATA = {
  "Summit Level": {
    icon: Compass,
    desc: "Highest political guidance and strategic blueprints setting the overall bilateral baseline."
  },
  "Ministerial Level": {
    icon: Briefcase,
    desc: "Cabinet-level dialogues translating strategic goals into actionable policy frameworks."
  },
  "Operational Level": {
    icon: Sliders,
    desc: "Practical institutions, visa gateways, and recruitment platforms facilitating mobility."
  },
  "People Level": {
    icon: Users,
    desc: "Direct scientific exchanges, university grants, and cross-border creative collaborations."
  }
};

export default function PolicyArchitecture() {
  const { policyLayers } = peopleToPeople;

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/40 border-b border-border relative overflow-hidden">
      
      {/* Background visual blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100 dark:bg-blue-900/10 rounded-full blur-3xl opacity-35 -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100 dark:bg-emerald-900/10 rounded-full blur-3xl opacity-25 translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-450" />
            </div>
            <span className="text-blue-600 dark:text-blue-450 font-bold tracking-widest uppercase text-xs">
              Governance & Frameworks
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
            {policyLayers.title}
          </h2>
          <p className="text-base md:text-lg text-slate-655 dark:text-slate-400">
            {policyLayers.subtitle}
          </p>
        </div>

        {/* Clean Side-by-Side Tier List */}
        <div className="space-y-12">
          {policyLayers.layers.map((layer, i) => {
            const meta = TIER_METADATA[layer.level] || { icon: Compass, desc: "" };
            const Icon = meta.icon;

            return (
              <div 
                key={i} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start p-8 md:p-10 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-[2.5rem] shadow-sm hover:shadow-md transition-all duration-300 relative group"
              >
                {/* Decorative corner tag with corresponding color */}
                <div 
                  className="absolute top-0 left-12 w-16 h-1 rounded-b-full transition-all duration-300"
                  style={{ backgroundColor: layer.color }}
                />

                {/* Left/Main Column: Tier Info (4 cols) */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-4">
                    {/* Beautiful Icon Container aligned next to the title */}
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm flex-shrink-0"
                      style={{ 
                        borderColor: layer.color + '44', 
                        backgroundColor: layer.color + '11' 
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: layer.color }} />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
                        Tier {i + 1}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                        {layer.level}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
                    {meta.desc}
                  </p>
                </div>

                {/* Right/Second Column: Items Sub-grid (8 cols) */}
                <div className="lg:col-span-8 lg:border-l lg:border-slate-100 lg:dark:border-slate-900 lg:pl-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {layer.items.map((item, idx) => (
                      <div key={idx} className="flex gap-2.5 text-xs text-slate-600 dark:text-slate-350 items-start">
                        <ArrowRight className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: layer.color }} />
                        <span className="leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
