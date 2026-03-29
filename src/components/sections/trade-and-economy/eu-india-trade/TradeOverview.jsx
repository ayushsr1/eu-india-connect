import { tradeOverview } from "../../../../content/trade-and-economy/eu-india-trade/tradeOverview";

export default function TradeOverview() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            Key Indicators
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            EU–India Economic Snapshot
          </h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            Latest data on trade, investment, and economic cooperation
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tradeOverview.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer group"
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors mb-2">
                {item.value}
              </div>
              <div className="text-sm font-medium text-gray-800">
                {item.label}
              </div>
              {item.note && (
                <div className="text-xs text-gray-400 mt-2">
                  {item.note}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}