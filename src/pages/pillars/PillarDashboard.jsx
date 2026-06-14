import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { pillarConfig } from "../../utils/pillarConfig";
import { 
  TrendingUp, Globe, Shield, Zap, Users, Search, 
  ArrowRight, BookOpen, AlertCircle, HelpCircle, 
  ExternalLink, Building2, ChevronDown, ChevronUp 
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

  // Reset country selector on pillar change
  useEffect(() => {
    const countryKeys = Object.keys(data.countries || {});
    if (countryKeys.length > 0) {
      setSelectedCountryKey(countryKeys[0]);
    }
  }, [activePillarId, data.countries]);

  const activeCountry = data.countries[selectedCountryKey] || null;

  // Accordion toggle handler
  const toggleAccordion = (id) => {
    setOpenAccordions((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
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
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased pb-20 selection:bg-emerald-500 selection:text-slate-900">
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

          {/* DYNAMIC COUNTRY SELECTOR MATRIX */}
          {Object.keys(data.countries).length > 0 && (
            <div className="p-6 rounded-3xl bg-slate-900/40 border border-slate-800/60 shadow-xl backdrop-blur-sm">
              <h2 className="text-xl md:text-2xl font-black text-white mb-6 flex items-center gap-3">
                <Building2 className={`h-6 w-6 ${theme.iconColor}`} />
                Active Bilateral Corridors
              </h2>

              {/* Tabs */}
              <div className="flex border-b border-slate-800 mb-6 gap-2">
                {Object.keys(data.countries).map((key) => {
                  const country = data.countries[key];
                  const isActive = selectedCountryKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedCountryKey(key)}
                      className={`px-5 py-3 text-sm font-black transition-all border-b-2 flex items-center gap-2 -mb-[2px] ${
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
                <div className="space-y-6 animate-fadeIn">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Capital Hub</p>
                      <p className="text-md font-extrabold text-white">{activeCountry.capital}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Strategic Focus</p>
                      <p className="text-md font-extrabold text-white">{activeCountry.focus}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bilateral Trade & Funding</p>
                      <p className="text-md font-extrabold text-white">{activeCountry.stats}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Primary Initiative</p>
                      <p className="text-md font-extrabold text-white">{activeCountry.highlight}</p>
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
                        <blockquote className="mt-3 text-xs text-slate-300 border-l-2 border-orange-500 pl-3 italic font-medium leading-relaxed">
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
                              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-medium">{detail}</p>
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
              {data.tools.map((tool, i) => (
                <a
                  key={i}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700/60 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-black tracking-wider uppercase text-slate-500">{tool.category}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-sm font-black text-white group-hover:text-orange-500 transition-colors flex items-center gap-2">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-medium">
                    {tool.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>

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
