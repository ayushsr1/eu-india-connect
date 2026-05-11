import { useState } from "react";
import { globalGateway } from "../../../../content/trade-and-economy/investment-flows/globalGateway";
import { investmentOverview } from "../../../../content/trade-and-economy/investment-flows/investmentOverview";
import { TrendingUp, Leaf, Cpu, Anchor, ArrowRight, Globe, Zap, Network, Rocket, Activity } from 'lucide-react';

const StatCard = ({ num, label, sub }) => (
  <div className="group relative bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/50 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative">
      <div className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors">
        {num}
      </div>
      <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
        {label}
      </div>
      <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {sub}
      </div>
    </div>
  </div>
);

const PillarCard = ({ icon: Icon, title, points }) => (
  <div className="group relative bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:border-primary/50">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3.5 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300">
        <Icon size={26} />
      </div>
      <h3 className="font-bold text-xl md:text-2xl text-slate-900 dark:text-white tracking-tight">
        {title}
      </h3>
    </div>
    <div className="space-y-4">
      {points.map((p, i) => (
        <div key={i} className="flex gap-3 items-start">
          <ArrowRight className="text-primary mt-1 shrink-0" size={18} />
          <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{p}</p>
        </div>
      ))}
    </div>
  </div>
);

export default function GlobalGateway() {
  const [activeTab, setActiveTab] = useState(0);
  const active = globalGateway.corridors[activeTab];
  const { headline, subhead, stats, sectors } = investmentOverview;

  const pillars = [
    {
      icon: TrendingUp,
      title: "Trade & Investment Engine",
      points: [
        "CETA offers duty-free access to 99% of India's exports to UK, covering nearly 100% trade value",
        "EU FDI stock €140Bn+ · 6,000+ EU companies · 3.7Mn direct jobs in India",
        "India–EFTA Desk: single-window for investors · Gateway to deeper engagement",
      ]
    },
    {
      icon: Leaf,
      title: "Green & Digital Transition",
      points: [
        "Global Gateway €300Bn by 2027 · 120 smart infra projects in NE India",
        "EU-India Wind Business Summit + Green Hydrogen Task Force",
        "Smart & Sustainable Urbanisation: city-to-city cooperation",
      ]
    },
    {
      icon: Cpu,
      title: "Tech & Strategic Autonomy",
      points: [
        "EU-India Semiconductor MoU · EU Chips Act 2030 · India semiconductor market to reach $100-110Bn",
        "EU-India Startup Partnership: Innovation hubs · DPI · TTC · EBTC ",
        "Defense: ESIWA+ & EUNAVFOR · Cybersec · Space Dialogue ",
      ]
    },
    {
      icon: Anchor,
      title: "Connectivity & Blue Economy",
      points: [
        "€1Bn European Ocean Pact · Maritime Amrit Kaal Vision 2047",
        "Blue Raman submarine cable · Sustainable fisheries governance",
        "India-Middle East-Europe Corridor IMEC · Green shipping ecosystem",
      ]
    },
  ];

  return (
    <section className="section-container py-24 bg-surface dark:bg-slate-950">
      
      {/* 1. Global Gateway Hero (Incorporating the Overview Stats) */}
      <div className="max-w-5xl mx-auto text-center mb-16 md:mb-20">
        <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-6 animate-fade-in shadow-sm mx-auto">
          <Globe size={16} />
          Global Gateway & EU-India Corridor
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.15]">
          {headline} <span className="text-primary">&</span> {globalGateway.headline}
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto font-medium">
          {subhead} {globalGateway.headlineSub}
        </p>
      </div>

      {/* 2. Unified Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-24 md:mb-32">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* 3. Global Gateway Interactive Corridors */}
      <div className="mb-24 md:mb-32">
         <div className="flex items-center gap-3 mb-10">
          <Rocket className="text-primary" size={32} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Global Gateway Initiatives
          </h2>
        </div>
        
        <div className="bg-white dark:bg-slate-900 border border-border rounded-2xl shadow-lg overflow-hidden">
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-border scrollbar-hide bg-slate-50/50 dark:bg-slate-800/20">
            {globalGateway.corridors.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`whitespace-nowrap px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === i 
                    ? "border-primary text-primary bg-white dark:bg-slate-900" 
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">{active.title}</h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium leading-relaxed">
                {active.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                {active.pills.map((p, i) => (
                  <span key={i} className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-primary/10 text-primary rounded-lg">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {active.metrics.map((m, i) => (
                <div key={i} className="bg-surface dark:bg-slate-950 p-6 rounded-2xl border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-300">
                  <div className="font-extrabold text-3xl md:text-4xl text-primary mb-2">{m.n}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-500 leading-snug">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Strategic Pillars */}
      <div className="mb-24 md:mb-32">
        <div className="flex items-center gap-3 mb-10">
          <Network className="text-primary" size={32} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Strategic Pillars
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {pillars.map((p, i) => (
            <PillarCard key={i} {...p} />
          ))}
        </div>
      </div>

      {/* 5. Priority Sectors */}
      <div className="pt-16 border-t border-border">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <Zap className="text-primary" size={32} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Priority Sectors
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors?.map((s, i) => (
            <div key={i} className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="font-bold text-lg text-slate-900 dark:text-white mb-2.5 group-hover:text-primary transition-colors">
                {s.name}
              </div>
              <div className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {s.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}