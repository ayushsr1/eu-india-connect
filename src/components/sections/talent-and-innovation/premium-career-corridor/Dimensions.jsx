import React from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";
import { CheckCircle2 } from "lucide-react";

export default function Dimensions() {
  const { dimensions } = peopleToPeople;

  return (
    <section className="section bg-slate-50 dark:bg-slate-900 border-b border-border">
      <div className="section-container max-w-7xl mx-auto">
        
        <div className="mb-20 text-center">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block animate-fade-in-up">
            Corridors of Cooperation
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight animate-fade-in-up delay-100">
            Dimensions of Mobility
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto animate-fade-in-up delay-200">
            Exploring the structural pipelines connecting talent, culture, and ideas between the European Union and India.
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {dimensions.map((dim, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div key={dim.id} className="aura-card relative overflow-hidden group animate-fade-in-up" style={{ animationDelay: `${(idx % 3) * 100}ms` }}>
                
                {/* Background Accent Gradient */}
                <div 
                  className="absolute top-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.08] transition-opacity duration-700 group-hover:opacity-20 pointer-events-none"
                  style={{ 
                    backgroundColor: dim.accent, 
                    transform: isEven ? 'translate(30%, -30%)' : 'translate(-30%, -30%)', 
                    right: isEven ? '0' : 'auto', 
                    left: isEven ? 'auto' : '0' 
                  }}
                />

                <div className="p-8 md:p-12 lg:p-16 relative z-10">
                  <div className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
                    
                    {/* Main Content Column */}
                    <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="flex items-center gap-3 mb-6">
                        <span className="w-8 h-1 rounded-full" style={{ backgroundColor: dim.accent }} />
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {dim.band}
                        </span>
                      </div>

                      <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text transition-all duration-500" style={{ backgroundImage: `linear-gradient(to right, ${dim.accent}, #f97316)` }}>
                        {dim.headline}
                      </h3>
                      
                      <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-8 uppercase tracking-wide leading-relaxed">
                        {dim.subhead}
                      </p>
                      
                      <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8">
                        {dim.body}
                      </p>

                      {dim.quotes && dim.quotes[0] && (
                        <blockquote className="border-l-4 pl-6 py-2 my-8 rounded-r-2xl bg-slate-100/50 dark:bg-slate-800/30" style={{ borderColor: dim.accent }}>
                          <p className="text-slate-700 dark:text-slate-300 italic mb-3 font-medium">
                            "{dim.quotes[0].text}"
                          </p>
                          <footer className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            — {dim.quotes[0].source}
                          </footer>
                        </blockquote>
                      )}
                    </div>

                    {/* Stats & Mechanisms Column */}
                    <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      
                      {/* Stats Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        {dim.stats.map((stat, i) => (
                          <div key={i} className="bg-white dark:bg-slate-900/80 border border-slate-100 dark:border-white/10 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                            <div className="text-3xl font-extrabold mb-2" style={{ color: dim.accent }}>
                              {stat.val}
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                              {stat.label}
                            </div>
                            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                              {stat.sub}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Mechanisms Box */}
                      <div className="bg-slate-50/80 dark:bg-slate-950/50 rounded-[2rem] p-8 border border-slate-100 dark:border-white/5">
                        <h4 className="text-sm font-bold uppercase text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5" style={{ color: dim.accent }} /> 
                          Key Mechanisms & Initiatives
                        </h4>
                        
                        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                          {dim.mechanisms.map((m, i) => (
                            <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400 items-start">
                              <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: dim.accent }} />
                              <span className="leading-relaxed">{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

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
