import React, { useState } from "react";
import { 
  ArrowUpRight, 
  X, 
  Layers, 
  Building, 
  Database, 
  Sparkles, 
  DollarSign, 
  Activity,
  ArrowRight,
  Flame,
  Cpu,
  Zap
} from "lucide-react";

const collaborations = [
  {
    id: "airbus",
    corporate: "Airbus",
    academic: "IIT Bombay & IISc",
    focus: "Sustainable Aviation & Advanced Materials",
    accent: "#3b82f6", // Blue
    gradient: "from-blue-600/20 to-indigo-600/20",
    bgClass: "bg-blue-500/10",
    borderClass: "border-blue-500/20",
    textClass: "text-blue-400",
    icon: <Flame className="w-6 h-6 text-blue-400" />,
    summary: "Joint development of hydrogen-powered propulsion systems, high-performance composite modeling, and sustainable aviation fuel (SAF) testing frameworks.",
    techDetails: [
      { label: "Hydrogen Combustion", desc: "Exploring cryogenic fuel storage and burner injection systems for civil aviation." },
      { label: "Advanced Composites", desc: "Developing multi-scale modeling of structural degradation in polymer composites." },
      { label: "AI in Flight Operations", desc: "Co-developing machine learning models for optimize route scheduling and fuel consumption." }
    ],
    funding: "Co-funded by Airbus Corporate Technology and institutional research grants, supporting 20+ PhD fellowships and active post-doctoral placements.",
    lab: "Airbus-IISc Aerospace Research Laboratory (Bangalore) & IITB Propulsion Testing Lab",
    url: "https://www.airbus.com/en/our-worldwide-presence/airbus-in-asia/india"
  },
  {
    id: "bosch",
    corporate: "Robert Bosch",
    academic: "IISc Bangalore",
    focus: "AI, IoT & Cyber-Physical Systems",
    accent: "#10b981", // Emerald
    gradient: "from-emerald-600/20 to-teal-600/20",
    bgClass: "bg-emerald-500/10",
    borderClass: "border-emerald-500/20",
    textClass: "text-emerald-400",
    icon: <Cpu className="w-6 h-6 text-emerald-400" />,
    summary: "Long-standing collaboration through the Robert Bosch Centre for Cyber-Physical Systems (RBCCPS) focusing on autonomous navigation, deep learning, and smart city infrastructure.",
    techDetails: [
      { label: "Edge AI Platforms", desc: "Designing ultra-low-power computer vision architectures for smart edge devices." },
      { label: "Autonomous Navigation", desc: "Researching lidar-visual fusion algorithms for unstructured traffic environments." },
      { label: "Smart Energy Grids", desc: "Developing decentralized energy scheduling algorithms using reinforcement learning." }
    ],
    funding: "Established via a €10M endowment from Robert Bosch Foundation, coupled with ongoing corporate R&D funding for joint projects.",
    lab: "Robert Bosch Centre for Cyber-Physical Systems (RBCCPS), IISc Campus",
    url: "https://cps.iisc.ac.in/"
  },
  {
    id: "siemens",
    corporate: "Siemens",
    academic: "IIT Madras & IIT Delhi",
    focus: "Smart Grids & Green Hydrogen Simulators",
    accent: "#f59e0b", // Amber
    gradient: "from-amber-600/20 to-orange-600/20",
    bgClass: "bg-amber-500/10",
    borderClass: "border-amber-500/20",
    textClass: "text-amber-400",
    icon: <Zap className="w-6 h-6 text-amber-400" />,
    summary: "Establishment of advanced Centers of Excellence to co-develop smart grid simulation systems, digital twin modeling for factories, and clean energy optimization.",
    techDetails: [
      { label: "Digital Twin Simulators", desc: "Building physical-digital model synchronization for heavy industrial machinery." },
      { label: "Microgrid Management", desc: "Developing real-time solar/wind integration and stability control loops." },
      { label: "Green Hydrogen Modeling", desc: "Simulating water electrolysis efficiency under variable renewable power inputs." }
    ],
    funding: "Supported by Siemens Technology Services and Ministry of Education grants, establishing cutting-edge industrial hardware labs.",
    lab: "Siemens Center of Excellence in Digital Infrastructure (IIT Madras & IIT Delhi)",
    url: "https://www.siemens.com/in/en.html"
  }
];

export default function BilateralRDShowcase() {
  const [selectedCollab, setSelectedCollab] = useState(null);

  return (
    <section className="section py-24 bg-slate-950 border-b border-slate-900 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="section-container max-w-7xl mx-auto px-4 relative z-10">
        
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block font-mono">
            Industrial R&D Synergy
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Corporate-Academic Collaborations
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed font-semibold">
            Deep-dives into the flagship research partnerships bridging the EU’s industrial pioneers with India’s elite research institutes.
          </p>
        </div>

        {/* Collaboration Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {collaborations.map((collab) => (
            <div 
              key={collab.id} 
              className="aura-card group relative rounded-3xl bg-slate-900/40 border border-slate-800 p-8 flex flex-col justify-between hover:border-slate-700 hover:shadow-2xl hover:shadow-orange-950/10 transition-all duration-500 min-h-[380px]"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 rounded-2xl ${collab.bgClass} border ${collab.borderClass}`}>
                    {collab.icon}
                  </div>
                  <span className="text-xs font-bold font-mono text-slate-500 uppercase">
                    Joint Initiative
                  </span>
                </div>

                {/* Partners */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider text-slate-400 uppercase">
                    <span>{collab.corporate}</span>
                    <span className="text-orange-500 font-black">×</span>
                    <span>{collab.academic}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white mt-2 group-hover:text-orange-400 transition-colors duration-300">
                    {collab.focus}
                  </h3>
                </div>

                <p className="text-sm text-slate-400 font-medium leading-relaxed mb-8">
                  {collab.summary}
                </p>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => setSelectedCollab(collab)}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-800 bg-slate-950 text-white hover:bg-slate-900 hover:border-slate-700 transition-all text-xs font-extrabold uppercase tracking-wider group-hover:shadow-md"
              >
                <span>View Tech Details</span>
                <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Side Drawer Modal Overlay */}
      {selectedCollab && (
        <div className="fixed inset-0 z-[1000] flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setSelectedCollab(null)}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300"
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-2xl h-full bg-slate-950 border-l border-slate-800 p-8 md:p-12 overflow-y-auto flex flex-col justify-between shadow-2xl relative z-10 animate-slide-in">
            <div>
              {/* Close Button */}
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${selectedCollab.bgClass} border ${selectedCollab.borderClass}`}>
                    {selectedCollab.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
                      R&D Matrix Deep-Dive
                    </span>
                    <h4 className="text-sm font-extrabold text-white">
                      {selectedCollab.corporate} + {selectedCollab.academic}
                    </h4>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCollab(null)}
                  className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-400 hover:text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title */}
              <h3 className="text-3xl font-black text-white mb-6 leading-tight">
                {selectedCollab.focus}
              </h3>

              {/* Project Summary */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mb-8">
                <span className="text-[10px] font-mono font-extrabold uppercase text-orange-500 tracking-wider mb-2 block">
                  Executive Brief
                </span>
                <p className="text-sm text-slate-300 leading-relaxed font-semibold">
                  {selectedCollab.summary}
                </p>
              </div>

              {/* Technical Work Packages */}
              <div className="space-y-6 mb-8">
                <span className="text-xs font-mono font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Database className="w-4 h-4 text-orange-500" />
                  Active Technical Projects
                </span>

                <div className="grid grid-cols-1 gap-4">
                  {selectedCollab.techDetails.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-900 rounded-xl p-5 hover:border-slate-800 transition-colors">
                      <h5 className="text-sm font-extrabold text-white flex items-center gap-2 mb-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: selectedCollab.accent }} />
                        {item.label}
                      </h5>
                      <p className="text-xs text-slate-400 leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Funding & Labs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-900 border border-slate-900 rounded-xl p-5">
                  <span className="text-[10px] font-mono font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5 mb-2">
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                    Funding & Support
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {selectedCollab.funding}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-900 rounded-xl p-5">
                  <span className="text-[10px] font-mono font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5 mb-2">
                    <Building className="w-4 h-4 text-blue-500" />
                    Collaborative Labs
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-medium">
                    {selectedCollab.lab}
                  </p>
                </div>
              </div>
            </div>

            {/* Launch link */}
            <div className="pt-6 border-t border-slate-800">
              <a 
                href={selectedCollab.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-sm uppercase tracking-wider transition-all hover:shadow-lg shadow-orange-950/20"
              >
                <span>Access Partnership Portal</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
