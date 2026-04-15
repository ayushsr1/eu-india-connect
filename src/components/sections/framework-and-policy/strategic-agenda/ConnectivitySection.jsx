import { globalFlows } from "../../../../content/framework-and-policy/strategic-agenda/globalFlows";
import { ArrowRight, Globe2, Shield, Zap, Network, TrendingUp } from "lucide-react";

export default function GlobalArchitecture() {
  // Icon mapping for segments
  const getIcon = (id) => {
    const icons = {
      "01": Globe2,
      "02": Shield,
      "03": Zap,
      "04": Network,
    };
    const Icon = icons[id];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header with Orange Accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {globalFlows.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {globalFlows.title}
            <span className="block text-orange-500 mt-1">
              Architecture
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {globalFlows.description}
          </p>
        </div>

        {/* 4-Column Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {globalFlows.segments.map((s) => (
            <div 
              key={s.id} 
              className="group bg-gray-50 rounded-xl p-6 hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer"
            >
              {/* Header with ID and Tag */}
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-sm font-bold text-orange-500">
                  {s.id}
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wider bg-white px-2 py-0.5 rounded-full text-gray-500 group-hover:bg-orange-100 group-hover:text-orange-600 transition-colors">
                  {s.tag}
                </span>
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-2 mb-3">
                <div className="text-orange-500">
                  {getIcon(s.id)}
                </div>
                <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                  {s.title}
                </h3>
              </div>

              {/* Summary */}
              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                {s.summary}
              </p>

              {/* Stats */}
              <div className="space-y-3 mb-5">
                {s.stats.map((stat, i) => (
                  <div key={i} className="border-l-2 border-orange-200 group-hover:border-orange-500 pl-3 transition-colors">
                    <div className="text-lg font-bold text-blue-700 group-hover:text-orange-600 transition-colors">
                      {stat.val}
                    </div>
                    <div className="text-[9px] font-mono uppercase text-gray-400">
                      {stat.label}
                    </div>
                    {stat.sub && (
                      <div className="text-[8px] font-mono text-orange-400 mt-0.5">
                        {stat.sub}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2 pt-4 border-t border-gray-200">
                {s.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2 text-[10px] text-gray-500 group-hover:text-gray-600 transition-colors">
                    <span className="text-orange-500">→</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-4">
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              Verified Source: Joint Strategic Agenda 2030
            </span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              Ref: IP/26/184
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 opacity-70 group-hover:opacity-100 transition"></span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              System Sync: 27.01.2026
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}