import React, { useState, useEffect } from "react";
import { peopleToPeople } from "../../../../content/talent-and-innovation/premium-career-corridor/premiumCareerCorridor";
import { 
  Award, 
  GraduationCap, 
  Briefcase, 
  Zap, 
  Activity,
  CheckCircle2,
  ChevronRight,
  TrendingUp
} from "lucide-react";

const PROFILE_DATA = [
  {
    id: "research",
    persona: "Academic Researcher",
    icon: Award,
    sub: "Fellowships & Grants",
    statLabel: "2,700+ Funded",
    metricText: "#1 in MSCA globally",
    strengthLabel: "Bilateral Science Linkage",
    strengthVal: 98,
    strengthTier: "Elite Network"
  },
  {
    id: "education",
    persona: "Student & Scholar",
    icon: GraduationCap,
    sub: "Erasmus & Exchanges",
    statLabel: "7,300+ Exchanged",
    metricText: "Active joint programmes",
    strengthLabel: "Academic Credit Portability",
    strengthVal: 88,
    strengthTier: "Core Corridor"
  },
  {
    id: "mobility",
    persona: "High-Skilled Professional",
    icon: Briefcase,
    sub: "Work Visas & Mobility",
    statLabel: "#1 in Blue Cards",
    metricText: "37+ sub-sector regimes",
    strengthLabel: "Visa Clearance Integration",
    strengthVal: 95,
    strengthTier: "Critical Pipeline"
  },
  {
    id: "entrepreneurship",
    persona: "Startup Innovator",
    icon: Zap,
    sub: "Hubs & Investments",
    statLabel: "EIC & Startup India",
    metricText: "Deep-tech bridges",
    strengthLabel: "Co-Investment Strength",
    strengthVal: 82,
    strengthTier: "Emerging Frontier"
  },
  {
    id: "traditional",
    persona: "Traditional Practitioner",
    icon: Activity,
    sub: "AYUSH & Wellness",
    statLabel: "Qualifications Recognition",
    metricText: "Direct clinic rights",
    strengthLabel: "Regulatory Convergence",
    strengthVal: 90,
    strengthTier: "Locked-In Access"
  }
];

export default function TalentPipelines() {
  const { dimensions } = peopleToPeople;
  const [selectedProfileId, setSelectedProfileId] = useState("research");
  const [animProgress, setAnimProgress] = useState(false);

  useEffect(() => {
    // Reset the transition before replaying it for the newly selected profile.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnimProgress(false);
    const timer = setTimeout(() => setAnimProgress(true), 50);
    return () => clearTimeout(timer);
  }, [selectedProfileId]);

  // Extract dimensions that are in our Profile list
  const activeProfileInfo = PROFILE_DATA.find(p => p.id === selectedProfileId);
  const activeDim = dimensions.find(d => d.id === selectedProfileId) || dimensions[0];
  const ActiveIcon = activeProfileInfo.icon;

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block animate-fade-in-up">
            Bilateral Career Channels
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight animate-fade-in-up delay-100">
            Talent & Research Pipelines
          </h2>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-300 animate-fade-in-up delay-200">
            Choose a professional profile to explore active visa regimes, academic credits, research networks, and treaty-guaranteed mobility pathways.
          </p>
        </div>

        {/* Profile Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {PROFILE_DATA.map((p) => {
            const Icon = p.icon;
            const dimData = dimensions.find(d => d.id === p.id);
            const isSelected = selectedProfileId === p.id;
            
            return (
              <button
                key={p.id}
                onClick={() => setSelectedProfileId(p.id)}
                className={`text-left p-6 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between h-[180px] ${
                  isSelected
                    ? "bg-white dark:bg-slate-950 shadow-lg scale-102"
                    : "bg-white/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-950"
                }`}
                style={{
                  borderColor: isSelected ? dimData.accent : undefined
                }}
              >
                {/* Accent Top Bar */}
                {isSelected && (
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl" 
                    style={{ backgroundColor: dimData.accent }}
                  />
                )}
                
                <div className="flex items-center justify-between w-full">
                  <div className={`p-2.5 rounded-xl border transition-colors ${
                    isSelected ? 'bg-slate-100 dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-900/60'
                  }`} style={{ borderColor: isSelected ? dimData.accent + '33' : undefined }}>
                    <Icon className="w-5 h-5" style={{ color: isSelected ? dimData.accent : "#94a3b8" }} />
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-300 transition-transform ${
                    isSelected ? 'translate-x-1 text-slate-500' : 'group-hover:translate-x-1'
                  }`} />
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-0.5">
                    {p.sub}
                  </span>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                    {p.persona}
                  </h3>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-900 pt-3 flex items-center justify-between w-full">
                  <span className="text-[10px] font-extrabold text-slate-800 dark:text-slate-200">
                    {p.statLabel}
                  </span>
                  <span className="text-[9px] font-semibold text-slate-600 dark:text-slate-400">
                    {p.metricText}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div className="bg-white dark:bg-slate-950 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800/80 shadow-xl overflow-hidden relative p-8 md:p-12 transition-all duration-300">
          {/* Accent Glow */}
          <div 
            className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full blur-3xl opacity-[0.06] transition-opacity duration-700 pointer-events-none"
            style={{ 
              backgroundColor: activeDim.accent,
              transform: 'translate(20%, -20%)'
            }}
          />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
            
            {/* Left Column: Corridor Profile */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-8 h-1 rounded-full" style={{ backgroundColor: activeDim.accent }} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300">
                    {activeDim.band} Framework
                  </span>
                </div>

                <h3 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
                  {activeDim.headline}
                </h3>
                
                <p className="text-sm font-bold text-orange-600 dark:text-orange-400 mb-6 uppercase tracking-wide leading-relaxed">
                  {activeDim.subhead}
                </p>
                
                <p className="text-slate-800 dark:text-slate-200 text-base leading-relaxed mb-8">
                  {activeDim.body}
                </p>
              </div>

              <div>
                {/* Visual Connectivity Gauge */}
                <div className="mb-6 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-3xl p-5 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-600 dark:text-slate-300 block mb-0.5">
                        Mobility Strength Index
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {activeProfileInfo.strengthLabel}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                        {activeProfileInfo.strengthTier}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: animProgress ? `${activeProfileInfo.strengthVal}%` : "0%",
                        backgroundColor: activeDim.accent
                      }}
                    />
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">Inception</span>
                    <span className="text-[10px] font-extrabold flex items-center gap-1" style={{ color: activeDim.accent }}>
                      <TrendingUp className="w-3.5 h-3.5" />
                      {activeProfileInfo.strengthVal}% Connectivity Score
                    </span>
                    <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400">Fully Integrated</span>
                  </div>
                </div>

                {/* Quote Block */}
                {activeDim.quotes && activeDim.quotes[0] && (
                  <blockquote className="border-l-4 pl-5 py-1 rounded-r-2xl bg-slate-50 dark:bg-slate-900/40" style={{ borderColor: activeDim.accent }}>
                    <p className="text-slate-800 dark:text-slate-200 italic mb-2 text-xs font-medium">
                      "{activeDim.quotes[0].text}"
                    </p>
                    <footer className="text-[9px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      — {activeDim.quotes[0].source}
                    </footer>
                  </blockquote>
                )}
              </div>
            </div>

            {/* Right Column: Performance Indicators & Legal Frameworks */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeDim.stats.map((stat, i) => (
                  <div key={i} className="bg-slate-50/60 dark:bg-slate-900/40 border border-slate-200/60 dark:border-white/5 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="text-3xl font-extrabold mb-1" style={{ color: activeDim.accent }}>
                      {stat.val}
                    </div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-1 leading-snug">
                      {stat.label}
                    </div>
                    <div className="text-[9px] font-medium text-slate-700 dark:text-slate-300">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>

              {/* Policy Mechanisms Box */}
              <div className="bg-slate-50 dark:bg-slate-900/40 rounded-[2rem] p-6 md:p-8 border border-slate-200 dark:border-slate-800">
                <h4 className="text-sm font-bold uppercase text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                  <ActiveIcon className="w-5 h-5" style={{ color: activeDim.accent }} /> 
                  Bilateral Program Initiatives
                </h4>
                
                <ul className="grid sm:grid-cols-1 gap-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {activeDim.mechanisms.map((m, i) => (
                    <li key={i} className="flex gap-3 text-sm transition-all duration-300 items-start">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: activeDim.accent }} />
                      <span className="leading-relaxed text-slate-800 dark:text-slate-250">
                        {m}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
