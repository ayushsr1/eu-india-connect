import React, { useState } from "react";
import { foundationalCommitments } from "../../../../content/framework-and-policy/policy-briefs/commitments";
import { 
  BriefcaseBusiness, 
  Leaf, 
  Network, 
  Cpu, 
  Shield, 
  Globe, 
  Users, 
  Landmark,
  CheckCircle2,
  Layers,
  ArrowRight,
  TrendingUp
} from "lucide-react";

const iconMap = {
  BriefcaseBusiness,
  Leaf,
  Network,
  Cpu,
  Shield,
  Globe,
  Users,
  Landmark
};

export default function FoundationalCommitments() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = foundationalCommitments[activePillarIdx];
  const ActiveIcon = iconMap[activePillar.icon] || Globe;

  return (
    <>
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 via-white to-orange-50/50 dark:from-blue-950/20 dark:via-slate-950 dark:to-orange-950/10" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5 dark:opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <span className="inline-block py-1 px-3.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-655 dark:text-orange-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            Roadmap 2026
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
            Foundational <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-600 dark:from-blue-400 dark:to-orange-400">Commitments</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-650 dark:text-slate-355 max-w-3xl mx-auto leading-relaxed font-medium">
            The comprehensive framework defining the action items and strategic commitments driving EU-India geopolitical and economic cooperation.
          </p>
        </div>
      </section>

      {/* Interactive Pillar Console */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <div className="text-center md:text-left mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white flex items-center justify-center md:justify-start gap-2.5">
              <Layers className="w-6 h-6 text-orange-500" />
              Strategic Agenda Pillars
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Select a cooperation pillar to explore detailed commitment action items.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LHS: Pillar Directory (Vertical list on desktop, Horizontal pills on mobile) */}
            <div className="lg:col-span-4 space-y-3">
              {/* Horizontal Scroll on Mobile, List on Desktop */}
              <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible gap-2.5 pb-4 lg:pb-0 scrollbar-none snap-x snap-mandatory">
                {foundationalCommitments.map((commitment, idx) => {
                  const Icon = iconMap[commitment.icon] || Globe;
                  const isActive = activePillarIdx === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => setActivePillarIdx(idx)}
                      className={`snap-center flex items-center gap-3.5 px-5 py-4 rounded-2xl border text-left transition-all duration-300 shrink-0 lg:shrink w-auto lg:w-full font-bold text-sm ${
                        isActive
                          ? "bg-white dark:bg-slate-950 border-slate-250 dark:border-slate-800 shadow-md border-l-4 border-l-orange-500 dark:border-l-orange-500 text-slate-900 dark:text-white"
                          : "bg-white/40 dark:bg-slate-900/20 border-slate-150 dark:border-slate-850/40 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-950 hover:border-slate-205 dark:hover:border-slate-800 hover:text-slate-800 dark:hover:text-slate-200"
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        isActive 
                          ? "bg-orange-50 dark:bg-orange-500/10 text-orange-505" 
                          : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      }`}>
                        <Icon size={18} />
                      </div>
                      <div className="flex-1 pr-4">
                        <div className="truncate whitespace-nowrap">{commitment.title}</div>
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                        isActive 
                          ? "bg-orange-100 dark:bg-orange-500/20 text-orange-655" 
                          : "bg-slate-105 dark:bg-slate-800 text-slate-500"
                      }`}>
                        {commitment.bullets.length} Items
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RHS: Active Pillar Details Pane */}
            <div className="lg:col-span-8">
              <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-805 p-8 md:p-12 relative overflow-hidden shadow-sm dark:shadow-none min-h-[520px] transition-all duration-300 flex flex-col justify-between">
                
                {/* Watermark Icon */}
                <div className="absolute -bottom-12 -right-12 opacity-[0.03] dark:opacity-[0.02] text-slate-900 dark:text-white pointer-events-none transform rotate-12 transition-transform duration-700">
                  <ActiveIcon size={240} strokeWidth={1} />
                </div>

                <div className="relative z-10">
                  
                  {/* Card Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-orange-500/10 border border-slate-200/50 dark:border-slate-800 text-orange-505 flex items-center justify-center shadow-sm">
                        <ActiveIcon size={26} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">
                          Active Strategic Pillar
                        </span>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                          {activePillar.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-450">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Key Objectives
                      </span>
                    </div>
                  </div>

                  {/* Bullet Actions */}
                  <ul className="space-y-4">
                    {activePillar.bullets.map((bullet, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-start gap-3.5 group/item transition-colors"
                      >
                        <div className="w-6 h-6 rounded-full bg-orange-55 dark:bg-orange-500/10 text-orange-505 flex items-center justify-center shrink-0 mt-0.5 transition-colors group-hover/item:bg-orange-500 group-hover/item:text-white">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm md:text-base text-slate-650 dark:text-slate-300 font-medium leading-relaxed">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Micro metrics dashboard footer inside the detail panel */}
                <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-800 pt-8 mt-12 bg-slate-50/50 dark:bg-slate-950/20 p-5 rounded-2xl">
                  <div>
                    <span className="text-[10px] font-mono font-black text-slate-400 dark:text-slate-500 uppercase block mb-1">
                      Integrations
                    </span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">
                      Bilateral Joint
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-black text-slate-400 dark:text-slate-500 uppercase block mb-1">
                      Timeline
                    </span>
                    <span className="text-sm font-black text-slate-800 dark:text-white">
                      Roadmap 2026
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-black text-slate-400 dark:text-slate-500 uppercase block mb-1">
                      Status
                    </span>
                    <span className="text-sm font-black text-orange-655 dark:text-orange-400">
                      Ongoing
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
