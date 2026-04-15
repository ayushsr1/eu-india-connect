import { tradeSectors } from "../../../../content/trade-and-economy/eu-india-trade/tradeSectors";

export default function SectorBreakdown() {
  return (
    <section className="py-2 md:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Sector Analysis
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Key Sectors in EU–India Trade
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Several industries are expected to benefit from deeper trade integration
            between India and the European Union, particularly under the proposed
            Free Trade Agreement.
          </p>
        </div>

        {/* Cards Grid - Equal height */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tradeSectors.map((sector, i) => (
            <div
              key={i}
              className="group bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg hover:border-orange-200 transition-all duration-300 flex flex-col h-full"
            >
              {/* Icon (if exists) */}
              {sector.icon && (
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                  {sector.icon}
                </div>
              )}
              
              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                {sector.title}
              </h3>

              {/* Description - flex-grow ensures equal height */}
              <p className="text-gray-500 text-sm leading-relaxed flex-grow">
                {sector.description}
              </p>

              {/* Optional stat or tag */}
              {sector.tag && (
                <span className="mt-4 inline-block text-xs font-mono text-orange-600 bg-orange-50 px-2 py-1 rounded-full self-start">
                  {sector.tag}
                </span>
              )}

              {/* Hover indicator */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-orange-600 font-medium">Explore sector →</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}