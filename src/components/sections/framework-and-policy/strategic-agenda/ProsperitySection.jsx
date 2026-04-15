import { ftaHighlights, investmentData } from "../../../../content/framework-and-policy/strategic-agenda/prosperity";
import { ArrowRight, TrendingUp, Shield, AlertCircle, CheckCircle2 } from "lucide-react";

export default function ProsperitySection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* SECTION 1: THE FTA DASHBOARD */}
        <div className="mb-20">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
              {ftaHighlights.kicker}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              {ftaHighlights.title}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {ftaHighlights.description}
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
            {ftaHighlights.stats.map((stat, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer group">
                <div className="text-2xl md:text-3xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Sectoral Gains Table */}
          <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-200 bg-white">
                    <th className="p-5 font-mono text-[10px] uppercase tracking-wider text-orange-500">Sectoral Impact</th>
                    <th className="p-5 font-mono text-[10px] uppercase tracking-wider text-orange-500">Tariff Shift</th>
                    <th className="p-5 font-mono text-[10px] uppercase tracking-wider text-orange-500">Market Advantage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {ftaHighlights.sectoralGains.map((item, i) => (
                    <tr key={i} className="group hover:bg-orange-50/30 transition-colors">
                      <td className="p-5">
                        <div className="font-semibold text-gray-800">{item.sector}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{item.timeline}</div>
                      </td>
                      <td className="p-5 font-mono text-sm font-semibold text-orange-600">{item.change}</td>
                      <td className="p-5 text-sm text-gray-500 italic">"{item.detail}"</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-[10px] text-gray-400 text-center">
            * Based on Jan 2026 Press Release: EU and India conclude historic FTA
          </p>
        </div>

        <div className="border-t border-gray-100 my-16" />

        {/* SECTION 2: INVESTMENT CLIMATE */}
        <div>
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
              {investmentData.kicker}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
              The Investment Climate
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              European FDI in India has surged over 100% in the last decade, with FY2026 expected to set new records.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
            {investmentData.metrics.map((m, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 transition-all duration-300 group">
                <div className="text-xs font-mono uppercase tracking-wider text-orange-500 mb-2">
                  {m.label}
                </div>
                <div className="text-3xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-1">
                  {m.value}
                </div>
                <div className="text-[10px] text-gray-400">
                  {m.period}
                </div>
              </div>
            ))}
          </div>

          {/* Description + Challenges Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-xl p-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <h3 className="font-semibold text-gray-800">Growth Trajectory</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {investmentData.description}
              </p>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  <span className="text-sm text-gray-600">67% of EU FDI in India recorded in last decade</span>
                </div>
              </div>
            </div>

            {/* Risk & Regulatory Watch */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 border border-orange-100">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-orange-600" />
                <h3 className="font-semibold text-gray-800">Risk & Regulatory Watch</h3>
              </div>
              <ul className="space-y-3">
                {investmentData.challenges.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-600">
                    <span className="text-orange-500">→</span> {c}
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white rounded-lg border border-orange-100">
                <p className="text-xs text-gray-600 leading-relaxed">
                  <strong className="text-orange-600">Investment Protection Agreement</strong> — Negotiations are ongoing to provide high, predictable standards for investors.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
          <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
            Source: FEBI Survey 2026 · EU-India FTA Official Documentation
          </span>
          <a href="#" className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
            Download Full Report
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

      </div>
    </section>
  );
}