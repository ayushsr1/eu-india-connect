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
  Sparkles,
  Layers,
  FileCheck2
} from "lucide-react";

const pillars = [
  {
    id: "prosperity",
    title: "Prosperity & Sustainability",
    tagline: "Unlocking clean energy and double-sided green investments.",
    icon: <Leaf className="w-6 h-6 text-emerald-400" />,
    color: "from-emerald-500/10 to-teal-500/5 hover:border-emerald-500/30",
    glowColor: "rgba(16, 185, 129, 0.15)",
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
    icon: <Cpu className="w-6 h-6 text-blue-400" />,
    color: "from-blue-500/10 to-indigo-500/5 hover:border-blue-500/30",
    glowColor: "rgba(59, 130, 246, 0.15)",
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
    icon: <ShieldAlert className="w-6 h-6 text-red-400" />,
    color: "from-red-500/10 to-orange-500/5 hover:border-red-500/30",
    glowColor: "rgba(239, 68, 68, 0.15)",
    targets: [
      { label: "Naval Exercises Frequency", value: "Bi-annual Fleet drills" },
      { label: "Shared Cyber Threats Feed", value: "Real-time Telemetry" },
      { label: "Maritime Fusion Link", status: "100% Operational" }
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
    icon: <Globe2 className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/10 to-pink-500/5 hover:border-purple-500/30",
    glowColor: "rgba(168, 85, 247, 0.15)",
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
    icon: <Users2 className="w-6 h-6 text-amber-400" />,
    color: "from-amber-500/10 to-orange-500/5 hover:border-amber-500/30",
    glowColor: "rgba(245, 158, 11, 0.15)",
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

export default function GeopoliticalStrategicGrid() {
  const [activeId, setActiveId] = useState("prosperity");

  const activePillar = pillars.find((p) => p.id === activeId);

  return (
    <section id="geopolitical-grid" className="section py-24 bg-slate-900 border-b border-slate-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="section-container max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block font-mono">
            Towards 2030 Roadmap
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Indo-European Geopolitical Grid
          </h2>
          <p className="text-lg text-slate-400 font-semibold leading-relaxed">
            Click on any of the five key policy pillars below to track concrete progress benchmarks, active naval operations, and connectivity corridor initiatives.
          </p>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Pillar Selectors Panel */}
          <div className="lg:col-span-5 bg-slate-950/60 border border-slate-800 rounded-[2rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-transparent pointer-events-none z-0" />
            
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[9px] font-black font-mono uppercase tracking-widest bg-slate-900 text-slate-400 border border-slate-800 px-2.5 py-1 rounded inline-block">
                    Strategic Roadmap
                  </span>
                  <span className="text-[9px] font-bold font-mono uppercase text-orange-500 tracking-wider">
                    Select a Pillar
                  </span>
                </div>
                
                <div className="space-y-3">
                  {pillars.map((pillar) => {
                    const isActive = pillar.id === activeId;
                    return (
                      <button
                        key={pillar.id}
                        onClick={() => setActiveId(pillar.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 relative overflow-hidden ${
                          isActive 
                            ? "bg-slate-950 border-slate-700 shadow-xl" 
                            : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
                        }`}
                        style={{
                          boxShadow: isActive ? `0 10px 25px -10px ${pillar.glowColor}` : 'none'
                        }}
                      >
                        <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                          {pillar.icon}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h4 className="text-sm font-extrabold text-white leading-tight mb-0.5">
                            {pillar.title}
                          </h4>
                          <p className="text-[11px] text-slate-400 font-medium truncate">
                            {pillar.tagline}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Micro Stats Card as Footer */}
              <div className="border-t border-slate-900 pt-6 mt-8">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block mb-1">
                      Verification Audit Status
                    </span>
                    <p className="text-xs text-slate-300 font-semibold leading-relaxed">
                      Roadmap benchmarks audited under the Joint Commission Steering Council.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Details Panel */}
          <div className="lg:col-span-7 bg-slate-950/60 border border-slate-800 rounded-[2rem] p-8 md:p-10 shadow-2xl relative flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-transparent pointer-events-none z-0" />
            
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="flex justify-between items-start border-b border-slate-900 pb-6 mb-6">
                  <div>
                    <span className="text-[9px] font-black font-mono uppercase tracking-widest bg-slate-900 text-slate-400 border border-slate-800 px-2.5 py-1 rounded mb-3 inline-block">
                      Pillar Detail View
                    </span>
                    <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                      {activePillar.title}
                    </h3>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                    {activePillar.icon}
                  </div>
                </div>

                {/* Quantitative Objectives */}
                <div className="mb-8">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase mb-4 block flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-orange-500" />
                    Quantitative Bilateral Objectives
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activePillar.targets.map((tgt, idx) => (
                      <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase block mb-1">
                          {tgt.label}
                        </span>
                        <span className="text-sm font-extrabold text-white">
                          {tgt.value || tgt.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Operations & Projects Underway */}
                <div className="mb-8">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase mb-4 block flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-orange-500" />
                    Underway Programs & Strategic Taskforces
                  </span>

                  <ul className="space-y-3">
                    {activePillar.underway.map((prog, idx) => (
                      <li 
                        key={idx} 
                        className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
                      >
                        <span className="text-xs text-slate-200 font-semibold leading-snug">
                          {prog.name}
                        </span>
                        <span className="text-[9px] font-bold uppercase font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded shrink-0">
                          {prog.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* IMEC / Connectivity Corridor Tracker */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase">
                      {activePillar.connectivityTracker.title}
                    </h4>
                    <span className="text-xs font-mono font-black text-indigo-400">
                      {activePillar.connectivityTracker.pct}% Track Progress
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold mb-4">
                    {activePillar.connectivityTracker.desc}
                  </p>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-700" 
                      style={{ width: `${activePillar.connectivityTracker.pct}%` }}
                    />
                  </div>
                </div>

              </div>

              {/* Footer info link */}
              <div className="flex justify-end pt-6 mt-8 border-t border-slate-900">
                <a 
                  href="https://www.eeas.europa.eu/eeas/eu-india-relations_en" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 transition-colors text-xs font-black uppercase tracking-wider"
                >
                  <span>Read Full Strategic 2030 PDF</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
