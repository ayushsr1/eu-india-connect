import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { regionConfig } from "../../utils/regionConfig";
import { 
  Globe2, 
  MapPin, 
  ExternalLink, 
  Search, 
  ArrowRight, 
  Shield, 
  Cpu, 
  TrendingUp, 
  Leaf, 
  HelpCircle, 
  AlertTriangle, 
  Briefcase, 
  Database,
  Building,
  GraduationCap
} from "lucide-react";

export default function NordicsDashboard() {
  const data = regionConfig.nordics;
  const [activeCountry, setActiveCountry] = useState("sweden");
  const [activePillar, setActivePillar] = useState("pillar-1");
  const [faqSearch, setFaqSearch] = useState("");
  const [faqCategory, setFaqCategory] = useState("All");
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  // Filter FAQs based on search and category
  const filteredFaqs = data.faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(faqSearch.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(faqSearch.toLowerCase());
    const matchesCategory = faqCategory === "All" || faq.category === faqCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["All", "Market Entry", "Compliance & Tax", "Talent & Visas", "Funding"];

  // Helper for matching icons to pillars
  const getPillarIcon = (id) => {
    switch(id) {
      case "pillar-1": return <Shield className="w-5 h-5 text-blue-400" />;
      case "pillar-2": return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case "pillar-3": return <Cpu className="w-5 h-5 text-amber-400" />;
      case "pillar-4": return <Leaf className="w-5 h-5 text-cyan-400" />;
      default: return <Globe2 className="w-5 h-5" />;
    }
  };

  const getToolIcon = (category) => {
    switch(category) {
      case "Careers & Talent": return <Briefcase className="w-4 h-4 text-emerald-400" />;
      case "Trade Data": return <Database className="w-4 h-4 text-blue-400" />;
      case "Diplomatic Support": return <Shield className="w-4 h-4 text-indigo-400" />;
      case "Trade Advisory": return <Building className="w-4 h-4 text-amber-400" />;
      default: return <GraduationCap className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white pt-24 pb-16">
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="description" content={data.metaDesc} />
      </Helmet>

      {/* Decorative Glow Elements */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-[400px] h-[400px] bg-orange-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-950/30 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Nordics-India Integration Edition
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent mb-4">
            {data.title}
          </h1>
          <p className="text-lg text-slate-400">
            {data.subtitle} — A strategic gateway tracking dynamic trade policy, tech corridors, and emerging venture platforms.
          </p>
        </div>

        {/* Dynamic Stats Dashboard Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {data.stats.map((stat, i) => (
            <div 
              key={i} 
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 shadow-xl backdrop-blur-sm group hover:-translate-y-0.5"
            >
              <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">{stat.label}</p>
              <p className="text-xl sm:text-2xl font-black bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-slate-500 font-medium">{stat.desc}</p>
            </div>
          ))}
        </div>

        {/* Flag Selector & Country Profiler */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          {/* Countries Selector Buttons */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 font-mono">Select Bilateral Corridor</h3>
            {Object.keys(data.countries).map((key) => {
              const country = data.countries[key];
              const isActive = activeCountry === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveCountry(key)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive 
                      ? "bg-slate-900 border-blue-500/50 shadow-lg shadow-blue-500/5" 
                      : "bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl leading-none">{country.flag}</span>
                    <div>
                      <p className="font-bold text-slate-200 text-base">{country.name}</p>
                      <p className="text-xs text-slate-500">{country.focus}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-all ${isActive ? 'translate-x-1 text-blue-400' : ''}`} />
                </button>
              );
            })}
          </div>

          {/* Active Country Profile Details Panel */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            
            {Object.keys(data.countries).map((key) => {
              const country = data.countries[key];
              if (activeCountry !== key) return null;
              return (
                <div key={key} className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between border-b border-slate-800/60 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl leading-none">{country.flag}</span>
                      <div>
                        <h2 className="text-2xl font-extrabold text-white">{country.name} Corridor</h2>
                        <p className="text-xs text-slate-400">Capital: {country.capital}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-orange-950/40 border border-orange-500/20 text-orange-400">
                      {country.stats}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">Primary Trade Focus</h4>
                      <p className="text-slate-200 text-sm font-semibold mb-1">{country.focus}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Aligned with the India-EU comprehensive strategic agenda, focusing on next-generation trade hubs and sustainable infrastructure.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-2">Key Initiative</h4>
                      <p className="text-slate-200 text-sm font-semibold mb-1">{country.highlight}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Fostering deep co-creation, enabling private accelerators, and facilitating joint research partnerships.
                      </p>
                    </div>
                  </div>

                  {/* Diplomatic Spotlight */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 mt-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-blue-950 border border-blue-500/20 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">Bilateral Diplomat Spotlight</h4>
                        <p className="text-sm font-bold text-white">{country.ambassador.name}</p>
                      </div>
                    </div>
                    <p className="text-xs text-blue-400 font-semibold mb-1">{country.ambassador.role}</p>
                    <p className="text-xs text-slate-400 leading-relaxed italic">
                      "{country.ambassador.highlight}"
                    </p>
                    <p className="text-[10px] text-slate-500 mt-2 font-mono uppercase">{country.ambassador.office}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Summit Partnership Pillars Grid */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">Summit Strategic Pillars</h2>
            <p className="text-sm text-slate-400">
              Endorsed during the Gothenburg Summit: The upgraded India-Sweden Joint Action Plan 2026-2030 structure.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 bg-slate-900/20 border border-slate-800/60 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-xl">
            {/* Pillars list selector */}
            <div className="lg:col-span-5 flex flex-col gap-2">
              {data.pillars.map((pillar) => {
                const isActive = activePillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition-all duration-200 flex items-start gap-3.5 group ${
                      isActive
                        ? "bg-slate-900 border-orange-500/30 text-white shadow-md shadow-orange-500/5"
                        : "bg-slate-900/10 border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-slate-200"
                    }`}
                  >
                    <span className="mt-0.5">{getPillarIcon(pillar.id)}</span>
                    <span className="font-semibold leading-snug">{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Details list */}
            <div className="lg:col-span-7 flex flex-col justify-center bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
              {data.pillars.map((pillar) => {
                if (activePillar !== pillar.id) return null;
                return (
                  <div key={pillar.id} className="space-y-4 animate-fade-in">
                    <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800/80">
                      {getPillarIcon(pillar.id)}
                      <h3 className="font-extrabold text-white text-base leading-snug">{pillar.title}</h3>
                    </div>
                    <ul className="space-y-3.5 pt-1">
                      {pillar.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0 mt-1.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Challenges & Solutions Matrix */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">Market Challenges & Solutions</h2>
            <p className="text-sm text-slate-400">
              Operational friction points encountered by Indian SMEs entering the Nordic market, and how bilateral agreements resolve them.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.challenges.map((challenge, i) => {
              const isSelected = selectedChallenge === i;
              return (
                <div 
                  key={i}
                  className={`border rounded-2xl p-6 transition-all duration-300 shadow-md flex flex-col justify-between cursor-pointer ${
                    isSelected 
                      ? "bg-slate-900 border-orange-500/50 shadow-orange-500/5" 
                      : "bg-slate-900/40 border-slate-800/80 hover:border-slate-700"
                  }`}
                  onClick={() => setSelectedChallenge(isSelected ? null : i)}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                        {challenge.country}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-orange-400 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5 text-orange-400" />
                        Challenge
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{challenge.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {challenge.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-800/60 pt-4 mt-auto">
                    <button 
                      className="text-xs text-blue-400 font-bold flex items-center gap-1.5 hover:text-blue-300 transition-colors w-full text-left"
                    >
                      <span>{isSelected ? "Hide Bilateral Solution" : "View Bilateral Solution"}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isSelected ? 'rotate-90' : ''}`} />
                    </button>
                    {isSelected && (
                      <div className="mt-3 bg-blue-950/20 border border-blue-500/20 rounded-xl p-4 text-xs leading-relaxed text-blue-300 animate-slide-down">
                        <strong className="block text-white mb-1">Official Solution Pathway:</strong>
                        {challenge.solution}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SME FAQs Section */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">SME FAQ & Navigator</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Curated compliance, visa, funding, and setup guidelines for business councils.
            </p>

            <div className="relative mt-4">
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder="Search FAQs..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 pl-10 text-xs text-slate-200 placeholder:text-slate-500 outline-none focus:border-blue-500/50 transition-colors"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFaqCategory(cat)}
                  className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all ${
                    faqCategory === cat 
                      ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/10" 
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 sm:p-8 backdrop-blur-sm shadow-xl space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, i) => (
                <div key={i} className="border-b border-slate-850 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-4.5 h-4.5 text-orange-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest font-mono block mb-1">
                        {faq.category}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-100 mb-2">{faq.question}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                No matching trade Q&A questions found. Try refining your search.
              </div>
            )}
          </div>
        </div>

        {/* Bilateral Tools & Directory (Notion Synced Database) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">Trade Tools & Portals</h2>
            <p className="text-sm text-slate-400">
              Consolidated database of job portals, open data hubs, embassy networks, and trade advisors retrieved from the Notion portal sync.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.tools.map((tool, i) => (
              <a
                key={i}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 hover:bg-slate-900 transition-all duration-300 shadow-md group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-400 font-mono">
                      {getToolIcon(tool.category)}
                      {tool.category}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <h3 className="text-base font-extrabold text-white mb-2 group-hover:text-orange-400 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {tool.desc}
                  </p>
                </div>
                <div className="text-[10px] text-blue-400 font-bold uppercase tracking-widest flex items-center gap-1 mt-auto">
                  Launch Portal <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
