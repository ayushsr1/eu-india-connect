import React from 'react';
import { Calendar, CheckCircle2, History, TrendingUp, Globe, Shield } from 'lucide-react';

const timelineEvents = [
  {
    year: "1993",
    title: "Foundation Laid",
    desc: "EU-India Cooperation Agreement signed — first broad legal framework for political, economic and development cooperation.",
    side: "left",
    icon: <History className="w-5 h-5" />,
  },
  {
    year: "2004–2005",
    title: "Strategic Partnership Begins",
    desc: "EU-India Strategic Partnership declared + Political Declaration and Action Plan adopted.",
    side: "right",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    year: "2007",
    title: "FTA Negotiations Launched",
    desc: "Formal talks for Broad-based Trade and Investment Agreement begin.",
    side: "left",
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    year: "2013",
    title: "Negotiations Suspended",
    desc: "Talks put on hold due to differences on tariffs, market access and regulations.",
    side: "right",
    icon: <Shield className="w-5 h-5" />,
  },
  {
    year: "2020",
    title: "Roadmap to 2025",
    desc: "India–EU Strategic Partnership: A Roadmap to 2025 adopted — clear blueprint for deeper cooperation.",
    side: "left",
    icon: <History className="w-5 h-5" />,
  },
  {
    year: "2021",
    title: "Restart of FTA Talks",
    desc: "Negotiations formally resumed along with Investment Protection Agreement.",
    side: "right",
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    year: "2022",
    title: "Trade & Technology Council (TTC)",
    desc: "EU-India TTC launched to boost trade, tech leadership and resilient supply chains.",
    side: "left",
    icon: <Globe className="w-5 h-5" />,
  },
  {
    year: "2023",
    title: "IMEC Corridor Vision",
    desc: "India–Middle East–Europe Economic Corridor announced — long-term connectivity vision.",
    side: "right",
    icon: <TrendingUp className="w-5 h-5" />,
  },
  {
    year: "2026",
    title: "Historic FTA Signed",
    desc: "27 January 2026 — Landmark Free Trade Agreement concluded in New Delhi. \"Mother of all deals\" creating free trade zone of 2 billion people.",
    side: "left",
    highlight: true,
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
];

export default function PartnershipsTimeline() {
  return (
    <section className="w-full bg-surface py-24">
      <div className="section-container">
        <header className="text-center mb-24 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-full font-black uppercase tracking-[0.2em] text-[10px] mb-6 border border-primary/10">
            <History className="w-4 h-4" />
            Diplomatic Journey
          </div>
          <h2 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter leading-none">
            EU-India <span className="text-secondary italic">Timeline</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
            33 years of deepening strategic alignment, from early cooperation frameworks to the historic 2026 Free Trade Agreement.
          </p>
        </header>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary/20 rounded-full hidden md:block" />
          
          {/* Mobile Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-slate-200 dark:bg-slate-800 md:hidden" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <article
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                } ${event.highlight ? "scale-105" : ""}`}
              >
                {/* Connector Point */}
                <div className={`absolute z-10 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-950 transition-all duration-500 ${
                  event.highlight 
                  ? "bg-secondary text-white scale-110 rotate-12" 
                  : "bg-white dark:bg-slate-900 text-primary"
                } left-0 md:left-1/2 md:-translate-x-1/2`}>
                  {event.icon}
                </div>

                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-16 text-left md:text-right" : "md:pl-16 text-left"
                }`}>
                  <div className={`p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-border shadow-xl hover:shadow-2xl transition-all duration-500 group ${
                    event.highlight ? "ring-2 ring-secondary/20 border-secondary/30" : "hover:border-primary/20"
                  }`}>
                    <div className={`inline-block px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6 ${
                      event.highlight ? "bg-secondary text-white" : "bg-primary/5 text-primary"
                    }`}>
                      {event.year}
                    </div>
                    <h3 className={`text-xl font-black mb-3 tracking-tight group-hover:text-primary transition-colors ${
                      event.highlight ? "text-secondary" : "text-slate-900 dark:text-white"
                    }`}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                      {event.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <footer className="text-center mt-24">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Verified Historical Data • Source: EEAS & Ministry of Commerce, India
          </p>
        </footer>
      </div>
    </section>
  );
}