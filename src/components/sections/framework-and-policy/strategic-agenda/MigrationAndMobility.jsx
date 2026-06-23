import { Users, GraduationCap, Building2, TrendingUp } from "lucide-react";

export default function MigrationAndMobility() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200 dark:border-slate-800">
      <div className="absolute inset-0 bg-aura-gradient opacity-5 dark:opacity-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-orange-500 mb-4 block">
            Pillar 05
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            People-to-People <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-600 dark:from-blue-400 dark:to-orange-400">Cooperation</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            The core enabler across all pillars: expanding skills mobility, promoting mutual understanding, and integrating business communities.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Demographic Contrast */}
          <div className="space-y-8">
            <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl shadow-sm dark:shadow-none">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">The Demographic Imperative</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-slate-600 dark:text-slate-300">European Union (By 2050)</span>
                    <span className="text-orange-600 dark:text-orange-400 font-bold">30% Above Age 65</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                    <div className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2 font-medium">
                    <span className="text-slate-600 dark:text-slate-300">India (Current)</span>
                    <span className="text-orange-600 dark:text-orange-400 font-bold">65% Under Age 35</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2">
                    <div className="bg-orange-600 dark:bg-orange-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 p-4 rounded-xl bg-orange-50 dark:bg-orange-500/10 border border-orange-200 dark:border-orange-500/20">
              <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400 shrink-0" />
              <p className="text-sm text-orange-800 dark:text-orange-200 font-semibold">
                This massive demographic contrast creates a natural synergy for workforce integration and specialized talent corridors.
              </p>
            </div>
          </div>

          {/* CAMM Framework */}
          <div className="space-y-6">
            <div className="aura-card bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 p-8 rounded-3xl shadow-sm dark:shadow-none">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">The CAMM Framework</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-medium">
                Signed in 2016, the Common Agenda for Migration and Mobility (CAMM) is the foundational agreement ensuring the regular, well-managed migration of skilled workers between India and the EU.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Expanding Skills Mobility</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Promoting Joint Research</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400 flex items-center justify-center">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">Involving Business Communities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
