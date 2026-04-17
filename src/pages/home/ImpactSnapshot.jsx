import React, { useState } from 'react';
import { Shield, Cpu, Leaf, Landmark, Smartphone, Anchor, Tractor, Scale, ArrowRight } from 'lucide-react';

const outcomes = [
  { 
    id: "01", 
    stat: "Trade & GI", 
    title: "FTA Milestone", 
    desc: "Implementing the historic Free Trade Agreement and concluding a dedicated Agreement on Geographical Indications to protect iconic products.", 
    icon: <Scale className="w-8 h-8" />, 
    color: "bg-blue-500" 
  },
  { 
    id: "02", 
    stat: "Chips & AI", 
    title: "Critical Tech", 
    desc: "Operationalizing the Semiconductor MoU and establishing EU-India Innovation Hubs for AI, Quantum, and Biotech projects.", 
    icon: <Cpu className="w-8 h-8" />, 
    color: "bg-orange-500" 
  },
  { 
    id: "03", 
    stat: "Green H2", 
    title: "Clean Transition", 
    desc: "Activating the Green Hydrogen Task Force and Wind Business Summit to accelerate the decarbonization of heavy industries.", 
    icon: <Leaf className="w-8 h-8" />, 
    color: "bg-blue-400" 
  },
  { 
    id: "04", 
    stat: "Connectivity", 
    title: "IMEC & Corridors", 
    desc: "Diversifying trade routes through the India-Middle East-Europe Economic Corridor and the Blue Raman submarine cable system.", 
    icon: <Anchor className="w-8 h-8" />, 
    color: "bg-orange-400" 
  },
  { 
    id: "05", 
    stat: "Talent", 
    title: "Skills Mobility", 
    desc: "Launching the first European Legal Gateway Office in India to support the movement of ICT workers and academics.", 
    icon: <Smartphone className="w-8 h-8" />, 
    color: "bg-blue-600" 
  },
];
export default function StrategicNexus() {
  const [active, setActive] = useState(outcomes[0]);

  return (
      <div className="section section-container bg-gradient-to-r from-blue-900 to-orange-800 text-white">
        
        {/* Header Section */}
        <div className="mb-16 border-l-4 border-orange-500 px-6">
          <h2 className="text-sm uppercase tracking-[0.3em] text-orange-200 font-bold mb-2">FTA 2026 Strategy</h2>
          <p className="text-4xl md:text-6xl font-black tracking-tight text-white">The Pillars of <span className="text-orange-300 italic">Alignment</span></p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: The Navigation Stack (List Item / Menu) */}
          <div className="lg:col-span-5 space-y-4">
            {outcomes.map((item) => (
              <button
                key={item.id}
                onMouseEnter={() => setActive(item)}
                onClick={() => setActive(item)}
                className={`w-full flex items-center gap-6 p-6 rounded-2xl transition-all duration-300 group ${
                  active.id === item.id 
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
                <ArrowRight className={`w-5 h-5 text-orange-400 transition-all ${active.id === item.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} />
              </button>
            ))}
          </div>

          {/* Right: The Feature Hero (Dynamic Display) */}
          <div className="lg:col-span-7 sticky top-12">
            <div className="relative group">
              {/* Decorative Glow */}
              <div className={`absolute -inset-1 rounded-[2.5rem] blur-2xl opacity-20 transition-colors duration-700 ${active.color}`} />
              
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] p-8 md:p-12 overflow-hidden min-h-[450px] flex flex-col justify-between text-white shadow-2xl">
                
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

              </div>
            </div>
          </div>
        </div>
      </div>
  );
}