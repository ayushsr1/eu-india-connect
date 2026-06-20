import { tradeOverview } from "../../../../content/trade-and-economy/eu-india-trade/tradeOverview";

export default function TradeOverview() {
  return (
    <div className="w-full h-full">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-primary">
            Key Indicators
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            EU–India Economic Snapshot
          </h2>
          <p className="text-slate-500 mt-2 max-w-xl mx-auto">
            Latest data on trade, investment, and economic cooperation
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tradeOverview.map((item, index) => {
            const isBlue = index % 2 === 0;
            const hoverClass = isBlue
              ? "hover:bg-primary/10 hover:border-primary/20"
              : "hover:bg-secondary/10 hover:border-secondary/20";
            const textHoverClass = isBlue
              ? "group-hover:text-primary text-primary"
              : "group-hover:text-secondary text-secondary";

            return (
              <div
                key={index}
                className={`bg-surface rounded-xl p-6 text-center transition-all duration-300 border border-transparent hover:border cursor-pointer group ${hoverClass}`}
              >
                <div className={`text-3xl md:text-4xl font-bold transition-colors mb-2 ${textHoverClass}`}>
                  {item.value}
                </div>
                <div className="text-sm font-medium text-slate-800">
                  {item.label}
                </div>
                {item.note && (
                  <div className="text-sm font-medium text-slate-500 mt-2">
                    {item.note}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}