import { ArrowDown, BarChart3, Building2, Globe } from "lucide-react";

export default function MarketAccessHero() {
  const stats = [
    { label: "Bilateral Trade", value: "$136B+", icon: BarChart3 },
    { label: "EU Firms in India", value: "6,000+", icon: Building2 },
    { label: "Projected FTA Tariff Cuts", value: "90%+", icon: Globe },
  ];

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-aura-gradient opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
            EU-India Comprehensive Economic Area
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Strategic Market Access &amp;<br/>
            Bilateral Cooperation
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Explore key trade corridors, market entry frameworks, and parallel negotiation tracks shaping the economic partnership between the EU and India.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 text-center">
                <Icon className="w-8 h-8 text-orange-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-slate-400 uppercase tracking-wide">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#goods" className="aura-btn inline-flex items-center gap-2">
            Trade in Goods <ArrowDown className="w-4 h-4" />
          </a>
          <a href="#services" className="px-6 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-colors inline-flex items-center gap-2">
            Trade in Services <ArrowDown className="w-4 h-4" />
          </a>
          <a href="#agreements" className="px-6 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-colors inline-flex items-center gap-2">
            Bilateral Agreements <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
