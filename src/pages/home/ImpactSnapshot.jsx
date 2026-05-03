import React, { useState } from 'react';
import { Shield, Cpu, Leaf, Landmark, Smartphone, Anchor, Tractor, Scale, ArrowRight } from 'lucide-react';

const outcomes = [
  {
    id: "01",
    stat: "FTA & Investment",
    title: "Trade Expansion",
    desc: "Implementing the EU–India Free Trade Agreement, Investment Protection Agreement, and GI framework to unlock trade, protect investors, and boost market access.",
    icon: <Scale className="w-8 h-8" />,
    color: "bg-blue-500"
  },
  {
    id: "02",
    stat: "AI & Semiconductors",
    title: "Critical Technologies",
    desc: "Advancing cooperation in AI, quantum, and semiconductors through Innovation Hubs, joint R&D, and resilient supply chain development.",
    icon: <Cpu className="w-8 h-8" />,
    color: "bg-orange-500"
  },
  {
    id: "03",
    stat: "Climate & Carbon",
    title: "Green Transition",
    desc: "Strengthening cooperation on green hydrogen, carbon markets (ETS & CCTS), and industrial decarbonisation to accelerate net-zero goals.",
    icon: <Leaf className="w-8 h-8" />,
    color: "bg-blue-400"
  },
  {
    id: "04",
    stat: "IMEC & Digital Corridors",
    title: "Global Connectivity",
    desc: "Expanding connectivity through IMEC, green shipping corridors, and secure digital infrastructure like the Blue Raman cable system.",
    icon: <Anchor className="w-8 h-8" />,
    color: "bg-orange-400"
  },
  {
    id: "05",
    stat: "Mobility & Skills",
    title: "Talent Exchange",
    desc: "Facilitating movement of students, researchers, and professionals through EU Talent Pool, Erasmus+, and the Legal Gateway Office in India.",
    icon: <Smartphone className="w-8 h-8" />,
    color: "bg-blue-600"
  },
];

export default function StrategicNexus() {
  const [active, setActive] = useState(
    typeof window !== 'undefined' && window.innerWidth >= 1024 ? outcomes[0] : null
  );

  return (
    <section className="section section-container bg-gradient-to-r from-blue-900 to-orange-800 text-white">

      {/* Header Section */}
      <header className="mb-16 border-l-4 border-orange-500 px-6">
        <h2 className="text-sm uppercase tracking-[0.3em] text-orange-200 font-bold mb-2">FTA 2026 Strategy</h2>
        <p className="text-4xl md:text-6xl font-black tracking-tight text-white">The Pillars of <span className="text-orange-300 italic">Alignment</span></p>
      </header>

      <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left: The Navigation Stack (List Item / Menu) */}
          <nav aria-label="Impact Outcomes" className="lg:col-span-5 space-y-4">
            {outcomes.map((item) => (
              <div key={item.id} id={`mobile-snapshot-${item.id}`} className="scroll-mt-24">
                <button
                  onMouseEnter={() => { if (typeof window !== 'undefined' && window.innerWidth >= 1024) setActive(item); }}
                  onClick={(e) => { 
                    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
                    const isClosing = isMobile && active?.id === item.id;
                    setActive(isClosing ? null : item); 
                    if (!isClosing && isMobile) {
                      setTimeout(() => document.getElementById(`mobile-snapshot-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
                    }
                  }}
                  className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all duration-300 group ${
                    active?.id === item.id 
                    ? 'bg-gradient-to-r from-white/10 to-transparent border-white/20 shadow-lg border-l-4 border-l-orange-500' 
                    : 'bg-transparent border-transparent opacity-60 hover:opacity-100'
                  } border`}
                >
                  <span className="text-xs font-mono text-white/50">{item.id}</span>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold tracking-wide group-hover:translate-x-2 transition-transform uppercase text-white">
                      {item.title}
                    </h3>
                  </div>
                  <ArrowRight className={`w-5 h-5 text-orange-400 transition-all ${active?.id === item.id ? 'opacity-100 translate-x-0 rotate-90 lg:rotate-0' : 'opacity-0 -translate-x-4'} lg:block`} />
                </button>

                {/* MOBILE ONLY: Inline Accordion Content */}
                {active?.id === item.id && (
                  <div className="lg:hidden mt-4 relative group">
                    <div className={`absolute inset-0 rounded-[2rem] blur-xl opacity-20 transition-colors duration-700 ${item.color}`} />
                    <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 overflow-hidden text-white shadow-xl flex flex-col gap-4">
                      <div className="absolute -right-8 -bottom-8 opacity-[0.03] scale-[3] rotate-12">{item.icon}</div>
                      <div>
                        <div className={`inline-flex p-3 rounded-xl mb-4 shadow-inner ${item.color} text-white`}>
                          {item.icon}
                        </div>
                        <br />
                        <h2 className="text-3xl font-black mb-2 leading-tight text-white">{item.stat}</h2>
                        <p className="text-sm text-white/80 leading-relaxed">{item.desc}</p>
                      </div>
                      <button className="w-full bg-white text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white transition-all text-sm mt-2">
                        View Data Case
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right: The Feature Hero (Dynamic Display - Desktop Only) */}
          <div className="hidden lg:block lg:col-span-7 sticky top-12">
            {active && (
              <div className="relative group">
                {/* Decorative Glow */}
                <div className={`absolute -inset-1 rounded-[2.5rem] blur-2xl opacity-20 transition-colors duration-700 ${active.color}`} />

            <article className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 md:p-12 overflow-hidden min-h-[450px] flex flex-col justify-between text-white shadow-2xl">

              {/* Large Background Icon Decor */}
              <div className="absolute -right-12 -bottom-12 opacity-[0.03] scale-[4] rotate-12">
                {active.icon}
              </div>

              <div>
                <div className={`inline-flex p-4 rounded-2xl mb-8 shadow-inner ${active.color} text-white`}>
                  {active.icon}
                </div>
                <div className="mb-4 inline-block px-3 py-1 rounded-full border border-white/30 text-orange-300 bg-white/5 text-xs font-bold uppercase tracking-widest">
                  Key Performance Outcome
                </div>
                <h2 className="text-5xl font-black mb-6 leading-tight text-white">
                  {active.stat}
                </h2>
                <p className="text-xl text-white/80 leading-relaxed max-w-lg">
                  {active.desc}
                </p>
              </div>

              <div className="mt-12 flex items-center gap-8 border-t border-white/5 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0f172a] bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                      EU
                    </div>
                  ))}
                </div>
                <p className="text-sm text-white/70 font-medium">Join 500+ policy experts reviewing this sector</p>
                <button className="ml-auto bg-white text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-orange-500 hover:text-white hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.8)] transition-all">
                  View Data Case
                </button>
              </div>

            </article>
            </div>
            )}
          </div>
        </div>
      </section>
  );
}