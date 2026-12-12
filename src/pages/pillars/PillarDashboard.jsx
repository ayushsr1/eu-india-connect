import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { pillarConfig } from "../../utils/pillarConfig";
import notionData from "../../content/notionData.json";
import SEO from "../../components/common/SEO";
import carousel1 from "../../assets/images/carousel_1.webp";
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
    border: "border-emerald-500/20 dark:border-emerald-500/10",
    borderActive: "border-emerald-500 dark:border-emerald-400",
    borderFocus: "focus:border-emerald-500",
    bgHover: "hover:bg-emerald-500/5 dark:hover:bg-emerald-500/10",
    bgLight: "bg-emerald-500/5 dark:bg-emerald-500/10",
    badge: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-400/20",
    btnBg: "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-[0_4px_14px_0_rgba(16,185,129,0.3)] hover:shadow-[0_6px_20px_0_rgba(16,185,129,0.4)]",
    glow: "shadow-[0_0_40px_rgba(16,185,129,0.15)]",
    bullet: "bg-emerald-500 dark:bg-emerald-400",
    ring: "focus:ring-emerald-500/40",
    iconBg: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
    iconColor: "text-emerald-500 dark:text-emerald-400",
    cardHover: "hover:shadow-[0_0_30px_rgba(16,185,129,0.12)] hover:border-emerald-500/30 dark:hover:border-emerald-400/30",
    progressBar: "from-emerald-500 to-teal-500",
    radialGauge: "text-emerald-500 dark:text-emerald-400"
  },
  cyan: {
    accent: "cyan",
    bgGradient: "from-cyan-600 to-blue-700",
    text: "text-cyan-600 dark:text-cyan-400",
    textLight: "text-cyan-500",
    border: "border-cyan-500/20 dark:border-cyan-500/10",
    borderActive: "border-cyan-500 dark:border-cyan-400",
    borderFocus: "focus:border-cyan-500",
    bgHover: "hover:bg-cyan-500/5 dark:hover:bg-cyan-500/10",
    bgLight: "bg-cyan-500/5 dark:bg-cyan-500/10",
    badge: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20 dark:border-cyan-400/20",
    btnBg: "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-[0_4px_14px_0_rgba(6,182,212,0.3)] hover:shadow-[0_6px_20px_0_rgba(6,182,212,0.4)]",
    glow: "shadow-[0_0_40px_rgba(6,182,212,0.15)]",
    bullet: "bg-cyan-500 dark:bg-cyan-400",
    ring: "focus:ring-cyan-500/40",
    iconBg: "bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400",
    iconColor: "text-cyan-500 dark:text-cyan-400",
    cardHover: "hover:shadow-[0_0_30px_rgba(6,182,212,0.12)] hover:border-cyan-500/30 dark:hover:border-cyan-400/30",
    progressBar: "from-cyan-500 to-blue-500",
    radialGauge: "text-cyan-500 dark:text-cyan-400"
  },
  amber: {
    accent: "amber",
    bgGradient: "from-amber-600 to-orange-700",
    text: "text-amber-600 dark:text-amber-400",
    textLight: "text-amber-500",
    border: "border-amber-500/20 dark:border-amber-500/10",
    borderActive: "border-amber-500 dark:border-amber-400",
    borderFocus: "focus:border-amber-500",
    bgHover: "hover:bg-amber-500/5 dark:hover:bg-amber-500/10",
    bgLight: "bg-amber-500/5 dark:bg-amber-500/10",
    badge: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20 dark:border-amber-400/20",
    btnBg: "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-[0_4px_14px_0_rgba(245,158,11,0.3)] hover:shadow-[0_6px_20px_0_rgba(245,158,11,0.4)]",
    glow: "shadow-[0_0_40px_rgba(245,158,11,0.15)]",
    bullet: "bg-amber-500 dark:bg-amber-400",
    ring: "focus:ring-amber-500/40",
    iconBg: "bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400",
    iconColor: "text-amber-500 dark:text-amber-400",
    cardHover: "hover:shadow-[0_0_30px_rgba(245,158,11,0.12)] hover:border-amber-500/30 dark:hover:border-amber-400/30",
    progressBar: "from-amber-500 to-orange-500",
    radialGauge: "text-amber-500 dark:text-amber-400"
  },
  fuchsia: {
    accent: "fuchsia",
    bgGradient: "from-fuchsia-600 to-pink-700",
    text: "text-fuchsia-600 dark:text-fuchsia-400",
    textLight: "text-fuchsia-500",
    border: "border-fuchsia-500/20 dark:border-fuchsia-500/10",
    borderActive: "border-fuchsia-500 dark:border-fuchsia-400",
    borderFocus: "focus:border-fuchsia-500",
    bgHover: "hover:bg-fuchsia-500/5 dark:hover:bg-fuchsia-500/10",
    bgLight: "bg-fuchsia-500/5 dark:bg-fuchsia-500/10",
    badge: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-400 border-fuchsia-500/20 dark:border-fuchsia-400/20",
    btnBg: "bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 text-white shadow-[0_4px_14px_0_rgba(217,70,239,0.3)] hover:shadow-[0_6px_20px_0_rgba(217,70,239,0.4)]",
    glow: "shadow-[0_0_40px_rgba(217,70,239,0.15)]",
    bullet: "bg-fuchsia-500 dark:bg-fuchsia-400",
    ring: "focus:ring-fuchsia-500/40",
    iconBg: "bg-fuchsia-500/10 dark:bg-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400",
    iconColor: "text-fuchsia-500 dark:text-fuchsia-400",
    cardHover: "hover:shadow-[0_0_30px_rgba(217,70,239,0.12)] hover:border-fuchsia-500/30 dark:hover:border-fuchsia-400/30",
    progressBar: "from-fuchsia-500 to-pink-500",
    radialGauge: "text-fuchsia-500 dark:text-fuchsia-400"
  },
  indigo: {
    accent: "indigo",
    bgGradient: "from-indigo-600 to-violet-700",
    text: "text-indigo-600 dark:text-indigo-400",
    textLight: "text-indigo-500",
    border: "border-indigo-500/20 dark:border-indigo-500/10",
    borderActive: "border-indigo-500 dark:border-indigo-400",
    borderFocus: "focus:border-indigo-500",
    bgHover: "hover:bg-indigo-500/5 dark:hover:bg-indigo-500/10",
    bgLight: "bg-indigo-500/5 dark:bg-indigo-500/10",
    badge: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20 dark:border-indigo-400/20",
    btnBg: "bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white shadow-[0_4px_14px_0_rgba(99,102,241,0.3)] hover:shadow-[0_6px_20px_0_rgba(99,102,241,0.4)]",
    glow: "shadow-[0_0_40px_rgba(99,102,241,0.15)]",
    bullet: "bg-indigo-500 dark:bg-indigo-400",
    ring: "focus:ring-indigo-500/40",
    iconBg: "bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400",
    iconColor: "text-indigo-500 dark:text-indigo-400",
    cardHover: "hover:shadow-[0_0_30px_rgba(99,102,241,0.12)] hover:border-indigo-500/30 dark:hover:border-indigo-400/30",
    progressBar: "from-indigo-500 to-violet-500",
    radialGauge: "text-indigo-500 dark:text-indigo-400"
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
      // The selected country must follow the active pillar's available data.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedCountryKey(countryKeys[0]);
    }
    setReadinessScore(null);
  }, [activePillarId, data.countries]);

  const activeCountry = data.countries[selectedCountryKey] || null;

  // Merge default tools and Notion synced tools

  const notionTools = (notionData || []).filter(item => item.pillar === activePillarId);
  const rawCombined = [...(data.tools || []), ...notionTools];

  // Deduplicate based on title/name (case-insensitive) or URL
  const combinedTools = Array.from(
    new Map(
      rawCombined.map(tool => {
        const key = (tool.title || tool.name || tool.url || '').trim().toLowerCase();
        return [key, tool];
      })
    ).values()
  );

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
    <div className="min-h-screen bg-surface dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased pb-20 selection:bg-orange-500 selection:text-slate-900 pt-12">
      <SEO
        title="EU-India Sustainability, Green Hydrogen & Clean Tech"
        description="Explore EU-India green partnerships. Track renewable energy transitions, climate policy alignments, circular economy frameworks, and clean-tech corridors"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href={carousel1} fetchPriority="high" />
      </SEO>

      {/* BACKGROUND GRAPHICS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full blur-[180px] opacity-15 dark:opacity-25 transition-all duration-1000"
          style={{ backgroundColor: data.theme.bgGlow }}
        />
        <div 
          className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-[160px] opacity-10 dark:opacity-20 transition-all duration-1000"
          style={{ backgroundColor: data.theme.bgGlow }}
        />
      </div>

      {/* HERO SECTION */}
      <header className="relative pt-16 pb-20 overflow-hidden z-10">
        {/* Background Dot pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none opacity-60" />
        
        <div className="container mx-auto px-6 max-w-7xl relative">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all animate-pulse duration-1000 ${theme.badge}`}>
                  FTA Strategic Pillar Edition
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-ping" />
                <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Verified Portal
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                {data.title.split(" & ").map((part, idx) => (
                  <span key={idx} className={idx === 1 ? `text-transparent bg-clip-text bg-gradient-to-r ${data.theme.colorClass}` : ""}>
                    {idx === 1 ? ` & ${part}` : part}
                  </span>
                ))}
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-2xl">
                {data.subtitle}
              </p>
            </div>
            
            {/* Quick stats indicator (Region Focus Widget) */}
            <div className="relative group overflow-hidden rounded-3xl bg-slate-900/90 dark:bg-slate-900/90 text-white p-6 border border-slate-800 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md max-w-md shrink-0 transition-all duration-300 hover:border-slate-700">
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-orange-500/15 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-24 h-24 bg-blue-600/15 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex gap-4 relative z-10">
                <div className="relative h-12 w-12 rounded-2xl bg-slate-800/80 flex items-center justify-center border border-slate-700 shrink-0">
                  <Globe className="h-6 w-6 text-orange-500 animate-[spin_8s_linear_infinite]" />
                  <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-900 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Region Focus</p>
                    <span className="text-[9px] bg-orange-500/20 text-orange-400 border border-orange-500/30 px-1.5 py-0.2 rounded font-black">Schengen Active</span>
                  </div>
                  <p className="text-base font-extrabold text-white mt-1">
                    EU-India FTA Integration Corridor
                  </p>
                  
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
                    <div>
                      <span className="font-bold text-slate-500 uppercase block tracking-wider">Gateway Status</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="h-3 w-3 inline" /> Live Connection
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-slate-500 uppercase block tracking-wider">Summit Mandate</span>
                      <span className="text-white font-bold mt-0.5 block">2026 Directives</span>
                    </div>
                  </div>
                </div>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.stats.map((stat, i) => (
              <div 
                key={i} 
                className={`p-6 rounded-2xl bg-white/70 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md transition-all duration-300 ${theme.cardHover} group hover:-translate-y-1 shadow-sm hover:shadow-md`}
              >
                <div className="flex justify-between items-start">
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-extrabold mb-1">{stat.label}</p>
                  <span className={`h-1.5 w-1.5 rounded-full ${theme.bullet} opacity-40 group-hover:opacity-100 transition-opacity`} />
                </div>
                <p className={`text-2xl md:text-3xl font-black tracking-tight ${theme.text} mt-1`}>{stat.value}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-semibold leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>

          {/* DYNAMIC TRADE FIGURES GRAPHICAL PANEL */}
          {data.tradeFigures && (
            <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className={`h-5 w-5 ${theme.iconColor}`} />
                    {data.tradeFigures.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">{data.tradeFigures.subtitle}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest bg-orange-500/10 text-orange-600 dark:text-orange-400 px-3 py-1 rounded-full border border-orange-500/20 w-fit">
                  Target Projections
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.tradeFigures.data.map((fig, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 group hover:shadow-sm"
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-700 dark:text-slate-400 font-extrabold">{fig.label}</span>
                      <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1 animate-pulse">
                        {fig.growth}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">{fig.value}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">{fig.unit}</span>
                    </div>
                    
                    {/* Glass-themed Track */}
                    <div className="w-full bg-slate-100 dark:bg-slate-950/60 p-[3px] border border-slate-200/50 dark:border-slate-800/80 h-3 rounded-full overflow-hidden mt-4 shadow-inner">
                      <div 
                        className={`h-full bg-gradient-to-r ${theme.progressBar || data.theme.colorClass} rounded-full transition-all duration-1000 ease-out`}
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
            <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 shadow-xl backdrop-blur-sm">
              <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <Building2 className={`h-6 w-6 ${theme.iconColor}`} />
                Active Bilateral Corridors
              </h2>

              {/* Tabs styled as high-fidelity pills inside a container */}
              <div className="flex border border-slate-200/60 dark:border-slate-800/80 bg-slate-100/70 dark:bg-slate-900/70 p-1.5 rounded-2xl mb-8 gap-2 overflow-x-auto pb-1.5 max-w-full">
                {Object.keys(data.countries).map((key) => {
                  const country = data.countries[key];
                  const isActive = selectedCountryKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedCountryKey(key)}
                      className={`px-5 py-2.5 text-xs md:text-sm font-black transition-all rounded-xl flex items-center gap-2.5 shrink-0 ${
                        isActive 
                          ? `bg-white dark:bg-slate-950 text-slate-950 dark:text-white shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-slate-200/80 dark:border-slate-800/80 ${theme.text}` 
                          : "border border-transparent text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      <span className="text-lg filter drop-shadow-sm">{country.flag}</span>
                      <span>{country.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Country Panel Content */}
              {activeCountry && (
                <div className="space-y-8 animate-[fadeIn_0.4s_ease-out]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-1 bg-white/40 dark:bg-slate-900/20 rounded-2xl">
                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all duration-300">
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Capital Hub</p>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white mt-1 flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${theme.bullet}`} />
                        {activeCountry.capital}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all duration-300">
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Strategic Focus</p>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white mt-1">{activeCountry.focus}</p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all duration-300">
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Bilateral Trade & Funding</p>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white mt-1 text-orange-500 dark:text-orange-400">{activeCountry.stats}</p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 transition-all duration-300">
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Primary Initiative</p>
                      <p className="text-base font-extrabold text-slate-900 dark:text-white mt-1">{activeCountry.highlight}</p>
                    </div>
                  </div>

                  {/* Ambassador section - styled like a premium desk bubble with left border accent trims */}
                  {activeCountry.ambassador && (
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white dark:from-slate-950/40 dark:to-slate-900/30 border border-slate-200 dark:border-slate-800/80 shadow-inner flex flex-col md:flex-row gap-5 items-start relative overflow-hidden border-l-4 border-l-orange-500 dark:border-l-orange-400">
                      <div className="absolute top-0 right-0 text-[120px] text-slate-200/25 dark:text-slate-800/10 font-serif leading-none select-none pointer-events-none -mt-4 -mr-4">“</div>
                      <div className={`h-12 w-12 rounded-xl ${theme.iconBg} flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-800/50 shadow-[0_2px_10px_rgba(0,0,0,0.05)]`}>
                        <Users className={`h-6 w-6 ${theme.iconColor}`} />
                      </div>
                      <div className="relative z-10 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <h4 className="text-sm font-black text-slate-900 dark:text-white">{activeCountry.ambassador.name}</h4>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 px-2 py-0.5 rounded">{activeCountry.ambassador.role}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 font-bold">{activeCountry.ambassador.office}</p>
                        <blockquote className="mt-4 text-xs md:text-sm text-slate-700 dark:text-slate-300 italic font-medium leading-relaxed border-l-2 border-slate-200 dark:border-slate-800 pl-4">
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
              <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <Shield className={`h-6 w-6 ${theme.iconColor}`} />
                Strategic FTA Integration Pillars
              </h2>
              <div className="space-y-3">
                {data.pillars.map((pillar) => {
                  const isOpen = !!openAccordions[pillar.id];
                  return (
                    <div 
                      key={pillar.id}
                      className={`rounded-2xl border bg-white dark:bg-slate-900/20 overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md ${isOpen ? `border-slate-300 dark:border-slate-700 ring-1 ${theme.ring}` : "border-slate-200 dark:border-slate-800"}`}
                    >
                      <button
                        onClick={() => toggleAccordion(pillar.id)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-all text-slate-900 dark:text-white"
                      >
                        <span className="font-extrabold text-sm md:text-base">{pillar.title}</span>
                        <div className={`p-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 transition-all duration-300 ${isOpen ? "rotate-180 bg-orange-500/10 text-orange-500 dark:text-orange-400" : ""}`}>
                          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </div>
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-6 border-t border-slate-100 dark:border-slate-800/80 pt-5 bg-slate-50/40 dark:bg-slate-950/20 space-y-4">
                          {pillar.details.map((detail, idx) => (
                            <div key={idx} className="flex gap-3.5 items-start">
                              <div className={`h-5 w-5 rounded-full ${theme.iconBg} flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/30`}>
                                <CheckCircle2 className={`h-3 w-3 ${theme.iconColor}`} />
                              </div>
                              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">{detail}</p>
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
            <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 shadow-xl backdrop-blur-sm">
              <h2 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <ClipboardList className={`h-6 w-6 ${theme.iconColor}`} />
                Bilateral Market Opportunities & Client Expectations
              </h2>
              
              <div className="space-y-6">
                {data.marketNeeds.map((need, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 rounded-2xl bg-gradient-to-br from-slate-50 to-white dark:from-slate-950/60 dark:to-slate-900/30 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${theme.text}`}>
                        {need.industry}
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded">Registry Opportunity</span>
                    </div>
                    
                    {/* Visual Connector Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-7 items-center gap-4">
                      {/* Left: SME Offering */}
                      <div className="lg:col-span-3 space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SME Offering / Supply Profile</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed mt-1">{need.offering}</p>
                      </div>
                      
                      {/* Center: Connector indicator */}
                      <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-1.5 py-2">
                        <div className="h-[1px] w-8 lg:h-8 lg:w-[1px] bg-slate-200 dark:bg-slate-800" />
                        <div className={`p-1.5 rounded-full ${theme.iconBg} border ${theme.border} shrink-0 shadow-sm`}>
                          <ArrowRight className={`h-3 w-3 transform rotate-90 lg:rotate-0 ${theme.iconColor}`} />
                        </div>
                        <div className="h-[1px] w-8 lg:h-8 lg:w-[1px] bg-slate-200 dark:bg-slate-800" />
                      </div>
                      
                      {/* Right: Target expectation */}
                      <div className="lg:col-span-3 space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Client Expectation ({need.target})</p>
                        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed mt-1">{need.expectation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VDI-XPAND ALLIANCE & MOBILITY INTEGRATION (EXCLUSIVE TO PEOPLE PILLAR) */}
          {activePillarId === "people" && data.vdiXpand && (
            <div className="p-8 rounded-3xl bg-white/95 dark:bg-slate-900/65 border border-fuchsia-500/20 dark:border-fuchsia-500/30 shadow-xl dark:shadow-[0_0_35px_rgba(217,70,239,0.15)] relative overflow-hidden backdrop-blur-md">
              <div className="absolute top-0 right-0 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 relative z-10">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest bg-fuchsia-500/10 dark:bg-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 px-3 py-1 rounded-full border border-fuchsia-500/20 dark:border-fuchsia-500/30">
                    Bilateral Professional Alliance
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-3 flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-fuchsia-600 dark:text-fuchsia-400" />
                    {data.vdiXpand.title}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">Coordinated with {data.vdiXpand.partner}</p>
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold mb-8 relative z-10">
                {data.vdiXpand.desc}
              </p>

              {/* Grid of 3 blocks */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 relative z-10">
                {/* EXPECTATIONS */}
                <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:shadow-sm transition-all duration-300">
                  <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <Award className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
                    Quality & ISO Standards
                  </h3>
                  <ul className="space-y-4">
                    {data.vdiXpand.qualityStandards.map((std, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-800 dark:text-slate-300 block mb-1 font-bold">{std.standard}</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">{std.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* PATHWAY */}
                <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:shadow-sm transition-all duration-300">
                  <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <Briefcase className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
                    Fast-Track Mobility
                  </h3>
                  <ul className="space-y-4">
                    {data.vdiXpand.relocationSteps.map((step, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-800 dark:text-slate-300 block mb-1 font-bold">{step.step}</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">{step.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* COACHING */}
                <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 hover:shadow-sm transition-all duration-300">
                  <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                    <Users className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
                    Coaching Programs
                  </h3>
                  <ul className="space-y-4">
                    {data.vdiXpand.coachingBenefits.map((bn, i) => (
                      <li key={i} className="text-xs">
                        <strong className="text-slate-800 dark:text-slate-300 block mb-1 font-bold">{bn.benefit}</strong>
                        <span className="text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">{bn.description}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* INTERACTIVE ALIGNMENT TOOL */}
              <div className="p-6 md:p-8 rounded-2xl bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200 dark:border-fuchsia-500/20 mb-8 relative z-10 shadow-inner">
                <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-4.5 w-4.5 text-fuchsia-600 dark:text-fuchsia-400" />
                  German Market & CV Readiness Assessment
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-semibold">Verify your profile compatibility for fast-track immigration and VDI coaching eligibility.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  {/* Education */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Degree Status (Anabin)</label>
                    <select 
                      value={educationType}
                      onChange={(e) => setEducationType(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-fuchsia-500/30 focus:border-fuchsia-500 transition-all cursor-pointer"
                    >
                      <option value="hplus">H+ Recognized Institution (Accredited)</option>
                      <option value="hminus">H- or In Review (Requires ZAB Evaluation)</option>
                    </select>
                  </div>

                  {/* German Level */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">German Language Proficiency</label>
                    <select 
                      value={germanLevel}
                      onChange={(e) => setGermanLevel(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-fuchsia-500/30 focus:border-fuchsia-500 transition-all cursor-pointer"
                    >
                      <option value="c1">C1/C2 (Fluent Business / Technical)</option>
                      <option value="b2">B2 (Upper Intermediate - Standard expectation)</option>
                      <option value="b1">B1 (Intermediate)</option>
                      <option value="a1">A1/A2 or English-Only</option>
                    </select>
                  </div>

                  {/* ISO/DIN Standards */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">DIN/ISO Standards Exposure</label>
                    <select 
                      value={dinCompliance}
                      onChange={(e) => setDinCompliance(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-fuchsia-500/30 focus:border-fuchsia-500 transition-all cursor-pointer"
                    >
                      <option value="yes">DIN Norms or ISO 9001 experienced</option>
                      <option value="no">None or only local standards exposure</option>
                    </select>
                  </div>

                  {/* Experience */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bilateral Industry Experience</label>
                    <select 
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-fuchsia-500/30 focus:border-fuchsia-500 transition-all cursor-pointer"
                    >
                      <option value="3plus">3+ Years in STEM / Engineering role</option>
                      <option value="under3">Under 3 Years</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-5 items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button 
                    onClick={calculateReadiness}
                    className="w-full sm:w-auto bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-lg hover:shadow-fuchsia-500/20 active:translate-y-px transition-all uppercase tracking-wider shrink-0"
                  >
                    Assess Compliance Status
                  </button>

                  {readinessScore !== null && (
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-widest">Evaluation</p>
                        <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full inline-block mt-0.5 ${
                          readinessScore === 100 
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                            : readinessScore === 75
                            ? "bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20"
                            : readinessScore === 50
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                            : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                        }`}>
                          {readinessScore === 100 && "Gold Standard"}
                          {readinessScore === 75 && "High Readiness"}
                          {readinessScore === 50 && "Moderate Alignment"}
                          {readinessScore <= 25 && "Early Stage"}
                        </span>
                      </div>
                      
                      {/* Segmented Meter Indicator */}
                      <div className="flex gap-1.5 w-32 shrink-0">
                        {[25, 50, 75, 100].map((stepValue) => {
                          const isLit = readinessScore >= stepValue;
                          let litColor = "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.5)]";
                          if (readinessScore >= 75) {
                            litColor = "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]";
                          } else if (readinessScore >= 50) {
                            litColor = "bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]";
                          }
                          return (
                            <div 
                              key={stepValue}
                              className={`h-3 rounded-full flex-1 transition-all duration-500 ${isLit ? litColor : "bg-slate-200 dark:bg-slate-800"}`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {readinessScore !== null && (
                  <div className="mt-6 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold animate-[fadeIn_0.3s_ease-out] leading-relaxed text-slate-700 dark:text-slate-300 relative overflow-hidden shadow-sm">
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

              <div className="text-center relative z-10">
                <a 
                  href={data.vdiXpand.ctaLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-fuchsia-500/30 text-fuchsia-600 dark:text-fuchsia-400 hover:text-white hover:bg-fuchsia-500 hover:border-fuchsia-500 text-xs font-black px-8 py-4 rounded-full transition-all tracking-widest uppercase shadow-md hover:shadow-lg dark:shadow-[0_0_20px_rgba(217,70,239,0.12)] hover:-translate-y-px"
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
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                <Users className={`h-6 w-6 ${theme.iconColor}`} />
                Bilateral Corridor Case Studies
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.testimonials.map((test, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-white/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 relative flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300">
                    <span className={`text-5xl ${theme.text} opacity-10 font-serif absolute top-3 left-4`}>“</span>
                    <blockquote className="text-xs md:text-sm text-slate-600 dark:text-slate-300 font-semibold italic relative z-10 pl-2 leading-relaxed mb-6">
                      {test.text}
                    </blockquote>
                    
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${data.theme.colorClass} flex items-center justify-center text-white text-xs font-black shadow-md`}>
                        {test.avatarLetter}
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white">{test.name}</h4>
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">{test.role}</p>
                        <p className="text-[10px] text-slate-500 font-bold">{test.company}</p>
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
          <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/60 shadow-xl backdrop-blur-md relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-10`} style={{ backgroundColor: data.theme.bgGlow }} />
            
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg md:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                <Zap className="h-5 w-5 text-orange-500" />
                Official Feeds & Tools
              </h2>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-400 mb-6 font-semibold">Bilateral data streams registered from official portals</p>

            <div className="space-y-4">
  {combinedTools.map((tool, i) => (
    <a
      key={i}
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block p-5 rounded-2xl bg-white/90 dark:bg-slate-900/60 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 hover:border-orange-500/50 dark:hover:border-orange-500/50 transition-all duration-300 shadow-xs hover:shadow-xl hover:-translate-y-1 overflow-hidden"
    >
      {/* Subtle background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/5 dark:to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] font-bold tracking-wider uppercase text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/50 px-3 py-1 rounded-full">
          {tool.category}
        </span>
        <ExternalLink className="h-4 w-4 text-slate-400 dark:text-slate-500 group-hover:text-orange-500 dark:group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
      </div>

      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
        {tool.name || tool.title}
      </h3>

      <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed font-normal">
        {tool.desc}
      </p>
      {tool.extraText && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{tool.extraText}</p>}
      {tool.extraText1 && <p className="text-xs text-slate-500 dark:text-slate-400">{tool.extraText1}</p>}
    </a>
    ))}
    </div>

    </div>

        {/* ACTIVE POLICIES & TREATIES */}
    {data.policies && (
      <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/60 shadow-xl backdrop-blur-md">
        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/50">
            <Scale className="h-5 w-5 text-orange-500" />
          </div>
          Active Policies & Treaties
        </h2>
        <div className="space-y-4">
          {data.policies.map((pol, idx) => (
            <div 
              key={idx} 
              className="group relative p-5 rounded-2xl bg-slate-50/60 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800/80 hover:border-orange-500/40 dark:hover:border-orange-500/40 transition-all duration-300 shadow-xs hover:shadow-md overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/5 dark:to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-bold tracking-wider uppercase text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/50 px-3 py-1 rounded-full">
                  {pol.category}
                </span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                  pol.status.includes("Active") 
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border-emerald-200/60 dark:border-emerald-800/50" 
                    : "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400 border-cyan-200/60 dark:border-cyan-800/50"
                }`}>
                  {pol.status}
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug">
                {pol.title}
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed mt-2">
                {pol.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* REGULATORY SOLVER MATRIX */}
    {data.challenges && data.challenges.length > 0 && (
      <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/60 shadow-xl backdrop-blur-md">
        <h2 className="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200/60 dark:border-orange-800/50">
            <AlertCircle className="h-5 w-5 text-orange-500" />
          </div>
          Regulatory Solver Matrix
        </h2>
        <div className="space-y-4">
          {data.challenges.map((challenge, idx) => (
            <div 
              key={idx} 
              className="group relative p-5 rounded-2xl bg-slate-50/60 dark:bg-slate-950/40 border border-slate-200/80 dark:border-slate-800/80 hover:border-orange-500/40 dark:hover:border-orange-500/40 transition-all duration-300 shadow-xs hover:shadow-md overflow-hidden space-y-3"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/0 to-orange-500/5 dark:to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/80 pb-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug">
                  {challenge.title}
                </h4>
                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-1 rounded-full uppercase tracking-wider shadow-2xs">
                  {challenge.country}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
                {challenge.description}
              </p>

              <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex items-start gap-2.5 bg-orange-500/5 -mx-5 -mb-5 p-4 rounded-b-2xl border-t border-orange-500/10">
                <span className="text-[10px] font-black uppercase text-orange-600 dark:text-orange-400 shrink-0 tracking-wider bg-orange-100 dark:bg-orange-950/60 px-2.5 py-0.5 rounded-md">
                  Solution
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                  {challenge.solution}
                </p>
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
          <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/60 shadow-2xl backdrop-blur-md">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                  <HelpCircle className={`h-7 w-7 ${theme.iconColor}`} />
                  Corridor FAQs & Information
                </h2>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold">Find instant answers to trade compliance, visa policies, and startup sandboxes</p>
              </div>

              {/* Search bar */}
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search FAQ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold text-slate-900 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all shadow-inner"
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
                    className={`px-4 py-2 rounded-xl text-xs font-black border transition-all ${
                      activeFAQCategory === cat
                        ? "bg-orange-500 text-white border-orange-500 shadow-md"
                        : "bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700"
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
                <div key={i} className="p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-800 transition-all duration-300 hover:shadow-sm">
                  <span className="text-[10px] font-black uppercase text-orange-500 tracking-wider mb-2 block">{faq.category}</span>
                  <h3 className="text-sm font-black text-slate-950 dark:text-white mb-2 leading-snug">{faq.question}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">{faq.answer}</p>
                </div>
              ))}
              {filteredFAQs.length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-400 font-semibold text-xs border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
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
