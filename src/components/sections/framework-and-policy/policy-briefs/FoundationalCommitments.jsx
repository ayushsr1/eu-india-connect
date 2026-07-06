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

const pillarMetadata = {
  "Trade & Investment": {
    tagline: "Promoting balanced, ambitious, and mutually beneficial trade relations alongside a robust investment climate.",
    metrics: [
      { value: "€125B+", label: "Bilateral Trade" },
      { value: "€2.5B", label: "EIB Investment" },
      { value: "1st", label: "Partner Status" }
    ]
  },
  "Environment, Energy & Climate": {
    tagline: "Accelerating the clean energy transition, resource efficiency, and carbon market cooperation under global climate pacts.",
    metrics: [
      { value: "Paris", label: "Agreement Goal" },
      { value: "Offshore", label: "Wind & Hydrogen" },
      { value: "Circular", label: "Economy Focus" }
    ]
  },
  "Modernisation & Connectivity": {
    tagline: "Enhancing digital and physical connectivity while supporting sustainable urbanisation and resilient supply chains.",
    metrics: [
      { value: "18", label: "Smart Cities" },
      { value: "Data", label: "Protection" },
      { value: "Resilient", label: "Supply Chains" }
    ]
  },
  "Innovation & Technology": {
    tagline: "Pioneering collaborative frameworks in artificial intelligence, quantum computing, semiconductors, and skills development.",
    metrics: [
      { value: "5+", label: "Tech Hubs" },
      { value: "AI", label: "Governance" },
      { value: "Joint", label: "R&D Projects" }
    ]
  },
  "Security & Defence": {
    tagline: "Safeguarding democratic values by expanding joint security cooperation across maritime, cyber, and counter-terrorism fronts.",
    metrics: [
      { value: "2025", label: "Dialogue Launch" },
      { value: "ESIWA+", label: "Maritime Security" },
      { value: "Joint", label: "Defense Training" }
    ]
  },
  "Foreign Policy & Multilateralism": {
    tagline: "Aligning diplomatic efforts within international organizations to promote stability, human rights, and rules-based trade.",
    metrics: [
      { value: "Rules", label: "Based Order" },
      { value: "SDG", label: "2030 Support" },
      { value: "UN/G20", label: "Coordination" }
    ]
  },
  "People, Migration & Mobility": {
    tagline: "Deepening professional and academic connections through mobility partnerships and high-level educational dialogues.",
    metrics: [
      { value: "4+", label: "Bilateral Pacts" },
      { value: "Erasmus+", label: "Education" },
      { value: "CAMM", label: "Mobility Path" }
    ]
  },
  "Institutional Architecture": {
    tagline: "Strengthening the structural foundation and review mechanisms that govern the EU-India Strategic Partnership.",
    metrics: [
      { value: "Annual", label: "EU-India Summits" },
      { value: "SPR", label: "Review Committee" },
      { value: "FEBI", label: "Business Voice" }
    ]
  }
};

function formatBulletText(bullet) {
  // If there is an em-dash (—), split there
  if (bullet.includes(" — ")) {
    const parts = bullet.split(" — ");
    return (
      <>
        <strong>{parts[0]}</strong> — {parts[1]}
      </>
    );
  }
  // If there is a " - " (en-dash or hyphen with spaces), split there
  if (bullet.includes(" - ")) {
    const parts = bullet.split(" - ");
    return (
      <>
        <strong>{parts[0]}</strong> - {parts[1]}
      </>
    );
  }
  
  // Otherwise, let's bold the first 3 words
  const words = bullet.split(" ");
  if (words.length > 3) {
    const lead = words.slice(0, 3).join(" ");
    const rest = words.slice(3).join(" ");
    return (
      <>
        <strong>{lead}</strong> {rest}
      </>
    );
  }
  
  return <strong>{bullet}</strong>;
}

export default function FoundationalCommitments() {
  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const activePillar = foundationalCommitments[activePillarIdx];
  const ActiveIcon = iconMap[activePillar.icon] || Globe;
  const metadata = pillarMetadata[activePillar.title] || {
    tagline: "Bilateral commitment driving Indo-European cooperation.",
    metrics: [
      { value: "Ongoing", label: "Status" },
      { value: "Roadmap", label: "Timeline" },
      { value: "Joint", label: "Structure" }
    ]
  };

  return (
    <>
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 via-white to-orange-50/50 dark:from-blue-950/20 dark:via-slate-950 dark:to-orange-950/10" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5 dark:opacity-10 pointer-events-none" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <span className="inline-block py-1 px-3.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            Roadmap 2026
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
            Foundational <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-600 dark:from-blue-400 dark:to-orange-400">Commitments</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium">
            The comprehensive framework defining the action items and strategic commitments driving EU-India geopolitical and economic cooperation.
          </p>
        </div>
      </section>

      {/* Interactive Pillar Console */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 max-w-7xl">
          
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2.5">
              <Layers className="w-6 h-6 text-orange-500" />
              Strategic Agenda Dashboard
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
              Select a cooperation pillar to explore detailed commitment action items, structured metrics, and roadmaps.
            </p>
          </div>

          {/* Grid of 8 Pillar Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-10">
            {foundationalCommitments.map((commitment, idx) => {
              const Icon = iconMap[commitment.icon] || Globe;
              const isActive = activePillarIdx === idx;
              
              // Get custom clean label for buttons
              const cleanLabel = 
                commitment.title === "Environment, Energy & Climate" ? "Climate & Energy" :
                commitment.title === "Modernisation & Connectivity" ? "Connectivity" :
                commitment.title === "Innovation & Technology" ? "Tech & Innovation" :
                commitment.title === "Foreign Policy & Multilateralism" ? "Foreign Policy" :
                commitment.title === "People, Migration & Mobility" ? "Mobility & People" :
                commitment.title === "Institutional Architecture" ? "Governance" :
                commitment.title;

              return (
                <button
                  key={idx}
                  onClick={() => setActivePillarIdx(idx)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all duration-300 font-bold text-xs gap-2.5 min-h-[110px] ${
                    isActive
                      ? "bg-white dark:bg-slate-950 border-orange-500 dark:border-orange-500 shadow-md ring-1 ring-orange-500/20 text-slate-900 dark:text-white"
                      : "bg-white/60 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-950 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-800 dark:hover:text-slate-200"
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isActive 
                      ? "bg-orange-500 text-white" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                  }`}>
                    <Icon size={18} />
                  </div>
                  <span className="line-clamp-2 leading-snug min-h-[2rem] flex items-center justify-center px-1">
                    {cleanLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Details Pane */}
          <div className="w-full">
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8 md:p-12 relative overflow-hidden shadow-sm dark:shadow-none min-h-[520px] transition-all duration-300 flex flex-col justify-between">
              
              {/* Watermark Icon */}
              <div className="absolute -bottom-12 -right-12 opacity-[0.03] dark:opacity-[0.02] text-slate-900 dark:text-white pointer-events-none transform rotate-12 transition-transform duration-700">
                <ActiveIcon size={240} strokeWidth={1} />
              </div>

              <div className="relative z-10">
                
                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-orange-500/10 border border-slate-200/50 dark:border-slate-800 text-orange-500 flex items-center justify-center shadow-sm">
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
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                      <TrendingUp className="w-3.5 h-3.5" />
                      Key Objectives
                    </span>
                  </div>
                </div>

                {/* Executive Briefing Tagline */}
                <div className="mb-8 bg-slate-50/50 dark:bg-slate-950/20 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/40">
                  <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
                    Executive Briefing
                  </span>
                  <p className="text-base md:text-lg text-slate-700 dark:text-slate-200 font-medium italic border-l-4 border-orange-500 pl-4 py-0.5 leading-relaxed">
                    "{metadata.tagline}"
                  </p>
                </div>

                {/* Visual Key Metrics Panel */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {metadata.metrics.map((metric, idx) => (
                    <div 
                      key={idx} 
                      className="bg-slate-50/80 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800/60 rounded-2xl p-5 text-center transition-all hover:shadow-xs"
                    >
                      <span className="text-[10px] font-mono font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">
                        {metric.label}
                      </span>
                      <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Action Roadmap Panel (Sub-cards) */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-5">
                    Roadmap & Commitments
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activePillar.bullets.map((bullet, idx) => (
                      <div 
                        key={idx} 
                        className="bg-slate-50/30 dark:bg-slate-950/10 border border-slate-100 dark:border-slate-800/40 rounded-2xl p-5 hover:bg-white dark:hover:bg-slate-950 hover:border-slate-200 dark:hover:border-slate-800 hover:shadow-sm transition-all duration-300 flex items-start gap-4"
                      >
                        <div className="w-7 h-7 rounded-lg bg-orange-50 dark:bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                          {formatBulletText(bullet)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Console Status Info Footer */}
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
                  <span className="text-sm font-black text-orange-600 dark:text-orange-400 animate-pulse">
                    Ongoing
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>
    </>
  );
}
