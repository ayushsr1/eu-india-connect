import React, { useState } from "react";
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
  Check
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
    icon: <UsersIcon className="w-5 h-5" />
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
    icon: <Cpu className="w-5 h-5" />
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
    icon: <Leaf className="w-5 h-5" />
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
    icon: <Shield className="w-5 h-5" />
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
    icon: <Scale className="w-5 h-5" />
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
    icon: <Leaf className="w-5 h-5" />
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

export default function PolicyProgressMatrix() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPolicy, setSelectedPolicy] = useState(policies[0]);

  // Filters setup
  const sectors = ["All", "Green Transition & Climate", "Digital Connectivity & Tech", "Trade & Standards Integration", "Security & Maritime Defense"];
  const statuses = ["All", "Ratified / Implemented", "Active Implementation", "Negotiations Concluded", "Active Consultation"];

  const filtered = policies.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSector = selectedSector === "All" || item.sector === selectedSector;
    const matchesStatus = selectedStatus === "All" || item.status === selectedStatus;
    
    return matchesSearch && matchesSector && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Ratified / Implemented":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Active Implementation":
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      case "Negotiations Concluded":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Active Consultation":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      default:
        return "bg-slate-900 text-slate-400 border-slate-800";
    }
  };

  const getProgressGradient = (status) => {
    switch (status) {
      case "Ratified / Implemented":
        return "from-emerald-500 to-teal-400";
      case "Active Implementation":
        return "from-indigo-500 to-purple-500";
      case "Negotiations Concluded":
        return "from-amber-500 to-yellow-400";
      case "Active Consultation":
        return "from-blue-500 to-indigo-400";
      default:
        return "from-slate-600 to-slate-500";
    }
  };

  return (
    <section className="section py-24 bg-slate-900 border-b border-slate-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="section-container max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block font-mono">
            Strategic Policy Dashboard
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Policy Progress Matrix
          </h2>
          <p className="text-lg text-slate-400 font-semibold leading-relaxed">
            Monitor bilateral implementation tracks, strategic partnerships, and technical dialog frameworks governing the Indo-European partnership.
          </p>
        </div>

        {/* Filters and Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Filter and Policy List */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Search and Filters box */}
            <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-6 space-y-4">
              
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search frameworks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-slate-700 transition-colors"
                />
              </div>

              {/* Sector selector */}
              <div>
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">
                  Policy Sector
                </label>
                <select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-slate-700"
                >
                  {sectors.map((sec) => (
                    <option key={sec} value={sec}>{sec}</option>
                  ))}
                </select>
              </div>

              {/* Status selector */}
              <div>
                <label className="text-[10px] font-mono font-bold text-slate-500 uppercase mb-1.5 block">
                  Status
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-slate-700"
                >
                  {statuses.map((stat) => (
                    <option key={stat} value={stat}>{stat}</option>
                  ))}
                </select>
              </div>

            </div>

            {/* List of Policies */}
            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-slate-950">
              {filtered.map((item) => {
                const isSelected = selectedPolicy.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPolicy(item)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 ${
                      isSelected 
                        ? "bg-slate-950 border-slate-700 shadow-xl" 
                        : "bg-slate-950/30 border-slate-850 hover:border-slate-800"
                    }`}
                  >
                    {/* Progress Indicator Radial */}
                    <div className="relative w-12 h-12 shrink-0 flex items-center justify-center bg-slate-900 border border-slate-850 rounded-xl">
                      {item.icon}
                      {/* Sub progress dot */}
                      <span className="absolute -bottom-1 -right-1 text-[8px] font-mono font-black bg-indigo-500 text-white w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950">
                        {item.progress}%
                      </span>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap gap-1.5 mb-1.5">
                        <span className={`text-[8px] font-black uppercase font-mono px-2 py-0.5 rounded border ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white leading-tight line-clamp-1 group-hover:text-indigo-400">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 truncate">
                        {item.sector}
                      </p>
                    </div>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="text-center p-8 bg-slate-950/20 border border-slate-850 rounded-2xl">
                  <p className="text-xs text-slate-500 font-semibold">No policies match the selected criteria.</p>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Detailed Policy Preview Sheet */}
          <div className="lg:col-span-7 bg-slate-950/60 border border-slate-850 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent pointer-events-none" />
            
            {/* Header Details */}
            <div className="border-b border-slate-850 pb-6 mb-6">
              <div className="flex flex-wrap gap-2.5 items-center justify-between mb-4">
                <span className="text-[10px] font-black uppercase font-mono tracking-widest bg-slate-900 text-slate-400 border border-slate-800 px-3 py-1 rounded-md">
                  {selectedPolicy.sector}
                </span>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-black uppercase font-mono tracking-widest border px-3 py-1 rounded-md ${getStatusColor(selectedPolicy.status)}`}>
                    {selectedPolicy.status}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                {selectedPolicy.title}
              </h3>
              
              <p className="text-sm text-slate-400 leading-relaxed font-semibold mt-4">
                {selectedPolicy.desc}
              </p>
            </div>

            {/* Progress Gauge */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                  Bilateral Track Progress
                </span>
                <span className="text-xs font-mono font-black text-indigo-400">
                  {selectedPolicy.progress}% Complete
                </span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-850">
                <div 
                  className={`h-full bg-gradient-to-r ${getProgressGradient(selectedPolicy.status)} transition-all duration-700`}
                  style={{ width: `${selectedPolicy.progress}%` }}
                />
              </div>
            </div>

            {/* Stakeholders */}
            <div className="mb-8">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase mb-3 block">
                Primary Steering Agencies & Stakeholders
              </span>
              <div className="flex flex-wrap gap-2.5">
                {selectedPolicy.stakeholders.map((s, idx) => (
                  <span 
                    key={idx}
                    className="text-xs font-bold bg-slate-900 border border-slate-850 text-slate-300 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Milestones and Next Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-850/60">
              
              {/* Milestones Achieved */}
              <div>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase mb-4 block">
                  Completed Milestones
                </span>
                <ul className="space-y-3">
                  {selectedPolicy.milestones.map((m, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-xs text-slate-300 font-semibold leading-relaxed">
                        {m}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Immediate Next Steps */}
              <div>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase mb-4 block">
                  Immediate Roadmap Steps
                </span>
                <ul className="space-y-3">
                  {selectedPolicy.nextSteps.map((n, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start">
                      <div className="w-4 h-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-xs text-slate-300 font-semibold leading-relaxed">
                        {n}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Footer Action buttons */}
            <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-850/60">
              <a 
                href="https://www.eeas.europa.eu/eeas/eu-india-relations_en" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white hover:bg-slate-800 transition-colors text-xs font-black uppercase tracking-wider"
              >
                <span>Official EEAS Brief</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-indigo-400" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
