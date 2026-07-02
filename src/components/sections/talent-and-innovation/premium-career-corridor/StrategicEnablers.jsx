import React, { useState } from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";
import { 
  Globe, 
  BookOpen, 
  Building2, 
  Map,
  CheckCircle2,
  Compass,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

const ENABLER_NODES = [
  {
    id: "culture",
    title: "Cultural & Creative",
    icon: Globe,
    short: "Language, films, arts & creative exchanges.",
    alignVal: 85,
    tag: "Track 3 Diplomacy"
  },
  {
    id: "think-tanks",
    title: "Think Tanks & Academics",
    icon: BookOpen,
    short: "Evidence-based roundtables & academic twinning.",
    alignVal: 92,
    tag: "Track 1.5 Dialogue"
  },
  {
    id: "business",
    title: "Business & FEBI",
    icon: Building2,
    short: "Corporate lobbies, SME chapters, EbTC & TTC.",
    alignVal: 96,
    tag: "B2B Channels"
  },
  {
    id: "institutional",
    title: "Subnational Outreach",
    icon: Map,
    short: "Outreach to India's 28 states & municipalities.",
    alignVal: 88,
    tag: "G2G Sub-Centres"
  }
];

export default function StrategicEnablers() {
  const { dimensions } = peopleToPeople;
  const [activeNodeId, setActiveNodeId] = useState("culture");

  const activeNodeInfo = ENABLER_NODES.find(n => n.id === activeNodeId);
  const activeDim = dimensions.find(d => d.id === activeNodeId) || dimensions[0];
  const ActiveIcon = activeNodeInfo.icon;

  return (
    <section className="py-24 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-blue-500 font-bold tracking-widest uppercase text-xs mb-2 block">
            Macro-Diplomacy & Trade Chambers
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            Strategic Synergy Networks
          </h2>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300">
            The institutional structures, policy think-tanks, business chambers, and sub-national agreements driving bilateral implementation on the ground.
          </p>
        </div>

        {/* Interactive Split Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Panel: 2x2 Network Node Matrix */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                <Compass className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                Select Policy Quadrant
              </div>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Policy & Engagement Nodes
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                Click a quadrant to inspect active Track 1.5 dialogue series, trade councils, or subnational provincial initiatives.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ENABLER_NODES.map((node) => {
                const isSelected = activeNodeId === node.id;
                const dimData = dimensions.find(d => d.id === node.id);
                const Icon = node.icon;

                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    className={`text-left p-6 rounded-[2rem] border transition-all duration-300 relative group flex flex-col justify-between ${
                      isSelected
                        ? "bg-slate-50 dark:bg-slate-900/60 shadow-md scale-102 border-slate-300 dark:border-slate-800"
                        : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-900/20"
                    }`}
                  >
                    {/* Tiny pulsing dot if active */}
                    {isSelected && (
                      <span className="absolute top-4 right-4 flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: dimData.accent }} />
                        <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: dimData.accent }} />
                      </span>
                    )}

                    <div className="mb-6">
                      <div className="p-3 rounded-2xl inline-block border bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 transition-colors" style={{ color: isSelected ? dimData.accent : "#94a3b8" }} />
                      </div>
                    </div>

                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block mb-1">
                        {node.tag}
                      </span>
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                        {node.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {node.short}
                      </p>
                    </div>

                    {/* Bottom strip indicating selection */}
                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between w-full">
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Alignment</span>
                      <span className="text-xs font-black text-slate-800 dark:text-slate-200">
                        {node.alignVal}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Intelligence Console (Deep Dive) */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/40 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/80 shadow-inner p-8 md:p-10 flex flex-col justify-between">
            <div>
              {/* Header inside intelligence console */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800/80 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-1">
                    Selected Node Active Framework
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <ActiveIcon className="w-5 h-5" style={{ color: activeDim.accent }} />
                    {activeDim.band}
                  </h3>
                </div>
                <div>
                  <span className="text-xs font-black px-4 py-1.5 rounded-full border bg-white dark:bg-slate-950 flex items-center gap-1.5 shadow-sm text-slate-900 dark:text-slate-100" style={{ borderColor: activeDim.accent }}>
                    <ShieldCheck className="w-4 h-4" style={{ color: activeDim.accent }} />
                    {activeNodeInfo.tag}
                  </span>
                </div>
              </div>

              {/* Headline & Paragraph */}
              <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-2 leading-tight">
                {activeDim.headline}
              </h4>
              <p className="text-sm font-semibold text-slate-850 dark:text-orange-400 mb-4 uppercase tracking-wide">
                {activeDim.subhead}
              </p>
              <p className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed mb-8">
                {activeDim.body}
              </p>

              {/* Bilateral Mechanisms List */}
              <div className="bg-white dark:bg-slate-950 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h5 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-700 dark:text-slate-300 mb-4 block">
                  Bilateral Forums & Frameworks
                </h5>
                <ul className="space-y-3.5 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                  {activeDim.mechanisms.map((mech, i) => (
                    <li key={i} className="flex gap-3 text-xs items-start leading-relaxed text-slate-800 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: activeDim.accent }} />
                      <span>{mech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Panel Footer: Stats and Quotes */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {activeDim.stats.map((st, i) => (
                  <div key={i} className="text-center md:text-left">
                    <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white block mb-0.5">
                      {st.val}
                    </span>
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 block mb-0.5">
                      {st.label}
                    </span>
                    <span className="text-[9px] font-semibold text-slate-700 dark:text-slate-400 block leading-tight">
                      {st.sub}
                    </span>
                  </div>
                ))}
              </div>

              {activeDim.quotes && activeDim.quotes[0] && (
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-800/60 text-xs italic text-slate-800 dark:text-slate-200 flex gap-3">
                  <span className="text-2xl text-slate-400 dark:text-slate-650 leading-none">“</span>
                  <div>
                    <p className="mb-1 leading-relaxed">
                      {activeDim.quotes[0].text}
                    </p>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-500 dark:text-slate-400 not-italic">
                      — {activeDim.quotes[0].source}
                    </span>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
