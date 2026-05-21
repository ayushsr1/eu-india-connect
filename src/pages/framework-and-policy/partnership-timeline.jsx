import React from 'react';
import { Helmet } from 'react-helmet-async';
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
  Scale 
} from 'lucide-react';

const fullTimelineEvents = [
  {
    year: "1962",
    title: "First Diplomatic Ties",
    desc: "India becomes one of the first countries to establish relations with the European institutions, marking the beginning of a partnership that would span decades.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "1973",
    title: "First Formal Agreement",
    desc: "The first agreement between the European Economic Community, its member states, and India is signed — establishing structured channels for dialogue and economic cooperation.",
    icon: <History className="w-6 h-6" />,
  },
  {
    year: "1981",
    title: "Commercial Co-operation",
    desc: "The EU and India sign an agreement for commercial and economic co-operation, deepening bilateral trade ties.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "1993",
    title: "Broadened Co-operation",
    desc: "A wider co-operation agreement confers most favoured nation trading status and pledges deeper cultural ties, democracy support, and cooperation on energy, development, and environment.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "1994",
    title: "Textiles MoU",
    desc: "Memorandum of understanding agreed on the export of Indian textiles, reflecting the growing importance of trade in goods.",
    icon: <Factory className="w-6 h-6" />,
  },
  {
    year: "1996",
    title: "Enhanced Partnership Proposed",
    desc: "The European Commission proposes an EU-India enhanced partnership, placing relations in a broader global and regional context. Text agreed by Parliament and member states.",
    icon: <Network className="w-6 h-6" />,
  },
  {
    year: "2000",
    title: "First EU-India Summit",
    desc: "The first EU-India Summit is held in Lisbon, establishing the annual summit format that would become the cornerstone of the strategic partnership.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "Nov 2004",
    title: "Strategic Partnership Begins",
    desc: "At a summit in The Hague, the EU and India agree to establish a formal strategic partnership — elevating the relationship beyond trade to encompass political and security dimensions.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "Sep 2005",
    title: "Development Road Map",
    desc: "At a summit in Delhi, both sides agree to a road map to develop relations. A high-level group is formed on a comprehensive trade and investment agreement. India joins the EU's Galileo satellite programme.",
    icon: <Lightbulb className="w-6 h-6" />,
  },
  {
    year: "Apr 2007",
    title: "FTA Negotiations Launched",
    desc: "EU member states agree to begin formal talks on a Free Trade Agreement with India, opening the door to one of the world's most ambitious trade negotiations.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "2013",
    title: "Talks Paused, Priorities Reassessed",
    desc: "Negotiations are paused as both sides reassess their positions on tariffs, market access, and regulatory alignment — laying the groundwork for a more comprehensive and ambitious agreement.",
    icon: <Scale className="w-6 h-6" />,
  },
  {
    year: "2016",
    title: "Migration & Mobility Framework",
    desc: "The Common Agenda on Migration and Mobility (CAMM) is signed, creating a framework for regular migration of skilled workers and well-managed mobility between India and the EU.",
    icon: <Users className="w-6 h-6" />,
  },
  {
    year: "2020",
    title: "Roadmap to 2025",
    desc: "The India–EU Strategic Partnership Roadmap to 2025 is adopted, setting a clear blueprint for deeper cooperation across trade, climate, digital, security, and people-to-people pillars.",
    icon: <History className="w-6 h-6" />,
  },
  {
    year: "2021",
    title: "Restart of FTA Talks",
    desc: "Negotiations formally resume after an eight-year pause, alongside a new Investment Protection Agreement — reflecting renewed political will on both sides.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    year: "2022",
    title: "Trade & Technology Council",
    desc: "The EU-India Trade and Technology Council is launched — the first such council for India — to boost trade, strengthen tech leadership, and build resilient supply chains.",
    icon: <Network className="w-6 h-6" />,
  },
  {
    year: "2023",
    title: "IMEC Corridor Vision",
    desc: "The India–Middle East–Europe Economic Corridor is announced, establishing a transformative long-term vision for connectivity and infrastructure linking three continents.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    year: "2024",
    title: "EU Business Voice in India",
    desc: "The Federation of European Business in India (FEBI) is established, serving as a single unified voice for EU business interests in India and signalling a maturing business architecture.",
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    year: "Jan 2026",
    title: "Joint Comprehensive Strategic Agenda",
    desc: "At the 16th EU-India Summit in New Delhi, leaders endorse Towards 2030: EU-India Joint Comprehensive Strategic Agenda — guiding cooperation across five pillars: prosperity, technology, security, connectivity, and people.",
    icon: <Landmark className="w-6 h-6" />,
  },
  {
    year: "2026",
    title: "Historic FTA Signed",
    desc: "A landmark Free Trade Agreement is concluded in New Delhi — creating the world's largest free trade zone by population, covering over 2 billion people and setting a new benchmark for global trade partnerships.",
    highlight: true,
    icon: <CheckCircle2 className="w-8 h-8" />,
  },
];

export default function FullPartnershipTimeline() {
  return (
    <>
      <Helmet>
        <title>EU–India Partnership Timeline | Historical Journey</title>
        <meta
          name="description"
          content="Explore the EU–India partnership timeline highlighting key milestones, agreements, and developments from 1962 to the historic FTA."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-orange-900/20" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <History className="w-4 h-4" />
            Historical Journey
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Partnership <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Timeline</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium">
            Over six decades of deepening strategic alignment, from early diplomatic ties in 1962 to the historic 2026 Free Trade Agreement.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="w-full bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical Line Desktop */}
            <div className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-1.5 bg-gradient-to-b from-blue-500 via-orange-400 to-blue-500/20 rounded-full hidden md:block" />
            
            {/* Vertical Line Mobile */}
            <div className="absolute left-9 top-8 bottom-8 w-1.5 bg-gradient-to-b from-blue-500 via-orange-400 to-blue-500/20 md:hidden rounded-full" />

            <div className="space-y-16 md:space-y-20">
              {fullTimelineEvents.map((event, index) => (
                <article
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  } ${event.highlight ? "scale-[1.02] md:scale-105 z-20" : "z-10"}`}
                >
                  {/* Connector Point */}
                  <div className={`absolute z-10 w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl border-[4px] transition-all duration-500 ${
                    event.highlight 
                    ? "bg-gradient-to-br from-orange-400 to-orange-600 border-white text-white scale-110 rotate-12" 
                    : "bg-white border-slate-100 text-blue-600 group-hover:border-blue-200"
                  } left-[10px] md:left-1/2 md:-translate-x-1/2`}>
                    {event.icon}
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${
                    index % 2 === 0 ? "md:pr-24 text-left md:text-right" : "md:pl-24 text-left"
                  }`}>
                    <div className={`p-8 rounded-[2rem] bg-white border shadow-lg hover:shadow-2xl transition-all duration-500 group ${
                      event.highlight ? "border-orange-500/30 ring-4 ring-orange-500/10 bg-orange-50/30" : "border-slate-200 hover:border-blue-500/30"
                    }`}>
                      <div className={`inline-block px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest mb-6 shadow-sm ${
                        event.highlight ? "bg-orange-500 text-white shadow-orange-500/30" : "bg-slate-100 text-blue-600"
                      }`}>
                        {event.year}
                      </div>
                      <h3 className={`text-2xl md:text-3xl font-extrabold mb-4 tracking-tight transition-colors ${
                        event.highlight ? "text-orange-600" : "text-slate-900 group-hover:text-blue-600"
                      }`}>
                        {event.title}
                      </h3>
                      <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
                        {event.desc}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          
          <footer className="text-center mt-32">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">
              Verified Historical Data • Source: EEAS & Ministry of Commerce, India
            </p>
          </footer>
        </div>
      </section>
    </>
  );
}