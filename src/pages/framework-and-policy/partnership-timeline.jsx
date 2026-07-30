import React, { useState, useEffect } from 'react';
import SEO from '../../components/common/SEO';
import { 
  Calendar, 
  Briefcase,
  Users,
  CheckCircle2, 
  History, 
  TrendingUp, 
  Globe, 
  Shield, 
  Landmark, 
  Network, 
  Lightbulb, 
  Factory, 
  Scale,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Layers,
  Map,
  Compass
} from 'lucide-react';

const fullTimelineEvents = [
  {
    year: "1962",
    era: "1960s - 1980s",
    title: "First Diplomatic Ties",
    desc: "India becomes one of the first countries to establish relations with the European institutions, marking the beginning of a partnership that would span decades.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "1973",
    era: "1960s - 1980s",
    title: "First Formal Agreement",
    desc: "The first agreement between the European Economic Community, its member states, and India is signed — establishing structured channels for dialogue and economic cooperation.",
    icon: <History className="w-6 h-6" />,
  },
  {
    year: "1981",
    era: "1960s - 1980s",
    title: "Commercial Co-operation",
    desc: "The EU and India sign an agreement for commercial and economic co-operation, deepening bilateral trade ties.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "1993",
    era: "1990s - 2000s",
    title: "Broadened Co-operation",
    desc: "A wider co-operation agreement confers most favoured nation trading status and pledges deeper cultural ties, democracy support, and cooperation on energy, development, and environment.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "1994",
    era: "1990s - 2000s",
    title: "Textiles MoU",
    desc: "Memorandum of understanding agreed on the export of Indian textiles, reflecting the growing importance of trade in goods.",
    icon: <Factory className="w-6 h-6" />,
  },
  {
    year: "1996",
    era: "1990s - 2000s",
    title: "Enhanced Partnership Proposed",
    desc: "The European Commission proposes an EU-India enhanced partnership, placing relations in a broader global and regional context. Text agreed by Parliament and member states.",
    icon: <Network className="w-6 h-6" />,
  },
  {
    year: "2000",
    era: "1990s - 2000s",
    title: "First EU-India Summit",
    desc: "The first EU-India Summit is held in Lisbon, establishing the annual summit format that would become the cornerstone of the strategic partnership.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "2004",
    era: "1990s - 2000s",
    title: "Strategic Partnership Begins",
    desc: "At a summit in The Hague, the EU and India agree to establish a formal strategic partnership — elevating the relationship beyond trade to encompass political and security dimensions.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "2005",
    era: "2000s - 2010s",
    title: "Development Road Map",
    desc: "At a summit in Delhi, both sides agree to a road map to develop relations. A high-level group is formed on a comprehensive trade and investment agreement. India joins the EU's Galileo satellite programme.",
    icon: <Lightbulb className="w-6 h-6" />,
  },
  {
    year: "2007",
    era: "2000s - 2010s",
    title: "FTA Negotiations Launched",
    desc: "EU member states agree to begin formal talks on a Free Trade Agreement with India, opening the door to one of the world's most ambitious trade negotiations.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "2013",
    era: "2000s - 2010s",
    title: "Talks Paused, Priorities Reassessed",
    desc: "Negotiations are paused as both sides reassess their positions on tariffs, market access, and regulatory alignment — laying the groundwork for a more comprehensive and ambitious agreement.",
    icon: <Scale className="w-6 h-6" />,
  },
  {
    year: "2016",
    era: "2000s - 2010s",
    title: "Migration & Mobility Framework",
    desc: "The Common Agenda on Migration and Mobility (CAMM) is signed, creating a framework for regular migration of skilled workers and well-managed mobility between India and the EU.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    year: "2020",
    era: "2020s - Present",
    title: "Roadmap to 2025",
    desc: "The India–EU Strategic Partnership Roadmap to 2025 is adopted, setting a clear blueprint for deeper cooperation across trade, climate, digital, security, and people-to-people pillars.",
    icon: <History className="w-6 h-6" />,
  },
  {
    year: "2021",
    era: "2020s - Present",
    title: "Restart of FTA Talks",
    desc: "Negotiations formally resume after an eight-year pause, alongside a new Investment Protection Agreement — reflecting renewed political will on both sides.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "2022",
    era: "2020s - Present",
    title: "Trade & Technology Council",
    desc: "The EU-India Trade and Technology Council is launched — the first such council for India — to boost trade, strengthen tech leadership, and build resilient supply chains.",
    icon: <Network className="w-6 h-6" />,
  },
  {
    year: "2023",
    era: "2020s - Present",
    title: "IMEC Corridor Vision",
    desc: "The India–Middle East–Europe Economic Corridor is announced, establishing a transformative long-term vision for connectivity and infrastructure linking three continents.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "2024",
    era: "2020s - Present",
    title: "EU Business Voice in India",
    desc: "The Federation of European Business in India (FEBI) is established, serving as a single unified voice for EU business interests in India and signalling a maturing business architecture.",
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    year: "2025",
    era: "2020s - Present",
    title: "Joint Strategic Agenda 2030",
    desc: "At the 16th EU-India Summit in New Delhi, leaders endorse Towards 2030: EU-India Joint Comprehensive Strategic Agenda — guiding cooperation across five pillars.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "2026",
    era: "2020s - Present",
    title: "Historic FTA Signed",
    desc: "A landmark Free Trade Agreement is concluded in New Delhi — creating the world's largest free trade zone by population, covering over 2 billion people and setting a new benchmark for global trade partnerships.",
    highlight: true,
    icon: <CheckCircle2 className="w-8 h-8" />,
  },
];

const eras = [
  { id: "1960s - 1980s", name: "Foundations", years: "1962 - 1981", color: "from-blue-500 to-indigo-500" },
  { id: "1990s - 2000s", name: "Institutionalization", years: "1993 - 2004", color: "from-purple-500 to-pink-500" },
  { id: "2000s - 2010s", name: "Growth & Dialogues", years: "2005 - 2016", color: "from-amber-500 to-orange-500" },
  { id: "2020s - Present", name: "Deep Integration", years: "2020 - 2026", color: "from-emerald-500 to-teal-500" }
];

export default function FullPartnershipTimeline() {
  const [viewMode, setViewMode] = useState("interactive"); // "interactive" or "list"
  const [activeIndex, setActiveIndex] = useState(fullTimelineEvents.length - 1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play interval
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % fullTimelineEvents.length);
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  const activeEvent = fullTimelineEvents[activeIndex];

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % fullTimelineEvents.length);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + fullTimelineEvents.length) % fullTimelineEvents.length);
  };

  const selectEra = (eraId) => {
    setIsPlaying(false);
    const index = fullTimelineEvents.findIndex(event => event.era === eraId);
    if (index !== -1) {
      setActiveIndex(index);
    }
  };

  return (
    <>
      <SEO
        title="EU-India Bilateral Partnership Timeline & Key Milestones"
        description="Track the historical timeline of EU-India relations. From 1962 diplomatic origins and 2004 strategic updates to the landmark 2026 Free Trade Agreement"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-orange-900/10" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <History className="w-4 h-4 text-orange-500 animate-pulse" />
            Bilateral Evolution
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
            Partnership <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Timeline</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-semibold">
            Over six decades of strategic alignment. Navigate through core milestones, policy agreements, and security cooperations that shaped Indo-European dynamics.
          </p>

          {/* View Mode Toggle */}
          <div className="flex justify-center mt-10">
            <div className="inline-flex bg-slate-900 border border-slate-800 rounded-full p-1.5 shadow-lg">
              <button
                onClick={() => setViewMode("interactive")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  viewMode === "interactive"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                Interactive Journey
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Chronological List
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Slider Mode */}
      {viewMode === "interactive" ? (
        <section className="py-20 bg-slate-900 relative min-h-[600px] flex flex-col justify-between border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-indigo-950/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="container mx-auto px-4 max-w-6xl relative z-10 flex-grow flex flex-col justify-between">
            
            {/* Era Tabs Selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {eras.map((era) => {
                const isActive = activeEvent.era === era.id;
                return (
                  <button
                    key={era.id}
                    onClick={() => selectEra(era.id)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                      isActive 
                        ? "bg-slate-950 border-slate-700 shadow-xl ring-2 ring-indigo-500/20" 
                        : "bg-slate-950/40 border-slate-800 hover:border-slate-800"
                    }`}
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${era.color} opacity-80`} />
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">
                      {era.years}
                    </span>
                    <span className="text-sm font-extrabold text-white block">
                      {era.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slider Track Control */}
            <div className="bg-slate-950/40 border border-slate-800 rounded-[2rem] p-6 md:p-8 mb-12 shadow-md relative">
              
              {/* Timeline Horizontal Line & Dots */}
              <div className="relative mb-8 pt-4 pb-2">
                {/* Background Line */}
                <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-1 bg-slate-800 rounded-full" />
                
                {/* Active Progress Line */}
                <div 
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: `${(activeIndex / (fullTimelineEvents.length - 1)) * 96}%` }}
                />

                {/* Nodes */}
                <div className="relative flex justify-between px-2">
                  {fullTimelineEvents.map((evt, idx) => {
                    const isSelected = idx === activeIndex;
                    const isPassed = idx < activeIndex;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setIsPlaying(false);
                          setActiveIndex(idx);
                        }}
                        className="group flex flex-col items-center relative focus:outline-none"
                      >
                        {/* Bullet */}
                        <div className={`w-5 h-5 rounded-full border-4 transition-all duration-300 ${
                          isSelected
                            ? "bg-white border-indigo-500 scale-125 shadow-lg shadow-indigo-500/50"
                            : isPassed
                              ? "bg-indigo-600 border-slate-800"
                              : "bg-slate-900 border-slate-800 hover:border-slate-700"
                        }`} />
                        
                        {/* Label */}
                        <span className={`absolute -top-7 text-[10px] font-mono font-black transition-all duration-300 ${
                          isSelected ? "text-indigo-400 scale-110" : "text-slate-500 group-hover:text-slate-300"
                        }`}>
                          {evt.year}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Playback Bar */}
              <div className="flex justify-between items-center gap-4 border-t border-slate-900 pt-6">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white transition-colors"
                    title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 text-orange-500" /> : <Play className="w-4 h-4 text-emerald-500" />}
                  </button>
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                    {isPlaying ? "Autoplay Active" : "Autoplay Paused"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-mono font-black text-slate-400">
                    {activeIndex + 1} / {fullTimelineEvents.length}
                  </span>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Active Card Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Year Visual Display */}
              <div className="lg:col-span-4 bg-slate-950/60 border border-slate-800 rounded-[2rem] p-8 flex flex-col justify-between items-center text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
                <div className="text-[9px] font-mono font-black uppercase text-indigo-400 tracking-widest mb-4">
                  Focused Milestone
                </div>
                
                {/* Year Large */}
                <div className="my-auto">
                  <div className="text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-700 tracking-tighter drop-shadow-lg">
                    {activeEvent.year}
                  </div>
                  <div className="text-xs font-mono font-bold text-slate-500 uppercase mt-2">
                    {activeEvent.era}
                  </div>
                </div>

                {/* Micro Meta info */}
                <div className="mt-6 w-full pt-6 border-t border-slate-900 text-xs font-mono text-slate-500 uppercase flex justify-between">
                  <span>Category</span>
                  <span className="text-slate-300 font-bold">Policy & Progress</span>
                </div>
              </div>

              {/* Card Detail Content */}
              <div className="lg:col-span-8 bg-slate-950/60 border border-slate-800 rounded-[2rem] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
                {activeEvent.highlight && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-orange-500/10 to-transparent w-48 h-full pointer-events-none" />
                )}

                <div>
                  {/* Card Icon & Tag */}
                  <div className="flex justify-between items-center mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-xl ${
                      activeEvent.highlight 
                        ? "bg-gradient-to-br from-orange-400 to-orange-600 border-white/20 text-white" 
                        : "bg-slate-900 border-slate-800 text-indigo-400"
                    }`}>
                      {activeEvent.icon}
                    </div>

                    {activeEvent.highlight && (
                      <span className="text-[9px] font-black uppercase font-mono tracking-widest bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full">
                        Critical Milestone
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className={`text-2xl md:text-3xl font-extrabold tracking-tight mb-4 ${
                    activeEvent.highlight ? "text-orange-500" : "text-white"
                  }`}>
                    {activeEvent.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base md:text-lg text-slate-400 font-medium leading-relaxed">
                    {activeEvent.desc}
                  </p>
                </div>

                {/* Subtext info */}
                <div className="mt-8 pt-6 border-t border-slate-900 flex flex-wrap gap-4 items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                      Official Archive Status: Active
                    </span>
                  </div>
                  
                  {activeEvent.highlight && (
                    <span className="text-xs font-mono font-bold text-orange-400">
                      * Establishing modern FTA benchmarks
                    </span>
                  )}
                </div>

              </div>

            </div>

          </div>
        </section>
      ) : (
        /* Chronological Premium List Mode */
        <section className="w-full bg-slate-900 py-24 border-b border-slate-800">
          <div className="container mx-auto px-4">
            <div className="relative max-w-4xl mx-auto">
              
              {/* Vertical line */}
              <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-1 bg-slate-800 rounded-full" />

              <div className="space-y-16">
                {fullTimelineEvents.map((event, index) => (
                  <article 
                    key={index}
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      index % 2 === 1 ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Node Circle */}
                    <div className={`absolute z-10 w-12 h-12 rounded-xl flex items-center justify-center border shadow-lg transition-transform hover:scale-110 ${
                      event.highlight 
                        ? "bg-gradient-to-br from-orange-400 to-orange-600 border-white/10 text-white" 
                        : "bg-slate-950 border-slate-800 text-indigo-400"
                    } left-2 md:left-1/2 md:-translate-x-1/2 top-0 md:top-auto`} style={{ top: '8px' }}>
                      {event.icon}
                    </div>

                    {/* Content Card */}
                    <div className={`w-full md:w-1/2 pl-18 md:pl-0 ${
                      index % 2 === 0 ? "md:pr-16 text-left md:text-right" : "md:pl-16 text-left"
                    }`}>
                      <div className={`p-6 md:p-8 rounded-[2rem] bg-slate-950/40 border border-slate-800/80 hover:border-slate-700 transition-all duration-300 ${
                        event.highlight ? "border-orange-500/20 bg-orange-950/5" : ""
                      }`}>
                        <span className={`inline-block px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest mb-4 ${
                          event.highlight ? "bg-orange-500 text-white" : "bg-slate-900 text-indigo-400 border border-slate-800"
                        }`}>
                          {event.year}
                        </span>
                        
                        <h3 className={`text-xl md:text-2xl font-black mb-3 ${
                          event.highlight ? "text-orange-500" : "text-white"
                        }`}>
                          {event.title}
                        </h3>

                        <p className="text-sm md:text-base text-slate-400 leading-relaxed font-semibold">
                          {event.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Footer Info */}
      <footer className="bg-slate-950 py-10 border-t border-slate-900">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Verified Historical Data • Source: EEAS & Ministry of Commerce, India
          </p>
        </div>
      </footer>
    </>
  );
}