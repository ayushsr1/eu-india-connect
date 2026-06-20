import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  ArrowUpRight, 
  Filter,
  CheckCircle,
  HelpCircle
} from "lucide-react";

const opportunities = [
  {
    id: 1,
    title: "Senior AI Research Fellow",
    organization: "Robert Bosch Centre for CPS (IISc)",
    sector: "Tech & AI",
    type: "Job",
    location: "India",
    desc: "Lead advanced research on edge computing and deep learning for cyber-physical systems in collaboration with German laboratories.",
    benefit: "Endowed fellowship, direct European laboratory access.",
    sponsorship: "German Relocation Track"
  },
  {
    id: 2,
    title: "Erasmus Mundus Joint Master in Green Hydrogen",
    organization: "EU Consortium (Uppsala, Groningen, IIT Madras)",
    sector: "Academic Fellowship",
    type: "University Program",
    location: "Hybrid",
    desc: "A prestigious joint degree covering clean energy systems, electrolysis modeling, and grid synchronization in multiple EU/Indian cities.",
    benefit: "Full tuition waiver, €1,400 monthly living allowance.",
    sponsorship: "Erasmus Mundus Scholarship"
  },
  {
    id: 3,
    title: "Renewable Systems Engineering Lead",
    organization: "Siemens Technology Services",
    sector: "Renewable Energy",
    type: "Job",
    location: "EU",
    desc: "Optimize industrial automation for microgrids and green hydrogen storage systems at Siemens corporate hub in Munich.",
    benefit: "Comprehensive relocation package, health and family support.",
    sponsorship: "EU Blue Card Eligible"
  },
  {
    id: 4,
    title: "Indo-European Trade Policy Intern",
    organization: "European Chambers of Commerce (FEBI)",
    sector: "Policy & Trade",
    type: "Internship",
    location: "Hybrid",
    desc: "Support bilateral trade policy briefs and FTA negotiation summaries for member companies across EU and India.",
    benefit: "Direct access to policy roundtables, post-internship corporate placement.",
    sponsorship: "Bilateral Placement Track"
  },
  {
    id: 5,
    title: "Software Engineer (Digital Twins)",
    organization: "SAP Labs India",
    sector: "Tech & AI",
    type: "Job",
    location: "India",
    desc: "Build next-generation digital twin visualization frameworks for industrial supply chains in the Indo-Pacific region.",
    benefit: "Opportunity for 6-month exchange at SAP HQ in Germany.",
    sponsorship: "Intra-Company Transfer (ICT)"
  },
  {
    id: 6,
    title: "Marie Skłodowska-Curie Postdoc Fellow",
    organization: "Horizon Europe Research Consortium",
    sector: "Academic Fellowship",
    type: "University Program",
    location: "EU",
    desc: "Conduct high-impact research in advanced materials and aerodynamics at leading European research centers.",
    benefit: "Prestige research funding, full visa support for researcher & family.",
    sponsorship: "Scientific Visa Fast-Track"
  },
  {
    id: 7,
    title: "Green Grid Integration Intern",
    organization: "Enel Green Power / Fortum",
    sector: "Renewable Energy",
    type: "Internship",
    location: "EU",
    desc: "Assist with smart grid battery modeling and variable solar feed synchronization at Nordic engineering centers.",
    benefit: "Paid accommodation, public transit allowance, returning job offer track.",
    sponsorship: "Schengen Training Visa"
  },
  {
    id: 8,
    title: "Joint Doctoral Program in AI & Robotics",
    organization: "IIT Bombay & Technical University of Munich (TUM)",
    sector: "Academic Fellowship",
    type: "University Program",
    location: "Hybrid",
    desc: "Dual PhD program offering joint supervision, split residency between Mumbai and Munich, and co-authored publication tracks.",
    benefit: "Dual institutional degrees, full research stipend covered.",
    sponsorship: "Joint Academic Pathway"
  }
];

export default function TalentOpportunitiesBoard() {
  const [search, setSearch] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  // Unique filter values
  const sectors = ["All", "Tech & AI", "Renewable Energy", "Policy & Trade", "Academic Fellowship"];
  const types = ["All", "Job", "Internship", "University Program"];
  const locations = ["All", "EU", "India", "Hybrid"];

  // Filtering Logic
  const filtered = opportunities.filter((item) => {
    const matchesSearch = 
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.organization.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    
    const matchesSector = selectedSector === "All" || item.sector === selectedSector;
    const matchesType = selectedType === "All" || item.type === selectedType;
    const matchesLocation = selectedLocation === "All" || item.location === selectedLocation;

    return matchesSearch && matchesSector && matchesType && matchesLocation;
  });

  return (
    <section className="section py-24 bg-slate-900 border-b border-slate-800 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="section-container max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block font-mono">
            Bilateral Placement Board
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Bilateral Opportunity Portal
          </h2>
          <p className="text-lg text-slate-400 font-semibold leading-relaxed">
            Explore active career pathways, joint academic programs, and elite fellowships designed to bridge talent between Europe and India.
          </p>
        </div>

        {/* Filter Controls Box */}
        <div className="bg-slate-950/60 backdrop-blur-md border border-slate-850 rounded-[2rem] p-6 md:p-8 mb-12 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-end">
            
            {/* Search Bar */}
            <div className="relative">
              <label className="text-xs font-mono font-bold text-slate-500 uppercase mb-2 block">
                Search Opportunities
              </label>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Keywords, companies..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-slate-700 transition-colors"
                />
              </div>
            </div>

            {/* Sector Filter */}
            <div>
              <label className="text-xs font-mono font-bold text-slate-500 uppercase mb-2 block">
                Sector / Field
              </label>
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-slate-700 transition-colors"
              >
                {sectors.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Type Filter */}
            <div>
              <label className="text-xs font-mono font-bold text-slate-500 uppercase mb-2 block">
                Position Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-slate-700 transition-colors"
              >
                {types.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="text-xs font-mono font-bold text-slate-500 uppercase mb-2 block">
                Location
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-slate-700 transition-colors"
              >
                {locations.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Active Filters Summary */}
          {(search !== "" || selectedSector !== "All" || selectedType !== "All" || selectedLocation !== "All") && (
            <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-slate-850/60">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase py-1">
                Active Filters:
              </span>
              {search !== "" && (
                <span className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                  Query: "{search}"
                  <button onClick={() => setSearch("")} className="hover:text-red-500">×</button>
                </span>
              )}
              {selectedSector !== "All" && (
                <span className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                  Sector: {selectedSector}
                  <button onClick={() => setSelectedSector("All")} className="hover:text-red-500">×</button>
                </span>
              )}
              {selectedType !== "All" && (
                <span className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                  Type: {selectedType}
                  <button onClick={() => setSelectedType("All")} className="hover:text-red-500">×</button>
                </span>
              )}
              {selectedLocation !== "All" && (
                <span className="text-[10px] font-bold bg-slate-900 border border-slate-800 text-slate-300 px-3 py-1 rounded-full flex items-center gap-1.5">
                  Location: {selectedLocation}
                  <button onClick={() => setSelectedLocation("All")} className="hover:text-red-500">×</button>
                </span>
              )}
              <button 
                onClick={() => {
                  setSearch("");
                  setSelectedSector("All");
                  setSelectedType("All");
                  setSelectedLocation("All");
                }}
                className="text-[10px] font-black uppercase text-orange-500 hover:text-orange-400 py-1 ml-auto"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-xs font-mono font-bold text-slate-500 uppercase">
            Showing {filtered.length} of {opportunities.length} Available Opportunities
          </span>
        </div>

        {/* Opportunities Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((item) => (
              <div 
                key={item.id} 
                className="aura-card group relative bg-slate-950/40 border border-slate-850 p-8 rounded-3xl flex flex-col justify-between hover:border-slate-700 hover:shadow-2xl transition-all duration-300"
              >
                <div>
                  {/* Card Header Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="text-[9px] font-black uppercase tracking-widest font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md">
                      {item.type}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-widest font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2.5 py-1 rounded-md">
                      {item.location}
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-widest font-mono bg-slate-900 text-slate-400 border border-slate-800 px-2.5 py-1 rounded-md">
                      {item.sector}
                    </span>
                  </div>

                  {/* Title & Organization */}
                  <div className="mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-400 mt-1">
                      {item.organization}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-400 leading-relaxed font-semibold mb-6">
                    {item.desc}
                  </p>

                  {/* Benefits & Value Prep */}
                  <div className="bg-slate-900/60 rounded-2xl p-4 border border-slate-850 mb-6">
                    <span className="text-[9px] font-mono font-extrabold uppercase text-orange-500 tracking-wider mb-1 block">
                      Program Benefits
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                      {item.benefit}
                    </p>
                  </div>
                </div>

                {/* Visa & Placement Status Footer */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-850/60 mt-auto">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-xs font-mono font-bold text-slate-300">
                      {item.sponsorship}
                    </span>
                  </div>

                  <a 
                    href="https://europa.eu/eures/portal/jv-se/home" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-slate-900 border border-slate-850 text-white hover:bg-slate-800 hover:border-slate-700 transition-all text-xs font-extrabold uppercase tracking-wider"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-slate-950/40 border border-slate-850 rounded-3xl p-16 text-center">
            <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">No Matching Opportunities Found</h3>
            <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto">
              Try adjusting your query keywords or selecting "All" under sector, position type, or location filters.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
