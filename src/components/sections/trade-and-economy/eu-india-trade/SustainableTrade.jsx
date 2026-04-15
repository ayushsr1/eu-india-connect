import { sustainableTrade } from "../../../../content/trade-and-economy/eu-india-trade/sustainableTrade";
import { useState } from "react";

const TAG = {
  climate: "bg-green-50 text-green-700 border-green-100",
  trade: "bg-blue-50 text-blue-700 border-blue-100",
  tech: "bg-violet-50 text-violet-700 border-violet-100",
  finance: "bg-yellow-50 text-yellow-700 border-yellow-100",
  carbon: "bg-orange-50 text-orange-700 border-orange-100",
  infra: "bg-purple-50 text-purple-700 border-purple-100",
};

const DOT = {
  high: "bg-green-500",
  medium: "bg-amber-500",
  growing: "bg-blue-500",
};

export default function SustainableTrade() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header - Centered with orange accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Green Transition
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Sustainable Trade & Green Transition
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            EU–India economic cooperation increasingly focuses on sustainability,
            climate action and clean industrial technologies to support long-term
            economic growth.
          </p>
        </div>

        {/* Heat Visualization - Orange gradient */}
        <div className="mb-8">
          <div className="flex items-end gap-1 h-32">
            {sustainableTrade.map((item, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg transition-all duration-300 cursor-pointer hover:opacity-80"
                style={{
                  height: `${Math.round(item.heat * 0.9)}px`,
                  background: `linear-gradient(to top, #f97316, #f59e0b)`,
                  opacity: hoveredIndex === i ? 1 : 0.7,
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                title={item.title}
              />
            ))}
          </div>

          <div className="flex gap-1 mt-3">
            {sustainableTrade.map((item, i) => (
              <div
                key={i}
                className={`flex-1 text-center text-[10px] font-mono uppercase tracking-wide truncate transition-colors ${
                  hoveredIndex === i ? "text-orange-600 font-semibold" : "text-gray-400"
                }`}
              >
                {item.tagLabel}
              </div>
            ))}
          </div>
        </div>

        {/* Table rows - Clean design */}
        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm">
          {sustainableTrade.map((item, i) => (
            <div
              key={i}
              className={`grid border-b last:border-b-0 border-gray-100 transition-all duration-200 ${
                hoveredIndex === i ? "bg-orange-50" : "hover:bg-gray-50"
              }`}
              style={{ gridTemplateColumns: "60px 1fr 1.2fr 100px" }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Index */}
              <div className={`flex items-center justify-center text-xs font-mono border-r border-gray-100 ${
                hoveredIndex === i ? "text-orange-600 font-semibold" : "text-gray-400"
              }`}>
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Title */}
              <div className="px-5 py-4 border-r border-gray-100">
                <h3 className={`font-semibold mb-2 transition-colors ${
                  hoveredIndex === i ? "text-orange-600" : "text-gray-900"
                }`}>
                  {item.title}
                </h3>
                <span className={`inline-block text-[10px] font-mono uppercase tracking-wide px-2 py-1 rounded-full border ${TAG[item.tag]}`}>
                  {item.tagLabel}
                </span>
              </div>

              {/* Description */}
              <div className="px-5 py-4 border-r border-gray-100">
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>

              {/* Impact */}
              <div className="flex items-center justify-center gap-2">
                <div className={`w-2 h-2 rounded-full ${DOT[item.impact]}`} />
                <span className={`text-[10px] font-mono uppercase tracking-wide ${
                  hoveredIndex === i ? "text-orange-500" : "text-gray-400"
                }`}>
                  {item.impactLabel}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer with orange accent */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex gap-4">
            <span className="text-gray-400">🌱 EU Green Deal</span>
            <span className="text-gray-400">🇮🇳 India Net Zero 2070</span>
            <span className="text-gray-400">🌍 CBAM Cooperation</span>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-medium transition-colors"
          >
            Full green roadmap
            <span className="text-sm">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}