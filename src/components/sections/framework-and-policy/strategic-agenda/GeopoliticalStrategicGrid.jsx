import React, { useState } from "react";
import { 
  ShieldAlert, 
  Leaf, 
  Cpu, 
  Globe2, 
  Users2, 
  ArrowUpRight, 
  BarChart3, 
  Compass, 
  FileCheck2,
  Layers,
  Sparkles
} from "lucide-react";

const pillars = [
  {
    id: "prosperity",
    title: "Prosperity & Sustainability",
    tagline: "Unlocking clean energy and double-sided green investments.",
    icon: Leaf,
    iconColor: "text-emerald-400 dark:text-emerald-300",
    glowColor: "from-emerald-500/10 to-teal-500/5",
    accentColor: "emerald",
    glowSpotColor: "bg-emerald-500",
    badgeGlow: "rgba(16, 185, 129, 0.15)",
    progressBarGradient: "from-emerald-500 to-teal-500",
    borderHoverClass: "hover:border-emerald-500/30",
    targets: [
      { label: "Bilateral Trade Target", value: "€200B by 2030" },
      { label: "Co-financed Green Energy", value: "100 GW Capacity" },
      { label: "SME Integration Funding", value: "€500M Fund" }
    ],
    underway: [
      { name: "Offshore Wind Joint Cooperation Taskforce", status: "Active" },
      { name: "Resource Efficiency & Circular Economy Dialogues", status: "Active" },
      { name: "Indo-European ESG Standard Alignment Working Group", status: "Initiated" }
    ],
    connectivityTracker: {
      title: "Green Corridor Integration",
      desc: "Grid modernization synchronization for offshore wind integration in Gujarat.",
      pct: 85
    }
  },
  {
    id: "technology",
    title: "Technology & Innovation",
    tagline: "Collaborating on safe AI, quantum computing, and secure chip supply.",
    icon: Cpu,
    iconColor: "text-blue-400 dark:text-blue-300",
    glowColor: "from-blue-500/10 to-indigo-500/5",
    accentColor: "blue",
    glowSpotColor: "bg-blue-500",
    badgeGlow: "rgba(59, 130, 246, 0.15)",
    progressBarGradient: "from-blue-500 to-indigo-500",
    borderHoverClass: "hover:border-blue-500/30",
    targets: [
      { label: "Joint R&D AI Projects", value: "45 Programs" },
      { label: "Semiconductor Fab Deals", value: "3 Bilateral MOUs" },
      { label: "Secure Tech Exchanges", value: "1,200 Scholars" }
    ],
    underway: [
      { name: "TTC Working Group 1 (Safe AI Governance)", status: "Active" },
      { name: "Indo-European Quantum Supercomputing Network", status: "Under Review" },
      { name: "Bilateral Semiconductor Supply Chain Mapping", status: "Active" }
    ],
    connectivityTracker: {
      title: "5G/6G Standard Alignment",
      desc: "Creating unified security baseline standards for wireless nodes and satellite networks.",
      pct: 60
    }
  },
  {
    id: "security",
    title: "Security & Defense",
    tagline: "Ensuring stable, open sea lanes and shared cyber space.",
    icon: ShieldAlert,
    iconColor: "text-red-400 dark:text-red-300",
    glowColor: "from-red-500/10 to-orange-500/5",
    accentColor: "red",
    glowSpotColor: "bg-red-500",
    badgeGlow: "rgba(239, 68, 68, 0.15)",
    progressBarGradient: "from-red-500 to-orange-500",
    borderHoverClass: "hover:border-red-500/30",
    targets: [
      { label: "Naval Exercises Frequency", value: "Bi-annual Fleet drills" },
      { label: "Shared Cyber Threats Feed", value: "Real-time Telemetry" },
      { label: "Maritime Fusion Link", value: "100% Operational" }
    ],
    underway: [
      { name: "EUNAVFOR joint counter-piracy patrols", status: "Active" },
      { name: "Bilateral Cyber Security Simulation exercises", status: "Completed" },
      { name: "Indo-Pacific Security Information Sharing Treaty", status: "Ratified" }
    ],
    connectivityTracker: {
      title: "Indian Ocean Domain Security",
      desc: "Connecting the EU Information Fusion Centre (IFC) with Indian counterparts.",
      pct: 95
    }
  },
  {
    id: "connectivity",
    title: "Connectivity & Infrastructure",
    tagline: "Forging sustainable global links through transport and data rails.",
    icon: Globe2,
    iconColor: "text-purple-400 dark:text-purple-300",
    glowColor: "from-purple-500/10 to-pink-500/5",
    accentColor: "purple",
    glowSpotColor: "bg-purple-500",
    badgeGlow: "rgba(168, 85, 247, 0.15)",
    progressBarGradient: "from-purple-500 to-pink-500",
    borderHoverClass: "hover:border-purple-500/30",
    targets: [
      { label: "IMEC Pipeline Feasibility", value: "Concluding Q4 2026" },
      { label: "EIB Port Infrastructure Loans", value: "€1.8B Committed" },
      { label: "Bilateral Fiber Rails", value: "3 Trans-oceanic cables" }
    ],
    underway: [
      { name: "IMEC clean hydrogen transport design study", status: "Active" },
      { name: "Indo-Pacific sustainable infrastructure investment roadmap", status: "Active" },
      { name: "Digital high-capacity fiber landing points optimization", status: "Under Review" }
    ],
    connectivityTracker: {
      title: "IMEC Corridor Execution Tracker",
      desc: "Linking Mumbai/Mundra ports to European distribution hubs via Middle-East rails.",
      pct: 45
    }
  },
  {
    id: "people",
    title: "People-to-People & Mobility",
    tagline: "Empowering students, academic fellows, and high-skilled labor.",
    icon: Users2,
    iconColor: "text-amber-400 dark:text-amber-300",
    glowColor: "from-amber-500/10 to-orange-500/5",
    accentColor: "amber",
    glowSpotColor: "bg-amber-500",
    badgeGlow: "rgba(245, 158, 11, 0.15)",
    progressBarGradient: "from-amber-500 to-orange-500",
    borderHoverClass: "hover:border-amber-500/30",
    targets: [
      { label: "Erasmus Joint Scholarships", value: "10,000 Recipients" },
      { label: "EU Blue Card Relocations", value: "50,000 Professionals" },
      { label: "Researcher Mobility Grants", value: "€250M Budgeted" }
    ],
    underway: [
      { name: "Bilateral Migration & Mobility Agenda Alignment", status: "Active" },
      { name: "Marie S. Curie Joint Fellowship Research Grants", status: "Active" },
      { name: "Indo-European Professional Credential Portability Treaty", status: "Negotiations" }
    ],
    connectivityTracker: {
      title: "Visa Streamlining Protocol",
      desc: "Digitalizing academic verification and EU Blue Card application queues.",
      pct: 70
    }
  }
];

const filterGroups = [
  { id: "all", label: "All Policy Pillars" },
  { id: "sustainability-tech", label: "Green & Tech Focus", ids: ["prosperity", "technology", "connectivity"] },
  { id: "security-mobility", label: "Security & Talent Exchange", ids: ["security", "people"] }
];

export default function GeopoliticalStrategicGrid() {
  const [activeGroup, setActiveGroup] = useState("all");

  const getStatusBadgeStyles = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20";
      case "completed":
      case "ratified":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20";
      case "under review":
      case "initiated":
      case "negotiations":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20";
      default:
        return "bg-slate-100 text-slate-700 border-slate-205 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700";
    }
  };

  return (
    <section id="geopolitical-grid" className="section py-24 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-100/30 via-transparent to-transparent dark:from-blue-950/20 dark:via-transparent dark:to-transparent pointer-events-none" />
      
      <div className="section-container max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-4xl mx-auto">
          <span className="text-orange-600 dark:text-orange-500 font-bold tracking-widest uppercase text-xs mb-3 block font-mono">
            Towards 2030 Roadmap
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Indo-European Geopolitical Grid
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-semibold leading-relaxed max-w-3xl mx-auto">
            Explore the five key policy pillars of the strategic roadmap. Check co-financed energy statistics, security treaties, and connectivity benchmarks.
          </p>
        </div>

        {/* Dynamic Interactive Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-1.5 rounded-2xl gap-1 shadow-sm">
            {filterGroups.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  onClick={() => setActiveGroup(group.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-black uppercase tracking-wider transition-all duration-300 ${
                    isActive 
                      ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-200/55 dark:border-slate-700/50" 
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/55"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {pillars.map((pillar) => {
            const groupConfig = filterGroups.find((g) => g.id === activeGroup);
            const isHighlighted = activeGroup === "all" || groupConfig?.ids.includes(pillar.id);
            const Icon = pillar.icon;
            const isLargeCard = pillar.id === "prosperity" || pillar.id === "technology";

            // Define grid layouts for bento asymmetry
            let gridSpan = "md:col-span-12 lg:col-span-6";
            if (pillar.id === "security") gridSpan = "md:col-span-6 lg:col-span-4";
            if (pillar.id === "connectivity") gridSpan = "md:col-span-6 lg:col-span-4";
            if (pillar.id === "people") gridSpan = "md:col-span-12 lg:col-span-4";

            return (
              <div
                key={pillar.id}
                className={`group ${gridSpan} bg-white dark:bg-slate-950/50 border rounded-[2rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${
                  isHighlighted 
                    ? "border-slate-200 dark:border-slate-800 opacity-100 scale-100 blur-0 shadow-sm hover:shadow-md" 
                    : "border-slate-200/40 dark:border-slate-900/40 opacity-25 scale-[0.98] blur-[1px] pointer-events-none shadow-none"
                } ${pillar.borderHoverClass}`}
                style={{
                  boxShadow: isHighlighted ? `0 10px 40px -15px ${pillar.badgeGlow}` : 'none'
                }}
              >
                {/* Glow Spot */}
                <div className={`absolute -right-24 -top-24 w-52 h-52 rounded-full blur-[100px] pointer-events-none opacity-10 transition-opacity duration-500 group-hover:opacity-25 ${pillar.glowSpotColor}`} />
                
                <div className="relative z-10 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start gap-4 mb-6">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                          Strategic Pillar
                        </span>
                        <h3 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-orange-605 dark:group-hover:text-orange-400 transition-colors">
                          {pillar.title}
                        </h3>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-7 h-7 ${pillar.iconColor}`} />
                      </div>
                    </div>

                    <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 font-semibold leading-relaxed mb-6">
                      {pillar.tagline}
                    </p>

                    <div className="border-t border-slate-100 dark:border-slate-900/60 my-6" />

                    {isLargeCard ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                        {/* Column 1: Quantitative Objectives */}
                        <div>
                          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3.5 block flex items-center gap-1.5">
                            <BarChart3 className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                            Quantitative Objectives
                          </span>
                          <div className="grid grid-cols-1 gap-3">
                            {pillar.targets.map((tgt, idx) => (
                              <div key={idx} className="bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-850 p-3 rounded-xl flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
                                <span className="text-[10px] md:text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                  {tgt.label}
                                </span>
                                <span className="text-sm md:text-base font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">
                                  {tgt.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Column 2: Underway Programs */}
                        <div>
                          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3.5 block flex items-center gap-1.5">
                            <FileCheck2 className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                            Underway Programs
                          </span>
                          <ul className="space-y-2">
                            {pillar.underway.map((prog, idx) => (
                              <li 
                                key={idx} 
                                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-205 dark:border-slate-850 hover:border-slate-300 dark:hover:border-slate-800 transition-colors"
                              >
                                <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-bold leading-normal">
                                  {prog.name}
                                </span>
                                <span className={`text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider border px-2 py-0.5 rounded shrink-0 ${getStatusBadgeStyles(prog.status)}`}>
                                  {prog.status}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Quantitative Objectives */}
                        <div className="mb-6">
                          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3.5 block flex items-center gap-1.5">
                            <BarChart3 className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                            Quantitative Objectives
                          </span>
                          <div className="grid grid-cols-3 gap-3">
                            {pillar.targets.map((tgt, idx) => (
                              <div key={idx} className="bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-850 p-3 rounded-xl flex flex-col justify-between hover:border-slate-350 dark:hover:border-slate-800 transition-colors">
                                <span className="text-[10px] md:text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">
                                  {tgt.label}
                                </span>
                                <span className="text-sm md:text-base font-extrabold text-slate-900 dark:text-white mt-1 leading-snug">
                                  {tgt.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Operations & Projects Underway */}
                        <div className="mb-6">
                          <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-3.5 block flex items-center gap-1.5">
                            <FileCheck2 className="w-4 h-4 text-orange-600 dark:text-orange-500" />
                            Underway Programs
                          </span>
                          <ul className="space-y-2">
                            {pillar.underway.map((prog, idx) => (
                              <li 
                                key={idx} 
                                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/40 border border-slate-205 dark:border-slate-850 hover:border-slate-300 dark:hover:border-slate-800 transition-colors"
                              >
                                <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-bold leading-normal">
                                  {prog.name}
                                </span>
                                <span className={`text-[10px] md:text-xs font-mono font-bold uppercase tracking-wider border px-2 py-0.5 rounded shrink-0 ${getStatusBadgeStyles(prog.status)}`}>
                                  {prog.status}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Connectivity & Infrastructure Tracker */}
                  <div className="bg-slate-50/50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 md:p-5 mt-4 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-xs md:text-sm font-mono font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                        {pillar.connectivityTracker.title}
                      </h4>
                      <span className="text-sm font-mono font-black text-indigo-600 dark:text-indigo-400">
                        {pillar.connectivityTracker.pct}% Progress
                      </span>
                    </div>
                    <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mb-3">
                      {pillar.connectivityTracker.desc}
                    </p>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-200 dark:border-slate-850">
                      <div 
                        className={`h-full bg-gradient-to-r ${pillar.progressBarGradient} transition-all duration-700`} 
                        style={{ width: `${pillar.connectivityTracker.pct}%` }}
                      />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Audit Status & Action Row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 bg-white dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                Verification Audit Status
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-355 font-semibold leading-relaxed">
                Geopolitical Roadmap benchmarks and co-financed programs are actively monitored by the EU-India Steering Council.
              </p>
            </div>
          </div>

          <a 
            href="https://www.eeas.europa.eu/eeas/eu-india-relations_en" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-850 dark:text-white hover:bg-slate-250 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors text-xs font-extrabold uppercase tracking-wider shrink-0"
          >
            <span>Read 2030 Joint Roadmap PDF</span>
            <ArrowUpRight className="w-4 h-4 text-orange-600 dark:text-orange-400" />
          </a>
        </div>

      </div>
    </section>
  );
}
