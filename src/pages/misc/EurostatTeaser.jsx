import { TrendingUp, BarChart3, ExternalLink, ArrowUpRight } from 'lucide-react';
import SEO from "../../../src/components/common/SEO"

export default function EurostatTeaser() {
  return (
    <div className="max-w-4xl mx-auto my-12 p-8 rounded-[2.5rem] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 border border-white/10 shadow-2xl relative overflow-hidden">
      <SEO
        title="Eurostat Live Pulse: EU Economic & Trade Intelligence 2026"
        description="Access real-time EU economic data, inflation rates, labor markets, industrial production, and trade statistics straight from the official European Statistical Monitor."
        canonical="https://euindiaconnect.com/misc/eu-stats"
      />
      
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase border border-blue-500/30 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" /> Eurostat Live Pulse
          </span>
          <span className="text-xs text-slate-400 font-mono">Updated Daily • No Login Required</span>
        </div>

        <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3">
          European Economic & Trade Intelligence
        </h3>
        <p className="text-slate-300 text-sm max-w-xl mb-8 leading-relaxed">
          Get real-time snapshots of EU inflation, industrial production, labor markets, and trade flows directly from the official European Statistical Monitor.
        </p>

        {/* Mini stat preview badges (The "Whoa" factor) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
            <p className="text-xs text-slate-400 font-medium">EU Inflation Rate</p>
            <p className="text-xl font-bold text-white mt-1 flex items-center gap-2">
              ~3.0% <span className="text-xs text-emerald-400 font-normal">Stable</span>
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
            <p className="text-xs text-slate-400 font-medium">Unemployment Rate</p>
            <p className="text-xl font-bold text-white mt -1 flex items-center gap-2">
              ~6.0% <span className="text-xs text-blue-400 font-normal">Tracked</span>
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
            <p className="text-xs text-slate-400 font-medium">Green Energy Share</p>
            <p className="text-xl font-bold text-white mt-1 flex items-center gap-2">
              ~53%+ <span className="text-xs text-emerald-400 font-normal">High</span>
            </p>
          </div>
        </div>

        {/* Action button that triggers user click desire */}
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://ec.europa.eu/eurostat/cache/dashboard/european-statistical-monitor/#/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg inline-flex items-center gap-2 group"
          >
            Launch Full Interactive Monitor 
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}