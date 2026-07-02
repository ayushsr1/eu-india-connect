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
              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-blue-600 dark:text-blue-400 font-bold tracking-widest uppercase text-xs">
              Governance & Frameworks
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
            {policyLayers.title}
          </h2>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300">
            {policyLayers.subtitle}
          </p>
        </div>

        {/* Clean 4-Column Tier Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {policyLayers.layers.map((layer, i) => {
            const meta = TIER_METADATA[layer.level] || { icon: Compass, desc: "" };
            const Icon = meta.icon;

            return (
              <div 
                key={i} 
                className="flex flex-col h-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Top border colored tag */}
                <div 
                  className="w-full h-1.5 transition-all duration-300"
                  style={{ backgroundColor: layer.color }}
                />

                <div className="p-6 flex-grow flex flex-col justify-between">
                  {/* Top Header section */}
                  <div className="space-y-4 flex-grow">
                    {/* Centered / Aligned Icon Container with glowing background */}
                    <div className="flex justify-center mt-2">
                      <div 
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner transition-transform group-hover:scale-110 duration-300"
                        style={{ 
                          borderColor: layer.color + '44', 
                          backgroundColor: layer.color + '15',
                          boxShadow: `0 0 20px ${layer.color}15`
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: layer.color }} />
                      </div>
                    </div>

                    <div className="text-center space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 block">
                        Tier {i + 1}
                      </span>
                      <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                        {layer.level}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-650 dark:text-slate-355 leading-relaxed text-center max-w-xs mx-auto pb-4 border-b border-slate-100 dark:border-slate-900">
                      {meta.desc}
                    </p>

                    {/* Items List */}
                    <div className="pt-4 space-y-3">
                      {layer.items.map((item, idx) => (
                        <div key={idx} className="flex gap-2 text-xs text-slate-800 dark:text-slate-200 items-start leading-relaxed">
                          <ArrowRight className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 transition-transform group-hover:translate-x-0.5" style={{ color: layer.color }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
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
