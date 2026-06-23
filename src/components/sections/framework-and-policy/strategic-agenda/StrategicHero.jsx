import { Target, Calendar, ClipboardCheck } from "lucide-react";

export default function StrategicHero() {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/85 dark:border-slate-900">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 via-white to-orange-50/50 dark:from-blue-950/20 dark:via-slate-950 dark:to-orange-950/10" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl text-center">
        <span className="text-orange-600 dark:text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
          The 16th EU-India Summit
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight max-w-5xl mx-auto break-words">
          Towards 2030: <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-600 dark:from-blue-400 dark:to-orange-400">Joint Comprehensive Strategic Agenda</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-16 font-medium">
          The official framework guiding the geopolitical and economic cooperation between the European Union and India over the next decade.
        </p>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          <div className="bg-slate-50/80 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 flex flex-col items-center justify-center shadow-sm dark:shadow-none">
            <Target className="w-6 h-6 text-blue-600 dark:text-blue-400 mb-2" />
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 block mb-1">
              5 Core Pillars
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Strategic Areas
            </span>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 flex flex-col items-center justify-center shadow-sm dark:shadow-none">
            <Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400 mb-2" />
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 dark:from-orange-400 dark:to-amber-400 block mb-1">
              Towards 2030
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Roadmap Timeline
            </span>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all duration-300 flex flex-col items-center justify-center shadow-sm dark:shadow-none">
            <ClipboardCheck className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mb-2" />
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 block mb-1">
              Bilateral Steering
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Council Monitored
            </span>
          </div>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href="#geopolitical-grid"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("geopolitical-grid")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-3.5 rounded-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_10px_30px_rgba(29,78,216,0.3)] transition-all transform active:scale-95 text-xs font-black uppercase tracking-wider"
          >
            Explore Geopolitical Grid
          </a>
          <a
            href="/framework-and-policy/policy-briefs"
            className="px-8 py-3.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200/90 border border-slate-200 text-slate-800 dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white transition-all text-xs font-black uppercase tracking-wider"
          >
            Read Policy Briefs
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center">
          <a
            href="#geopolitical-grid"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("geopolitical-grid")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-white transition-colors animate-bounce"
            aria-label="Scroll Down"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

