import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Cpu, Leaf, Landmark, Smartphone, Anchor, Tractor, Scale, ArrowRight } from 'lucide-react';

const outcomes = [
  {
    id: "01",
    stat: "FTA & Investment",
    title: "Trade Expansion",
    desc: "Implementing the EU–India FTA, Investment Protection Agreement, and GI framework to unlock trade, protect investors, and boost market access.",
    icon: <Scale className="w-8 h-8" />,
    color: "bg-blue-500",
    btnText: "Explore Trade Data",
    link: "/explore-trade-data"
  },
  {
    id: "02",
    stat: "AI & Semiconductors",
    title: "Critical Technologies",
    desc: "Advancing cooperation in AI, quantum, and semiconductors through Innovation Hubs, joint R&D, and resilient supply chain development.",
    icon: <Cpu className="w-8 h-8" />,
    color: "bg-orange-500",
    btnText: "View Tech Roadmap",
    link: "/talent-and-innovation/industrial-tech-innovation"
  },
  {
    id: "03",
    stat: "Climate & Carbon",
    title: "Green Transition",
    desc: "Strengthening cooperation on green hydrogen, carbon markets (ETS & CCTS), and industrial decarbonisation to accelerate net-zero goals.",
    icon: <Leaf className="w-8 h-8" />,
    color: "bg-blue-400",
    btnText: "View Green Policies",
    link: "/framework-and-policy/policy-briefs"
  },
  {
    id: "04",
    stat: "IMEC & Digital Corridors",
    title: "Global Connectivity",
    desc: "Expanding connectivity through IMEC, green shipping corridors, and secure digital infrastructure like the Blue Raman cable system.",
    icon: <Anchor className="w-8 h-8" />,
    color: "bg-orange-400",
    btnText: "Read Strategic Agenda",
    link: "/framework-and-policy/strategic-agenda"
  },
  {
    id: "05",
    stat: "Mobility & Skills",
    title: "Talent Exchange",
    desc: "Facilitating movement of students, researchers, and professionals through EU Talent Pool, Erasmus+, and the Legal Gateway Office in India.",
    icon: <Smartphone className="w-8 h-8" />,
    color: "bg-blue-600",
    btnText: "Explore Mobility Pathways",
    link: "/talent-and-innovation/talent-and-mobility"
  },
];

export default function StrategicNexus() {
  const [active, setActive] = useState(outcomes[0]);

  return (
    <div className="w-full h-full">
      {/* Header Section */}
      <header className="mb-16 border-l-4 border-secondary pl-6">
        <h2 className="text-sm uppercase tracking-[0.3em] text-secondary font-bold mb-2">FTA 2026 Strategy</h2>
        <p className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900">
          The Pillars of <span className="aura-text">Alignment</span>
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left: The Navigation Stack */}
        <nav aria-label="Impact Outcomes" className="lg:col-span-5 space-y-4">
          {outcomes.map((item) => (
            <div key={item.id} id={`mobile-snapshot-${item.id}`} className="scroll-mt-24">
              <button
                 onMouseEnter={() => { if (typeof window !== 'undefined' && window.innerWidth >= 1024) setActive(item); }}
                onClick={() => { 
                  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
                  const isClosing = isMobile && active?.id === item.id;
                  setActive(isClosing ? null : item); 
                }}
                className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all duration-300 group ${
                  active?.id === item.id 
                  ? 'bg-surface border-border shadow-lg border-l-4 border-l-secondary' 
                  : 'bg-transparent border-transparent opacity-60 hover:opacity-100'
                } border`}
              >
                <span className="text-xs font-mono text-slate-400">{item.id}</span>
                <div className="flex-1 text-left">
                  <h3 className={`text-xl font-bold tracking-wide group-hover:translate-x-2 transition-transform uppercase ${active?.id === item.id ? 'text-primary' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>
                </div>
                <ArrowRight className={`w-5 h-5 text-secondary transition-all ${active?.id === item.id ? 'opacity-100 translate-x-0 rotate-90 lg:rotate-0' : 'opacity-0 -translate-x-4'} lg:block`} />
              </button>

              {/* MOBILE ONLY: Inline Accordion Content */}
              {active?.id === item.id && (
                <div className="lg:hidden mt-4 relative animate-fade-in">
                  <div className="relative bg-surface border border-border rounded-3xl p-6 overflow-hidden text-slate-900 shadow-xl flex flex-col gap-4">
                    <div className="absolute -right-8 -bottom-8 opacity-[0.05] scale-[3] rotate-12 text-primary">{item.icon}</div>
                    <div>
                      <div className={`inline-flex p-3 rounded-xl mb-4 shadow-sm bg-primary/10 text-primary`}>
                        {item.icon}
                      </div>
                      <h2 className="text-3xl font-bold mb-2 leading-tight text-slate-900">{item.stat}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                    </div>
                    <Link 
                      to={item.link}
                      className="w-full btn btn-primary py-3.5 rounded-full text-sm text-center block font-semibold transition-all hover:bg-secondary hover:text-white"
                    >
                      {item.btnText}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right: The Feature Hero (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-7 sticky top-12">
          {active && (
            <div className="relative animate-fade-in">
              <article className="relative bg-white border border-border rounded-[2rem] p-8 md:p-12 overflow-hidden min-h-[500px] flex flex-col justify-between text-slate-900 shadow-2xl">
                <div className="absolute -right-12 -bottom-12 opacity-[0.03] scale-[4] rotate-12 text-primary">
                  {active.icon}
                </div>

                <div>
                  <div className={`inline-flex p-4 rounded-2xl mb-8 shadow-sm bg-primary/10 text-primary`}>
                    {active.icon}
                  </div>
                  <div className="mb-4 inline-block px-3 py-1 rounded-full border border-border text-secondary bg-secondary/5 text-xs font-bold uppercase tracking-widest">
                    Key Performance Outcome
                  </div>
                  <h2 className="text-5xl font-bold mb-6 leading-tight text-slate-900">
                    {active.stat}
                  </h2>
                  <p className="text-xl text-slate-600 leading-relaxed max-w-lg font-medium">
                    {active.desc}
                  </p>
                </div>

                <div className="mt-12 flex items-center gap-8 border-t border-border pt-8">
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Join 500+ policy experts reviewing this sector</p>
                  <Link 
                    to={active.link}
                    className="ml-auto btn btn-primary px-8 py-3.5 rounded-full text-sm text-center font-semibold transition-all hover:bg-secondary hover:text-white"
                  >
                    {active.btnText}
                  </Link>
                </div>
              </article>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}