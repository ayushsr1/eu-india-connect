import React from 'react';
import { Plane, Users, Briefcase, GraduationCap } from 'lucide-react';

export default function MobilityOverview({ stats }) {
  const getIcon = (label) => {
    if (label.includes("Citizens")) return <Users className="w-5 h-5 text-blue-400" />;
    if (label.includes("Visas")) return <Plane className="w-5 h-5 text-orange-400" />;
    return <GraduationCap className="w-5 h-5 text-emerald-400" />;
  };

  return (
    <section className="relative pt-32 pb-24 bg-slate-950 overflow-hidden">
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-orange-950/20" />
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
      
      {/* Soft color blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/10 to-orange-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-md backdrop-blur-sm">
          <Plane className="w-4 h-4 animate-pulse text-blue-400" />
          <span>Talent Corridors</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-orange-400">
            Talent & Mobility
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed mb-12 max-w-3xl mx-auto">
          Building the most consequential people-to-people infrastructure in the world. Empowering students, researchers, and professionals to cross borders, share knowledge, and drive joint prosperity.
        </p>

        {/* Hero Stats Block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="group relative bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-slate-800/80 hover:border-slate-700/80 hover:bg-slate-900/60 hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-300 overflow-hidden"
            >
              {/* Card border glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">
                  {stat.value}
                </div>
                <div className="w-9 h-9 rounded-xl bg-slate-800/50 flex items-center justify-center border border-slate-700/50 group-hover:border-slate-600 transition-colors">
                  {getIcon(stat.label)}
                </div>
              </div>
              <div className="text-xs font-black text-white uppercase tracking-wider mb-2">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
