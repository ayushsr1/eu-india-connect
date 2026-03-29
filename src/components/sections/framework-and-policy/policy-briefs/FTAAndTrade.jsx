import { ftaTrade } from "../../../../content/framework-and-policy/policy-briefs/ftaAndTrade";
import { useState } from "react";
import { ArrowRight, TrendingUp, Shield, Zap, ChevronRight, CheckCircle2, Globe2, Package, DollarSign } from "lucide-react";

export default function FTAArchitecture() {
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const getIcon = (tag) => {
    if (tag === "25%") return <TrendingUp className="w-4 h-4" />;
    if (tag === "Business") return <Package className="w-4 h-4" />;
    if (tag === "Carbon") return <Zap className="w-4 h-4" />;
    return <Globe2 className="w-4 h-4" />;
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header with Orange Accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            FTA Architecture
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {ftaTrade.title}
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Comprehensive framework for EU-India trade cooperation with real-time implementation tracking
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full opacity-70 group-hover:opacity-100 transition"></div>
              <div className="w-2 h-2 bg-orange-500 rounded-full opacity-70 group-hover:opacity-100 transition" style={{ animationDelay: "0.5s" }}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full opacity-70 group-hover:opacity-100 transition" style={{ animationDelay: "1s" }}></div>
            </div>
            <span className="text-xs font-mono text-gray-600">Status: Live | Carbon Compliance Active</span>
          </div>
        </div>

        {/* Cards Stack */}
        <div className="space-y-5 mb-12">
          {ftaTrade.segments.map((segment, index) => {
            const isExpanded = expandedCard === segment.id;
            return (
              <div 
                key={segment.id}
                className={`bg-gray-50 rounded-xl border transition-all duration-300 cursor-pointer ${
                  isExpanded 
                    ? "border-orange-300 shadow-lg shadow-orange-100/50 bg-orange-50/30" 
                    : "border-gray-200 hover:border-orange-200 hover:shadow-md"
                }`}
                onClick={() => toggleExpand(segment.id)}
              >
                {/* Header Bar */}
                <div className="flex items-center justify-between p-5">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isExpanded ? "bg-orange-100" : "bg-white border border-gray-200"
                    }`}>
                      {getIcon(segment.tag)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-orange-500">
                          {segment.id}
                        </span>
                        <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          isExpanded 
                            ? "bg-orange-100 text-orange-700 border-orange-200" 
                            : "bg-white text-gray-600 border-gray-200"
                        }`}>
                          {segment.tag}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-800">
                        {segment.title}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                    isExpanded ? "rotate-90 text-orange-500" : ""
                  }`} />
                </div>

                {/* Expanded Content */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                }`}>
                  <div className="p-5 pt-0 border-t border-gray-200 mt-2">
                    <p className="text-gray-700 leading-relaxed mb-5">
                      {segment.summary}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                      {segment.stats.map((stat, i) => (
                        <div key={i} className="bg-white rounded-lg p-3 text-center border border-gray-200">
                          <div className="text-lg font-bold text-blue-700">
                            {stat.val}
                          </div>
                          <div className="text-[10px] font-mono uppercase text-gray-600">
                            {stat.label}
                          </div>
                          <div className="text-[8px] text-orange-500 mt-0.5">
                            {stat.sub}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bullet Points */}
                    <div className="space-y-2">
                      {segment.bullets.map((bullet, i) => (
                        <div key={i} className="flex items-start gap-2 p-2 bg-white rounded-lg border border-gray-200">
                          <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-4">
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-500">
              EU-India FTA Dashboard | CBAM Compliance Terminal
            </span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-500">
              Verified: MoCI + DG Trade 2026
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 opacity-70 group-hover:opacity-100 transition"></span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-orange-600">
              SYNC: 18.03.2026
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}