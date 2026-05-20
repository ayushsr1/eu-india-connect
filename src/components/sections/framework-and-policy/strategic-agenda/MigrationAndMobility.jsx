import { Users, GraduationCap, Building2, TrendingUp } from "lucide-react";

export default function MigrationAndMobility() {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-aura-gradient opacity-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-orange-500 mb-4 block">
            Pillar 05
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            People-to-People <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Cooperation</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            The core enabler across all pillars: expanding skills mobility, promoting mutual understanding, and integrating business communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Demographic Contrast */}
          <div className="space-y-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">The Demographic Imperative</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">European Union (By 2050)</span>
                    <span className="text-orange-400 font-bold">30% Above Age 65</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">India (Current)</span>
                    <span className="text-orange-400 font-bold">65% Under Age 35</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
              <TrendingUp className="w-6 h-6 text-orange-400 shrink-0" />
              <p className="text-sm text-orange-200">
                This massive demographic contrast creates a natural synergy for workforce integration and specialized talent corridors.
              </p>
            </div>
          </div>

          {/* CAMM Framework */}
          <div className="space-y-6">
            <div className="aura-card bg-white p-8">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">The CAMM Framework</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Signed in 2016, the Common Agenda for Migration and Mobility (CAMM) is the foundational agreement ensuring the regular, well-managed migration of skilled workers between India and the EU.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Expanding Skills Mobility</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Promoting Joint Research</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700">Involving Business Communities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
