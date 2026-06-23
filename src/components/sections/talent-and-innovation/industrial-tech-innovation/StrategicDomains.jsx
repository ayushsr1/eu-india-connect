import React, { useState } from "react";
import { strategicDomains } from "../../../../content/talent-and-innovation/industrial-tech-innovation/industrialTechInnovation";
import { 
  CheckCircle2, 
  ChevronDown, 
  Lightbulb, 
  Cpu, 
  Binary, 
  Compass, 
  GraduationCap, 
  Atom, 
  Network, 
  ArrowRight,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Award
} from "lucide-react";

const domainIcons = {
  "innovation-hubs": Lightbulb,
  "semiconductors-ai": Cpu,
  "hpc-quantum": Binary,
  "space": Compass,
  "horizon-europe": GraduationCap,
  "nuclear-fusion": Atom,
  "digital-infrastructure": Network
};

export default function StrategicDomains() {
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [activeAccordionId, setActiveAccordionId] = useState("hpc-quantum");

  // Split domains: top 3 as featured cards, other 4 as accordion
  const featuredIds = ["semiconductors-ai", "horizon-europe", "innovation-hubs"];
  const featuredDomains = strategicDomains.filter(d => featuredIds.includes(d.id));
  const accordionDomains = strategicDomains.filter(d => !featuredIds.includes(d.id));

  return (
    <section className="section bg-slate-50/50 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800/80 py-28 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl dark:bg-orange-500/10" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl dark:bg-blue-500/10" />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="section-container max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest text-orange-600 bg-orange-500/10 dark:text-orange-400 dark:bg-orange-500/20 border border-orange-500/20 mb-4 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-spin" style={{ animationDuration: '3s' }} />
            Strategic Corridors
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight leading-none">
            Domains of Cooperation
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            A comprehensive strategic framework bridging world-class research infrastructure with vast digital economies.
          </p>
        </div>

        {/* 1. Featured Flagship Pillars (Cards Grid) */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.5)] animate-pulse" />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Flagship Innovation Pillars
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredDomains.map((dim, idx) => {
              const IconComponent = domainIcons[dim.id] || Lightbulb;
              const isCardExpanded = expandedCardId === dim.id;

              return (
                <div 
                  key={dim.id} 
                  className={`group relative p-8 flex flex-col justify-between rounded-3xl bg-white/70 dark:bg-slate-900/60 backdrop-blur-md border transition-all duration-500 shadow-md ${
                    isCardExpanded 
                      ? 'border-orange-500/40 dark:border-orange-500/30 shadow-xl' 
                      : 'border-slate-200/80 dark:border-slate-800/80 hover:border-orange-500/30 dark:hover:border-orange-500/20 hover:shadow-lg hover:-translate-y-1'
                  }`}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  {/* Accent color blur effect on hover */}
                  <div 
                    className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-[0.04] group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none"
                    style={{ backgroundColor: dim.accent }}
                  />

                  <div>
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div 
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500 group-hover:scale-110 shadow-sm"
                        style={{ 
                          borderColor: `${dim.accent}30`, 
                          backgroundColor: `${dim.accent}12`,
                          color: dim.accent,
                          boxShadow: `0 0 20px ${dim.accent}10`
                        }}
                      >
                        <IconComponent className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          Strategic Pillar
                        </span>
                        <h4 className="text-xs font-black uppercase tracking-widest mt-0.5" style={{ color: dim.accent }}>
                          {dim.band}
                        </h4>
                      </div>
                    </div>

                    {/* Headline */}
                    <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2 leading-tight tracking-tight">
                      {dim.headline}
                    </h3>
                    <p className="text-xs font-black text-orange-600 dark:text-orange-400 mb-5 uppercase tracking-wider">
                      {dim.subhead}
                    </p>
                    
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-medium">
                      {dim.body}
                    </p>

                    {/* Expandable Initiatives list inside card */}
                    <div 
                      className={`transition-all duration-500 ease-in-out overflow-hidden ${
                        isCardExpanded ? 'max-h-[400px] opacity-100 mb-6' : 'max-h-0 opacity-0 pointer-events-none'
                      }`}
                    >
                      <div 
                        className="rounded-2xl p-5 border backdrop-blur-sm transition-all"
                        style={{ 
                          borderColor: `${dim.accent}20`, 
                          backgroundColor: `${dim.accent}05` 
                        }}
                      >
                        <h5 className="text-[10px] font-black uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: dim.accent }}>
                          <Sparkles className="w-3.5 h-3.5" /> Key Actions & Initiatives
                        </h5>
                        <ul className="space-y-3">
                          {dim.mechanisms.slice(0, 4).map((m, i) => (
                            <li key={i} className="flex gap-3 text-xs text-slate-600 dark:text-slate-400 items-start">
                              <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: dim.accent }} />
                              <span className="leading-relaxed font-semibold">{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Stats and Toggle Button */}
                  <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="grid grid-cols-3 gap-2 mb-6">
                      {dim.stats.map((s, i) => (
                        <div key={i} className="text-center px-1">
                          <div className="text-xl font-black tracking-tight" style={{ color: dim.accent }}>
                            {s.val}
                          </div>
                          <div className="text-[9px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-0.5 line-clamp-1">
                            {s.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setExpandedCardId(isCardExpanded ? null : dim.id)}
                      className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border transition-all text-xs font-black uppercase tracking-wider bg-slate-50/50 hover:bg-slate-100/80 dark:bg-slate-950/40 dark:hover:bg-slate-900/60 border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                      style={{
                        boxShadow: isCardExpanded ? `0 0 15px ${dim.accent}15` : 'none'
                      }}
                    >
                      <span>{isCardExpanded ? "Hide Actions" : "View Key Actions"}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${isCardExpanded ? 'rotate-90 text-orange-500' : 'group-hover:translate-x-1'}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Collaborative Sectors Directory (Accordion) */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.5)] animate-pulse" />
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Cooperative Sectors Directory
            </h3>
          </div>

          <div className="space-y-4 max-w-5xl mx-auto">
            {accordionDomains.map((dim) => {
              const isExpanded = activeAccordionId === dim.id;
              const AccordionIcon = domainIcons[dim.id] || Lightbulb;

              return (
                <div 
                  key={dim.id} 
                  className={`border rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-300 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md ${
                    isExpanded 
                      ? 'border-slate-300 dark:border-slate-700 shadow-lg' 
                      : 'border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                  }`}
                >
                  {/* Accordion Header */}
                  <button
                    onClick={() => setActiveAccordionId(isExpanded ? null : dim.id)}
                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between p-6 md:p-8 text-left gap-4 hover:bg-slate-100/30 dark:hover:bg-slate-950/20 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-13 h-13 rounded-2xl flex items-center justify-center border shrink-0 transition-transform duration-350 shadow-sm"
                        style={{ 
                          borderColor: `${dim.accent}30`, 
                          backgroundColor: `${dim.accent}12`,
                          color: dim.accent 
                        }}
                      >
                        <AccordionIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Cooperation Sector
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: dim.accent }} />
                          <span className="text-[10px] font-black uppercase tracking-wider" style={{ color: dim.accent }}>
                            {dim.band}
                          </span>
                        </div>
                        <h4 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
                          {dim.headline}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 self-end sm:self-center">
                      <span className="hidden md:inline-block text-xs font-bold text-slate-500 dark:text-slate-400 line-clamp-1 max-w-xs">
                        {dim.subhead}
                      </span>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-300 ${
                        isExpanded 
                          ? 'rotate-180 text-white border-transparent' 
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-400 dark:text-slate-500'
                      }`}
                      style={{
                        backgroundColor: isExpanded ? dim.accent : '',
                        boxShadow: isExpanded ? `0 4px 15px ${dim.accent}30` : 'none'
                      }}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>
                  </button>

                  {/* Accordion Body Panel */}
                  <div 
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isExpanded ? 'max-h-[900px] opacity-100 border-t border-slate-100 dark:border-slate-800/80' : 'max-h-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="p-6 md:p-8 lg:p-10 bg-slate-50/30 dark:bg-slate-950/10 relative">
                      
                      {/* Glow Overlay */}
                      <div 
                        className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-[0.03] pointer-events-none"
                        style={{ backgroundColor: dim.accent }}
                      />

                      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
                        {/* Left column: Body & Stats */}
                        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                          <div>
                            <span className="inline-flex items-center gap-1 text-[10px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-3">
                              <TrendingUp className="w-3.5 h-3.5" /> Strategic Focus
                            </span>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm md:text-base font-medium">
                              {dim.body}
                            </p>
                          </div>

                          {/* Stats Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {dim.stats.map((stat, i) => (
                              <div 
                                key={i} 
                                className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all hover:scale-[1.02]"
                              >
                                <div className="text-2xl font-black mb-1" style={{ color: dim.accent }}>
                                  {stat.val}
                                </div>
                                <div className="text-[10px] font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-0.5 line-clamp-1">
                                  {stat.label}
                                </div>
                                <div className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 line-clamp-1">
                                  {stat.sub}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right column: Mechanisms List */}
                        <div className="lg:col-span-6">
                          <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-slate-200/85 dark:border-slate-800/80 shadow-sm h-full">
                            <h5 className="text-xs font-black uppercase text-slate-900 dark:text-white mb-6 flex items-center gap-2.5">
                              <Award className="w-4 h-4 text-orange-500" /> 
                              Key Mechanisms & Initiatives
                            </h5>
                            <ul className="space-y-4">
                              {dim.mechanisms.map((m, i) => (
                                <li key={i} className="flex gap-3 text-xs md:text-sm text-slate-600 dark:text-slate-400 items-start">
                                  <ChevronRight className="w-4.5 h-4.5 mt-0.5 shrink-0" style={{ color: dim.accent }} />
                                  <span className="leading-relaxed font-semibold">{m}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}


