import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { pillarConfig } from "../../utils/pillarConfig";
import notionData from "../../content/notionData.json";
import { 
  TrendingUp, Globe, Shield, Zap, Users, Search, 
  ArrowRight, BookOpen, AlertCircle, HelpCircle, 
  ExternalLink, Building2, ChevronDown, ChevronUp,
  Award, CheckCircle2, ClipboardList, GraduationCap,
  Scale, Briefcase, ChevronRight
} from "lucide-react";

const themeMap = {
  emerald: {
    accent: "emerald",
    bgGradient: "from-emerald-600 to-teal-700",
    text: "text-emerald-600 dark:text-emerald-400",
    textLight: "text-emerald-500",
    border: "border-emerald-500/20",
    borderFocus: "focus:border-emerald-500",
    bgHover: "hover:bg-emerald-500/10",
    bgLight: "bg-emerald-500/5",
    badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
    btnBg: "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    glow: "shadow-[0_0_30px_rgba(16,185,129,0.1)]",
    bullet: "bg-emerald-500",
    ring: "focus:ring-emerald-500/50"
  },
  cyan: {
    accent: "cyan",
    bgGradient: "from-cyan-600 to-blue-700",
    text: "text-cyan-600 dark:text-cyan-400",
    textLight: "text-cyan-500",
    border: "border-cyan-500/20",
    borderFocus: "focus:border-cyan-500",
    bgHover: "hover:bg-cyan-500/10",
    bgLight: "bg-cyan-500/5",
    badge: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
    btnBg: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-[0_0_15px_rgba(6,182,212,0.2)]",
    glow: "shadow-[0_0_30px_rgba(6,182,212,0.1)]",
    bullet: "bg-cyan-500",
    ring: "focus:ring-cyan-500/50"
  },
  amber: {
    accent: "amber",
    bgGradient: "from-amber-600 to-orange-700",
    text: "text-amber-600 dark:text-amber-400",
    textLight: "text-amber-500",
    border: "border-amber-500/20",
    borderFocus: "focus:border-amber-500",
    bgHover: "hover:bg-amber-500/10",
    bgLight: "bg-amber-500/5",
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
    btnBg: "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-[0_0_15px_rgba(245,158,11,0.2)]",
    glow: "shadow-[0_0_30px_rgba(245,158,11,0.1)]",
    bullet: "bg-amber-500",
    ring: "focus:ring-amber-500/50"
  },
  fuchsia: {
    accent: "fuchsia",
    bgGradient: "from-fuchsia-600 to-pink-700",
    text: "text-fuchsia-600 dark:text-fuchsia-400",
    textLight: "text-fuchsia-500",
    border: "border-fuchsia-500/20",
    borderFocus: "focus:border-fuchsia-500",
    bgHover: "hover:bg-fuchsia-500/10",
    bgLight: "bg-fuchsia-500/5",
    badge: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/20",
    btnBg: "bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 shadow-[0_0_15px_rgba(217,70,239,0.2)]",
    glow: "shadow-[0_0_30px_rgba(217,70,239,0.1)]",
    bullet: "bg-fuchsia-500",
    ring: "focus:ring-fuchsia-500/50"
  },
  indigo: {
    accent: "indigo",
    bgGradient: "from-indigo-600 to-violet-700",
    text: "text-indigo-600 dark:text-indigo-400",
    textLight: "text-indigo-500",
    border: "border-indigo-500/20",
    borderFocus: "focus:border-indigo-500",
    bgHover: "hover:bg-indigo-500/10",
    bgLight: "bg-indigo-500/5",
    badge: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
    btnBg: "bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 shadow-[0_0_15px_rgba(99,102,241,0.2)]",
    glow: "shadow-[0_0_30px_rgba(99,102,241,0.1)]",
    bullet: "bg-indigo-500",
    ring: "focus:ring-indigo-500/50"
  }
};

const defaultPillar = "sustainability";

export default function PillarDashboard({ pillar: propPillar }) {
  const { pillarId } = useParams();
  const location = useLocation();

  // 1. Resolve active pillar from prop, URL parameter, or query parameter fallback
  const queryParams = new URLSearchParams(location.search);
  const activePillarId = 
    propPillar || 
    pillarId || 
    queryParams.get("pillar") || 
    queryParams.get("region") || 
    defaultPillar;

  // Resolve config data based on resolved ID
  const data = pillarConfig[activePillarId] || pillarConfig[defaultPillar];
  const theme = themeMap[data.theme.accent] || themeMap.emerald;

  // 2. Local interactive states
  const [selectedCountryKey, setSelectedCountryKey] = useState("");
  const [openAccordions, setOpenAccordions] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFAQCategory, setActiveFAQCategory] = useState("All");

  // VDI Readiness Assessment tool states
  const [educationType, setEducationType] = useState("hplus");
  const [germanLevel, setGermanLevel] = useState("b2");
  const [dinCompliance, setDinCompliance] = useState("yes");
  const [experienceLevel, setExperienceLevel] = useState("3plus");
  const [readinessScore, setReadinessScore] = useState(null);

  // Reset country selector and readiness quiz on pillar change
  useEffect(() => {
    const countryKeys = Object.keys(data.countries || {});
    if (countryKeys.length > 0) {
      setSelectedCountryKey(countryKeys[0]);
    }
    setReadinessScore(null);
  }, [activePillarId, data.countries]);

  const activeCountry = data.countries[selectedCountryKey] || null;

  // Merge default tools and Notion synced tools
  const notionTools = (notionData || []).filter(item => item.pillar === activePillarId);
  const combinedTools = [...(data.tools || []), ...notionTools];

  // Accordion toggle handler
  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Calculate CV Readiness Score
  const calculateReadiness = () => {
    let score = 0;
    if (educationType === "hplus") score += 25;
    if (germanLevel === "b2" || germanLevel === "c1") score += 25;
    if (dinCompliance === "yes") score += 25;
    if (experienceLevel === "3plus") score += 25;
    setReadinessScore(score);
  };

  // Filter FAQs
  const faqCategories = ["All", ...new Set((data.faqs || []).map((faq) => faq.category))];
  const filteredFAQs = (data.faqs || []).filter((faq) => {
    const matchesCategory = activeFAQCategory === "All" || faq.category === activeFAQCategory;
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased pb-20 selection:bg-orange-500 selection:text-slate-900">
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="description" content={data.metaDesc} />
      </Helmet>

      {/* BACKGROUND GRAPHICS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-20"
          style={{ backgroundColor: data.theme.bgGlow }}
        />
        <div 
          className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-[140px] opacity-15"
          style={{ backgroundColor: data.theme.bgGlow }}
        />
      </div>

      {/* HERO SECTION */}
      <header className="relative pt-24 pb-16 border-b border-slate-800/80 z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border ${theme.badge}`}>
                  FTA Strategic Pillar Edition
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-xs text-slate-400 font-medium">Notion-Synced Verified Portal</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3">
                {data.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-400 font-medium max-w-3xl">
                {data.subtitle}
              </p>
            </div>
            
            {/* Quick stats indicator */}
            <div className="flex gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm self-start md:self-auto">
              <Globe className="h-10 w-10 text-orange-500 shrink-0" />
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">Region Focus</p>
                <p className="text-sm font-extrabold text-white mt-0.5">EU-India FTA Integration Corridor</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT */}
      <main className="container mx-auto px-6 max-w-7xl relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: CORE CORRIDOR AND COUNTRIES */}
        <section className="lg:col-span-2 space-y-12">
          
          {/* STATS MATRIX */}
          <div className="grid grid-cols-2 gap-4">
            {data.stats.map((stat, i) => (
              <div key={i} className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/70 hover:border-slate-700/60 transition-all duration-300">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">{stat.label}</p>
                <p className={`text-2xl md:text-3xl font-black ${theme.text}`}>{stat.value}</p>
                <p className="text-xs text-slate-500 mt-2 font-medium">{stat.desc}</p>
              </div>
            ))}
          </div>

          {/* DYNAMIC TRADE FIGURES GRAPHICAL PANEL */}
          {data.tradeFigures && (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-slate-800 shadow-xl backdrop-blur-md relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-black text-white flex items-center gap-2">
                    <TrendingUp className={`h-5 w-5 ${theme.iconColor}`} />
                    {data.tradeFigures.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">{data.tradeFigures.subtitle}</p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-orange-500/10 text-orange-400 px-2.5 py-1 rounded-full border border-orange-500/20">
                  Target Projections
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.tradeFigures.data.map((fig, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/40 border border-slate-850 hover:border-slate-800 transition-all">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-400 font-semibold">{fig.label}</span>
                      <span className="text-xs text-emerald-400 font-extrabold">{fig.growth}</span>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-2xl font-black text-white">{fig.value}</span>
                      <span className="text-[10px] text-slate-500 font-medium uppercase">{fig.unit}</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-3">
                      <div 
                        className={`h-full bg-gradient-to-r ${data.theme.colorClass} rounded-full`}
                        style={{ width: idx % 2 === 0 ? "72%" : "60%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DYNAMIC COUNTRY SELECTOR MATRIX */}
          {Object.keys(data.countries).length > 0 && (
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800/60 shadow-xl backdrop-blur-sm">
              <h2 className="text-xl md:text-2xl font-black text-white mb-6 flex items-center gap-3">
                <Building2 className={`h-6 w-6 ${theme.iconColor}`} />
                Active Bilateral Corridors
              </h2>

              {/* Tabs */}
              <div className="flex border-b border-slate-800 mb-6 gap-2 overflow-x-auto pb-1">
                {Object.keys(data.countries).map((key) => {
                  const country = data.countries[key];
                  const isActive = selectedCountryKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedCountryKey(key)}
                      className={`px-5 py-3 text-sm font-black transition-all border-b-2 flex items-center gap-2 -mb-[2px] shrink-0 ${
                        isActive 
                          ? `border-orange-500 text-white ${theme.bgLight}` 
                          : "border-transparent text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span className="text-lg">{country.flag}</span>
                      <span>{country.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Country Panel Content */}
              {activeCountry && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Capital Hub</p>
                      <p className="text-md font-extrabold text-white mt-1">{activeCountry.capital}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Strategic Focus</p>
                      <p className="text-md font-extrabold text-white mt-1">{activeCountry.focus}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bilateral Trade & Funding</p>
                      <p className="text-md font-extrabold text-white mt-1">{activeCountry.stats}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Primary Initiative</p>
                      <p className="text-md font-extrabold text-white mt-1">{activeCountry.highlight}</p>
                    </div>
                  </div>

                  {/* Ambassador section */}
                  {activeCountry.ambassador && (
                    <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col md:flex-row gap-4 items-start">
                      <div className="h-12 w-12 rounded-full bg-slate-850 flex items-center justify-center shrink-0 border border-slate-700/50 shadow-inner">
                        <Users className={`h-6 w-6 ${theme.iconColor}`} />
                      </div>
                      <div>
                        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3">
                          <h4 className="text-sm font-black text-white">{activeCountry.ambassador.name}</h4>
                          <span className="text-xs text-slate-500 font-semibold">{activeCountry.ambassador.role}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-1 font-medium">{activeCountry.ambassador.office}</p>
                        <blockquote className="mt-3 text-xs text-slate-350 border-l-2 border-orange-500 pl-3 italic font-medium leading-relaxed">
                          "{activeCountry.ambassador.highlight}"
                        </blockquote>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* DYNAMIC SUMMIT INITIATIVES ACCORDIONS */}
          {data.pillars && data.pillars.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl md:text-2xl font-black text-white flex items-center gap-3">
                <Shield className={`h-6 w-6 ${theme.iconColor}`} />
                Strategic FTA Integration Pillars
              </h2>
              <div className="space-y-3">
                {data.pillars.map((pillar) => {
                  const isOpen = !!openAccordions[pillar.id];
                  return (
                    <div 
                      key={pillar.id}
                      className="rounded-2xl border border-slate-800 bg-slate-900/20 overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleAccordion(pillar.id)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-900/40 transition-colors"
                      >
                        <span className="font-extrabold text-sm md:text-base text-white">{pillar.title}</span>
                        {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-5 border-t border-slate-800/60 pt-4 bg-slate-950/20 space-y-3">
                          {pillar.details.map((detail, idx) => (
                            <div key={idx} className="flex gap-3 items-start">
                               <span className={`h-1.5 w-1.5 rounded-full ${theme.bullet} shrink-0 mt-2`} />
                              <p className="text-xs md:text-sm text-slate-350 leading-relaxed font-medium">{detail}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* MARKET OPPORTUNITIES & EXPECTATIONS TABLE */}
          {data.marketNeeds && (
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800/60 shadow-xl backdrop-blur-sm">
              <h2 className="text-xl font-black text-white mb-6 flex items-center gap-3">
                <ClipboardList className={`h-6 w-6 ${theme.iconColor}`} />
                Bilateral Market Opportunities & Client Expectations
              </h2>
              
              <div className="space-y-4">
                {data.marketNeeds.map((need, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-950/60 border border-slate-850 hover:border-slate-800 transition-all">
                    <div className="flex justify-between items-center mb-3">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 ${theme.text}`}>
                        {need.industry}
                      </span>
                      <span className="text-xs text-slate-500 font-bold">Opportunity</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">SME Offering / Supply Profile</p>
                        <p className="text-xs text-slate-300 font-medium leading-relaxed mt-1">{need.offering}</p>
                      </div>
                      <div className="border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-4">
                        <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest">Target Client expectation ({need.target})</p>
                        <p className="text-xs text-slate-300 font-medium leading-relaxed mt-1">{need.expectation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VDI-XPAND ALLIANCE & MOBILITY INTEGRATION (EXCLUSIVE TO PEOPLE PILLAR) */}
          {activePillarId === "people" && data.vdiXpand && (
            <div className="p-8 rounded-3xl bg-slate-900/65 border border-fuchsia-500/30 shadow-[0_0_35px_rgba(217,70,239,0.1)] relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-fuchsia-500/20 text-fuchsia-400 px-3 py-1 rounded-full border border-fuchsia-500/30">
                    Bilateral Professional Alliance
                  </span>
                  <h2 className="text-2xl font-black text-white mt-3 flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-fuchsia-400" />
                    {data.vdiXpand.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Coordinated with {data.vdiXpand.partner}</p>
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium mb-8">
                {data.vdiXpand.desc}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* EXPECTATIONS */}
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
                  <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-fuchsia-400" />
                    Quality & ISO Standards
                  </h3>
                  <ul className="space-y-3">
                    {data.vdiXpand.qualityStandards.map((std, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-350 block mb-0.5">{std.standard}</strong>
                        <span className="text-slate-400 leading-relaxed font-medium">{std.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PATHWAY */}
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
                  <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-fuchsia-400" />
                    Fast-Track Mobility
                  </h3>
                  <ul className="space-y-3">
                    {data.vdiXpand.relocationSteps.map((step, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-350 block mb-0.5">{step.step}</strong>
                        <span className="text-slate-400 leading-relaxed font-medium">{step.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* COACHING */}
                <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-850">
                  <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-fuchsia-400" />
                    Coaching Programs
                  </h3>
                  <ul className="space-y-3">
                    {data.vdiXpand.coachingBenefits.map((bn, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-350 block mb-0.5">{bn.benefit}</strong>
                        <span className="text-slate-400 leading-relaxed font-medium">{bn.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* INTERACTIVE ALIGNMENT TOOL */}
              <div className="p-6 rounded-2xl bg-slate-950/80 border border-fuchsia-500/20 mb-8">
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-fuchsia-400" />
                  German Market & CV Readiness Assessment
                </h3>
                <p className="text-xs text-slate-400 mb-4 font-medium">Verify your profile compatibility for fast-track immigration and VDI coaching eligibility.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {/* Education */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Degree Status (Anabin)</label>
                    <select 
                      value={educationType}
                      onChange={(e) => setEducationType(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs font-medium text-slate-200 outline-none focus:border-fuchsia-500"
                    >
                      <option value="hplus">H+ Recognized Institution (Accredited)</option>
                      <option value="hminus">H- or In Review (Requires ZAB Evaluation)</option>
                    </select>
                  </div>

                  {/* German Level */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">German Language Proficiency</label>
                    <select 
                      value={germanLevel}
                      onChange={(e) => setGermanLevel(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs font-medium text-slate-200 outline-none focus:border-fuchsia-500"
                    >
                      <option value="c1">C1/C2 (Fluent Business / Technical)</option>
                      <option value="b2">B2 (Upper Intermediate - Standard expectation)</option>
                      <option value="b1">B1 (Intermediate)</option>
                      <option value="a1">A1/A2 or English-Only</option>
                    </select>
                  </div>

                  {/* ISO/DIN Standards */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DIN/ISO standards exposure</label>
                    <select 
                      value={dinCompliance}
                      onChange={(e) => setDinCompliance(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs font-medium text-slate-200 outline-none focus:border-fuchsia-500"
                    >
                      <option value="yes">DIN Norms or ISO 9001 experienced</option>
                      <option value="no">None or only local standards exposure</option>
                    </select>
                  </div>

                  {/* Experience */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bilateral Industry Experience</label>
                    <select 
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 px-3 text-xs font-medium text-slate-200 outline-none focus:border-fuchsia-500"
                    >
                      <option value="3plus">3+ Years in STEM / Engineering role</option>
                      <option value="under3">Under 3 Years</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <button 
                    onClick={calculateReadiness}
                    className="w-full sm:w-auto bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-md hover:shadow-fuchsia-500/20 transition-all"
                  >
                    Assess Compliance Status
                  </button>

                  {readinessScore !== null && (
                    <div className="flex items-center gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                      <div className="text-right">
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Readiness Score</p>
                        <p className="text-sm font-black text-white">{readinessScore}% Compliance</p>
                      </div>
                      <div className="w-24 bg-slate-800 h-2 rounded-full overflow-hidden shrink-0">
                        <div 
                          className={`h-full ${
                            readinessScore >= 75 ? "bg-emerald-500 animate-pulse" : readinessScore >= 50 ? "bg-amber-500" : "bg-red-500"
                          }`} 
                          style={{ width: `${readinessScore}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {readinessScore !== null && (
                  <div className="mt-5 p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-medium animate-fadeIn leading-relaxed text-slate-300">
                    {readinessScore === 100 && (
                      <p>✨ <strong>Gold Standard Profile:</strong> Your credentials, language parameters, and standards exposure match the ideal German engineering intake. You are fully eligible for fast-track visa processing under the Skilled Immigration Act. We recommend submitting your CV directly to German hiring portals.</p>
                    )}
                    {readinessScore === 75 && (
                      <p>✅ <strong>High Compatibility:</strong> You have solid core parameters. To secure immediate consideration from German engineering firms, we recommend joining the <strong>VDI-Xpand CV Alignment Workshop</strong> to polish your resume structure ('Lebenslauf') and document DIN norms familiarity.</p>
                    )}
                    {readinessScore === 50 && (
                      <p>⚠️ <strong>Moderate Alignment:</strong> You are on the right track. We recommend initiating your Anabin accreditation evaluation immediately and scheduling an advising slot with a VDI mentor to bridge standard differences.</p>
                    )}
                    {readinessScore <= 25 && (
                      <p>💡 <strong>Early Stage Planning:</strong> We highly recommend scheduling an initial consultation with VDI-Xpand advisors to determine the ideal language training centers and DIN certification credentials needed to qualify.</p>
                    )}
                  </div>
                )}
              </div>

              <div className="text-center">
                <a 
                  href={data.vdiXpand.ctaLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-950 border border-fuchsia-500/30 text-fuchsia-400 hover:text-white hover:bg-fuchsia-500 hover:border-fuchsia-500 text-xs font-black px-8 py-3.5 rounded-full transition-all tracking-wider uppercase shadow-[0_0_15px_rgba(217,70,239,0.1)]"
                >
                  Join VDI-Xpand Mentoring Program
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}

          {/* DYNAMIC CASE STUDY & TESTIMONIALS */}
          {data.testimonials && (
            <div className="space-y-4">
              <h2 className="text-xl font-black text-white flex items-center gap-3">
                <Users className={`h-6 w-6 ${theme.iconColor}`} />
                Bilateral Corridor Case Studies
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.testimonials.map((test, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 relative flex flex-col justify-between">
                    <span className="text-4xl text-orange-500/20 font-serif absolute top-3 left-4">“</span>
                    <blockquote className="text-xs md:text-sm text-slate-300 font-medium italic relative z-10 pl-2 leading-relaxed">
                      {test.text}
                    </blockquote>
                    
                    <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-850">
                      <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${data.theme.colorClass} flex items-center justify-center text-white text-xs font-black shadow-md`}>
                        {test.avatarLetter}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-white">{test.name}</h4>
                        <p className="text-[10px] text-slate-500 font-semibold">{test.role}, <span className="text-slate-400">{test.company}</span></p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </section>

        {/* RIGHT COLUMN: SEARCH, TOOLS, REGULATORY BARRIERS */}
        <aside className="space-y-10">

          {/* NOTION DIRECTORY & INTEGRATIONS PANEL */}
          <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800/60 shadow-xl backdrop-blur-sm relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-10`} style={{ backgroundColor: data.theme.bgGlow }} />
            
            <h2 className="text-lg md:text-xl font-black text-white mb-2 flex items-center gap-2.5">
              <Zap className="h-5 w-5 text-orange-500" />
              Official Feeds & Tools
            </h2>
            <p className="text-xs text-slate-400 mb-6 font-medium">Bilateral data streams registered from official portals</p>

            <div className="space-y-4">
              {combinedTools.map((tool, i) => (
                <a
                  key={i}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/60 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[9px] font-black tracking-wider uppercase text-slate-500 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded-full">{tool.category}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-sm font-black text-white group-hover:text-orange-500 transition-colors flex items-center gap-2">
                    {tool.name || tool.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-medium">
                    {tool.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>

          {/* GOVERNMENT SCHEMES & POLICIES BADGED BLOCK */}
          {data.policies && (
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-850 shadow-xl">
              <h2 className="text-lg font-black text-white mb-4 flex items-center gap-2">
                <Scale className="h-5 w-5 text-orange-500" />
                Active Policies & Treaties
              </h2>
              <div className="space-y-4">
                {data.policies.map((pol, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-950/40 border border-slate-850 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-[9px] font-black uppercase text-slate-400 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded-full`}>
                        {pol.category}
                      </span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        pol.status.includes("Active") ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      }`}>
                        {pol.status}
                      </span>
                    </div>
                    <h4 className="text-xs font-black text-white mt-1">{pol.title}</h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">{pol.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CHALLENGES MATRIX */}
          {data.challenges && data.challenges.length > 0 && (
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-850 shadow-xl">
              <h2 className="text-lg font-black text-white mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-500" />
                Regulatory Solver Matrix
              </h2>
              <div className="space-y-4">
                {data.challenges.map((challenge, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-950/40 border border-slate-850 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black text-white">{challenge.title}</h4>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{challenge.country}</span>
                    </div>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed">{challenge.description}</p>
                    <div className="pt-2 border-t border-slate-850/60 mt-1 flex gap-2">
                      <span className={`text-[10px] font-black uppercase text-orange-500 shrink-0 mt-0.5`}>Solution:</span>
                      <p className="text-xs text-slate-300 font-medium leading-relaxed">{challenge.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </aside>

      </main>

      {/* FAQs SECTION */}
      {data.faqs && data.faqs.length > 0 && (
        <section className="container mx-auto px-6 max-w-7xl mt-20 relative z-10">
          <div className="p-8 rounded-3xl bg-slate-900/30 border border-slate-800/60 shadow-2xl backdrop-blur-md">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white flex items-center gap-3">
                  <HelpCircle className={`h-7 w-7 ${theme.iconColor}`} />
                  Corridor FAQs & Information
                </h2>
                <p className="text-xs md:text-sm text-slate-400 mt-1 font-medium">Find instant answers to trade compliance, visa policies, and startup sandboxes</p>
              </div>

              {/* Search bar */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search FAQ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full bg-slate-950/80 border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-xs font-medium text-slate-200 placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors`}
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            {faqCategories.length > 2 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {faqCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFAQCategory(cat)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-black border transition-all ${
                      activeFAQCategory === cat
                        ? "bg-orange-500 text-white border-orange-500 shadow-md"
                        : "bg-slate-950/40 text-slate-400 border-slate-800/80 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {/* FAQ List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredFAQs.map((faq, i) => (
                <div key={i} className="p-5 rounded-2xl bg-slate-950/50 border border-slate-850 hover:border-slate-800 transition-all duration-300">
                  <span className="text-[10px] font-black uppercase text-orange-500 tracking-wider mb-2 block">{faq.category}</span>
                  <h3 className="text-sm font-black text-white mb-2 leading-snug">{faq.question}</h3>
                  <p className="text-xs text-slate-350 leading-relaxed font-medium">{faq.answer}</p>
                </div>
              ))}
              {filteredFAQs.length === 0 && (
                <div className="col-span-full py-8 text-center text-slate-500 font-medium text-xs">
                  No FAQs matching your filters or search query.
                </div>
              )}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
