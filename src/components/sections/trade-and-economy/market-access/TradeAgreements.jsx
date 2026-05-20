import { Shield, TrendingUp, Handshake } from "lucide-react";

export default function TradeAgreements() {
  const agreements = [
    {
      name: "EU-India FTA",
      status: "In Progress",
      stats: "99%+ Access",
      desc: "The crown jewel of India's European strategy, offering unprecedented preferential access to the world's largest single market for 99%+ of Indian exports.",
      icon: Shield,
      color: "blue"
    },
    {
      name: "India-UK CETA",
      status: "Advanced Stages",
      stats: "USD 56B Trade",
      desc: "Aiming to double bilateral trade by 2030. Secures 99% duty-free access for Indian goods, while heavily liberalizing UK service and investment access into India.",
      icon: TrendingUp,
      color: "orange"
    },
    {
      name: "India-EFTA TEPA",
      status: "Signed",
      stats: "$100B Investment",
      desc: "Historic pact with Switzerland, Norway, Iceland, and Liechtenstein. Grants India 100% duty-free access on non-agricultural products (92.6% of total exports) in exchange for $100B in FDI.",
      icon: Handshake,
      color: "green"
    }
  ];

  return (
    <section id="agreements" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            The European Strategy
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Interlocking <span className="aura-text">Agreements</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The EU-India FTA sits at the center of a broader European geopolitical strategy, heavily synergized with agreements in the UK and EFTA blocs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {agreements.map((agr, idx) => {
            const Icon = agr.icon;
            return (
              <div key={idx} className="aura-card bg-white p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                    agr.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    agr.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    agr.status === 'Signed' ? 'bg-green-100 text-green-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {agr.status}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{agr.name}</h3>
                <div className="text-sm font-bold text-orange-600 tracking-wide uppercase mb-4">{agr.stats}</div>
                <p className="text-slate-600 leading-relaxed flex-1">
                  {agr.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
