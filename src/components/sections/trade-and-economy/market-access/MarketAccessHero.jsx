import { ArrowDown, BarChart3, Car, Globe } from "lucide-react";

export default function MarketAccessHero() {
  const stats = [
    { label: "Bilateral Trade Value", value: "USD 56B", icon: BarChart3 },
    { label: "Automotive Market", value: "4M+ Vehicles", icon: Car },
    { label: "Tariff-Free Access", value: "99%+", icon: Globe },
  ];

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-aura-gradient opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
            EU-India Comprehensive Agreement
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">99%+ Market Access</span><br/>
            for Indian Exports
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Unprecedented integration across goods, services, and talent, opening the European market to India's most critical high-growth sectors.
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
            Goods Market Access <ArrowDown className="w-4 h-4" />
          </a>
          <a href="#services" className="px-6 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-colors inline-flex items-center gap-2">
            Services & IT <ArrowDown className="w-4 h-4" />
          </a>
          <a href="#agreements" className="px-6 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 transition-colors inline-flex items-center gap-2">
            Trade Agreements <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
