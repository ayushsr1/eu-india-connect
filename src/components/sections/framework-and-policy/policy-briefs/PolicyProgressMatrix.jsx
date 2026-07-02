import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Cpu, 
  Leaf, 
  Scale, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ArrowUpRight,
  Search,
  Filter,
  Check,
  X,
  SlidersHorizontal,
  ChevronRight,
  Info
} from "lucide-react";

const policies = [
  {
    id: 1,
    title: "EU-India Common Agenda on Migration & Mobility",
    sector: "Trade & Standards Integration",
    status: "Active Implementation",
    progress: 75,
    stakeholders: ["EU Commission", "MEA India", "FEBI"],
    milestones: [
      "Signed Common Agenda framework (CAMM)",
      "Launched bilateral talent migration pilot tracks",
      "Setup technical working group on social security portability"
    ],
    nextSteps: [
      "Finalize social security harmonization treaties with individual member states",
      "Launch integrated digital credential verification portal"
    ],
    desc: "Facilitates structured and legal movement of professionals, researchers, and students while countering irregular migration.",
    icon: <UsersIcon className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
  },
  {
    id: 2,
    title: "Trade & Technology Council (TTC) - WG1 on Safe Tech",
    sector: "Digital Connectivity & Tech",
    status: "Active Consultation",
    progress: 40,
    stakeholders: ["DG Connect", "MeitY India", "EU Cyber Agency"],
    milestones: [
      "Inaugural Ministerial meeting in Brussels",
      "Drafted baseline standards for secure AI sandboxes",
      "Established shared threat intelligence sharing network"
    ],
    nextSteps: [
      "Publish joint AI governance roadmap at the 2026 Summit",
      "Initiate joint funding calls for semi-conductor research projects"
    ],
    desc: "Spearheads strategic coordination on artificial intelligence, semiconductor value chains, and secure communications security.",
    icon: <Cpu className="w-5 h-5 text-blue-500 dark:text-blue-400" />
  },
  {
    id: 3,
    title: "Bilateral Resource Efficiency & Circular Economy Partnership",
    sector: "Green Transition & Climate",
    status: "Ratified / Implemented",
    progress: 100,
    stakeholders: ["DG Environment", "MoEFCC India", "GIZ Germany"],
    milestones: [
      "Ratified G20 Resource Efficiency Dialogue framework",
      "Launched Joint Working Group on marine plastics management",
      "Completed regulatory benchmark reports on e-waste recycling models"
    ],
    nextSteps: [
      "Extend training protocols to tier-2 cities in India",
      "Establish bilateral green product certification council"
    ],
    desc: "Promotes circular business models, waste-to-energy conversion, and clean manufacturing standard alignment.",
    icon: <Leaf className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
  },
  {
    id: 4,
    title: "Maritime Security Dialogue & Joint Naval Maneuvers",
    sector: "Security & Maritime Defense",
    status: "Active Implementation",
    progress: 80,
    stakeholders: ["EU Naval Force (EUNAVFOR)", "Indian Navy", "EEAS"],
    milestones: [
      "Conducted joint escort exercises in the Gulf of Aden",
      "Established secure communication link at Information Fusion Centre (IFC-IOR)",
      "Coordinated anti-piracy protocol agreements"
    ],
    nextSteps: [
      "Expand joint maritime domain awareness satellite telemetry sharing",
      "Perform biennial defense staff talks in New Delhi"
    ],
    desc: "Secures critical sea lines of communication (SLOC) in the Indian Ocean region and improves maritime domain sharing protocols.",
    icon: <Shield className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
  },
  {
    id: 5,
    title: "EU-India Connectivity Partnership (IMEC Alignment)",
    sector: "Trade & Standards Integration",
    status: "Negotiations Concluded",
    progress: 55,
    stakeholders: ["EU Commission", "Ministry of External Affairs", "EIB"],
    milestones: [
      "Signed comprehensive EU-India Connectivity Partnership charter",
      "Secured €1.2B European Investment Bank financing commitment",
      "Identified pilot port infrastructure nodes in western India"
    ],
    nextSteps: [
      "Align regulatory digital customs documentation procedures",
      "Conclude feasibility assessments for undersea hydrogen pipelines"
    ],
    desc: "Fosters sustainable digital, transport, energy, and human connectivity links in support of the IMEC corridor roadmap.",
    icon: <Scale className="w-5 h-5 text-amber-500 dark:text-amber-400" />
  },
  {
    id: 6,
    title: "Joint Clean Energy & Climate Partnership (ECECP)",
    sector: "Green Transition & Climate",
    status: "Active Implementation",
    progress: 90,
    stakeholders: ["MNRE India", "DG Energy", "International Solar Alliance"],
    milestones: [
      "Signed the bilateral clean energy roadmap",
      "Setup the offshore wind joint cooperation framework",
      "Established energy storage research pilot at IIT Delhi"
    ],
    nextSteps: [
      "Standardize green hydrogen trade definitions and storage safety rules",
      "Finance mega-scale solar storage grids in Rajasthan and Gujarat"
    ],
    desc: "Decarbonizes electricity grids, advances offshore wind integration, and facilitates technical solar infrastructure.",
    icon: <Leaf className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
  }
];

function UsersIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

const stages = [
  { 
    name: "Active Consultation", 
    label: "Consultation",
    color: "blue", 
    border: "border-blue-500/20 dark:border-blue-500/10", 
    text: "text-blue-600 dark:text-blue-400", 
    bg: "bg-blue-50 dark:bg-blue-500/10",
    barColor: "from-blue-500 to-cyan-400"
  },
  { 
    name: "Negotiations Concluded", 
    label: "Negotiated",
    color: "amber", 
    border: "border-amber-500/20 dark:border-amber-500/10", 
    text: "text-amber-600 dark:text-amber-400", 
    bg: "bg-amber-50 dark:bg-amber-500/10",
    barColor: "from-amber-500 to-yellow-400"
  },
  { 
    name: "Active Implementation", 
    label: "Implementation",
    color: "indigo", 
    border: "border-indigo-500/20 dark:border-indigo-500/10", 
    text: "text-indigo-600 dark:text-indigo-400", 
    bg: "bg-indigo-50 dark:bg-indigo-500/10",
    barColor: "from-indigo-500 to-purple-500"
  },
  { 
    name: "Ratified / Implemented", 
    label: "Ratified & Active",
    color: "emerald", 
    border: "border-emerald-500/20 dark:border-emerald-500/10", 
    text: "text-emerald-600 dark:text-emerald-400", 
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    barColor: "from-emerald-500 to-teal-400"
  }
];

export default function PolicyProgressMatrix() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedPolicy, setSelectedPolicy] = useState(policies[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const sectors = [
    "All", 
    "Green Transition & Climate", 
    "Digital Connectivity & Tech", 
    "Trade & Standards Integration", 
    "Security & Maritime Defense"
  ];

  const filtered = policies.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = selectedSector === "All" || item.sector === selectedSector;
    
    return matchesSearch && matchesSector;
  });

  const getStatusBadgeStyles = (status) => {
    switch (status) {
      case "Ratified / Implemented":
        return "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20";
      case "Active Implementation":
        return "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-500/20";
      case "Negotiations Concluded":
        return "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-500/20";
      case "Active Consultation":
        return "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-500/20";
      default:
        return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700";
    }
  };

  const getProgressGradient = (status) => {
    const stage = stages.find(s => s.name === status);
    return stage ? stage.barColor : "from-slate-500 to-slate-400";
  };

  return (
    <section className="relative py-24 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-white to-white dark:from-slate-900/10 dark:via-slate-950 dark:to-slate-950 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02] dark:opacity-[0.05] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-600 dark:text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block font-mono">
            Strategic Policy Dashboard
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            Policy Progress Matrix
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            Monitor bilateral implementation tracks, strategic partnerships, and technical dialog frameworks governing the Indo-European partnership.
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm dark:shadow-none">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <SlidersHorizontal className="w-5 h-5 text-orange-500 shrink-0" />
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
              Pipeline Explorer
            </span>
            <span className="text-xs font-mono bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-md font-bold">
              {filtered.length} Tracks
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 dark:bg-blue-400/10 px-2 py-0.5 rounded-md shadow-xs animate-pulse">
              💡 Click any card to inspect milestones & next steps
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-stretch sm:items-center">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search frameworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-60 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-slate-400 dark:focus:border-slate-700 transition-colors shadow-sm dark:shadow-none"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Sector Selector */}
            <div className="relative">
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="w-full sm:w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-white focus:outline-none focus:border-slate-400 dark:focus:border-slate-700 transition-colors shadow-sm dark:shadow-none appearance-none pr-8"
              >
                {sectors.map((sec) => (
                  <option key={sec} value={sec}>{sec === "All" ? "All Sectors" : sec}</option>
                ))}
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Pipeline Board Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {stages.map((stage) => {
            const stagePolicies = filtered.filter((p) => p.status === stage.name);
            
            return (
              <div 
                key={stage.name}
                className="flex flex-col rounded-2xl bg-slate-50/50 dark:bg-slate-900/20 border border-slate-200/60 dark:border-slate-800 p-4 min-h-[480px]"
              >
                {/* Stage Header */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${stage.barColor}`} />
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {stage.label}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded-full shadow-xs">
                    {stagePolicies.length}
                  </span>
                </div>

                {/* Cards Deck */}
                <div className="flex-1 space-y-3.5 overflow-y-auto max-h-[520px] pr-1">
                  {stagePolicies.map((policy) => (
                    <div
                      key={policy.id}
                      onClick={() => {
                        setSelectedPolicy(policy);
                        setIsDrawerOpen(true);
                      }}
                      className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 cursor-pointer hover:-translate-y-1 hover:shadow-md hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300 relative overflow-hidden"
                    >
                      {/* Left color bar */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${stage.barColor}`} />

                      <div className="pl-1">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-slate-400 dark:text-slate-500 block mb-1.5 truncate">
                          {policy.sector}
                        </span>
                        
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-snug line-clamp-2 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors mb-3">
                          {policy.title}
                        </h4>

                        {/* Card Progress details */}
                        <div className="space-y-1.5 mb-3">
                          <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 dark:text-slate-500">
                            <span>Bilateral Progress</span>
                            <span className="font-bold">{policy.progress}%</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${stage.barColor}`}
                              style={{ width: `${policy.progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Quick counts & interactive CTA */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-500 font-bold transition-all duration-200">
                          <span className="flex items-center gap-1">
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            {policy.milestones.length} Milestones
                          </span>
                          <span className="flex items-center gap-1 group-hover:hidden transition-all duration-200">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {policy.nextSteps.length} Steps
                          </span>
                          <span className="hidden group-hover:flex items-center gap-0.5 text-blue-600 dark:text-blue-400 font-extrabold animate-pulse">
                            View Details <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {stagePolicies.length === 0 && (
                    <div className="h-full min-h-[120px] border border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center bg-white/40 dark:bg-slate-900/10">
                      <Info className="w-5 h-5 text-slate-300 dark:text-slate-600 mb-1.5" />
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold leading-relaxed">
                        No policy tracks
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/20 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-xl mx-auto mt-6">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-400 font-extrabold">
              No policy tracks match the selected filters.
            </p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedSector("All"); }}
              className="mt-3.5 px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-xs font-bold transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Slide-out Side Drawer Panel */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-300 pointer-events-none ${
          isDrawerOpen ? "pointer-events-auto" : ""
        }`}
      >
        {/* Backdrop overlay */}
        <div 
          className={`absolute inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 ${
            isDrawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsDrawerOpen(false)}
        />

        {/* Drawer panel */}
        <div 
          className={`absolute inset-y-0 right-0 w-full max-w-lg bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Scrollable details */}
          <div className="overflow-y-auto flex-1 pr-1.5 scrollbar-thin">
            
            {/* Header controls */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-5 mb-6">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[9px] font-black uppercase font-mono tracking-widest bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-md">
                  {selectedPolicy?.sector}
                </span>
                <span className={`text-[9px] font-black uppercase font-mono tracking-widest border px-2.5 py-0.5 rounded-md ${getStatusBadgeStyles(selectedPolicy?.status)}`}>
                  {selectedPolicy?.status}
                </span>
              </div>

              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700 transition-colors shadow-xs"
                aria-label="Close panel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Policy General Content */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-800">
                  {selectedPolicy?.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                  {selectedPolicy?.title}
                </h3>
              </div>

              <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800 mb-6">
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  {selectedPolicy?.desc}
                </p>
              </div>

              {/* Progress Slider Display */}
              <div className="space-y-2 bg-slate-50/50 dark:bg-slate-900/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Bilateral Track Progress
                  </span>
                  <span className="text-xs font-mono font-black text-orange-600 dark:text-orange-400">
                    {selectedPolicy?.progress}% Complete
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden border border-slate-300 dark:border-slate-700 shadow-xs">
                  <div 
                    className={`h-full bg-gradient-to-r ${getProgressGradient(selectedPolicy?.status)} transition-all duration-705`}
                    style={{ width: `${selectedPolicy?.progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Steering Stakeholders */}
            <div className="mb-8">
              <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5 block">
                Primary Steering Agencies & Stakeholders
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedPolicy?.stakeholders.map((s, idx) => (
                  <span 
                    key={idx}
                    className="text-xs font-bold bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones and Steps Grid */}
            <div className="space-y-6 pt-6 border-t border-slate-100 dark:border-slate-800">
              {/* Completed Milestones */}
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3 block">
                  Completed Milestones
                </span>
                <ul className="space-y-2.5">
                  {selectedPolicy?.milestones.map((m, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">
                        {m}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Immediate Steps */}
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3 block">
                  Immediate Roadmap Steps
                </span>
                <ul className="space-y-2.5">
                  {selectedPolicy?.nextSteps.map((n, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-5 h-5 rounded-full bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">
                        {n}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

          {/* Action buttons footer */}
          <div className="flex items-center gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 shrink-0">
            <a 
              href="https://www.eeas.europa.eu/eeas/eu-india-relations_en" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-800 text-white hover:bg-slate-800 dark:hover:bg-slate-900 transition-colors text-xs font-black uppercase tracking-wider text-center"
            >
              <span>Official EEAS Brief</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
            </a>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300 transition-colors text-xs font-bold uppercase tracking-wider"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
