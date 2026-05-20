import { Briefcase, ArrowRight, Network, Rocket, Globe } from "lucide-react";

export default function SMEOpportunities() {
  const opportunities = [
    {
      title: "Global Supply Chain Integration",
      desc: "European multinationals looking for 'China+1' alternatives are actively seeking Indian SME partners for component manufacturing and IT services.",
      icon: Network,
      color: "blue"
    },
    {
      title: "Digital Trade & Services",
      desc: "Reduced data localization requirements and streamlined digital trade rules allow small Indian tech firms to seamlessly service EU clients.",
      icon: Globe,
      color: "orange"
    },
    {
      title: "Tech Transfer & Joint Ventures",
      desc: "Special provisions for SME joint ventures, allowing Indian firms to access advanced European green-tech and precision manufacturing technologies.",
      icon: Rocket,
      color: "green"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            SME Integration
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            MSME Supply Chain <span className="aura-text">Opportunities</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Small and Medium Enterprises are the backbone of both economies. The FTA includes a dedicated MSME chapter to cut red tape, simplify origin rules, and integrate small businesses into global value chains.
          </p>
        </div>

        {/* Opportunity Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {opportunities.map((opt, idx) => {
            const Icon = opt.icon;
            return (
              <div key={idx} className="aura-card p-8 bg-white flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  opt.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  opt.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{opt.title}</h3>
                <p className="text-slate-600 mb-6 flex-1">{opt.desc}</p>
                
                <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-primary group">
                  Explore pathways
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Feature Box */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-aura-gradient opacity-10" />
          <Briefcase className="w-12 h-12 text-orange-500 mx-auto mb-6 relative z-10" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 relative z-10">
            Simplified Rules of Origin for SMEs
          </h3>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8 relative z-10">
            The agreement drastically simplifies the proof of origin process, allowing small businesses to self-certify their products without expensive legal and administrative overhead, ensuring they can actually utilize the zero-tariff benefits.
          </p>
          <button className="aura-btn relative z-10">
            Download MSME Guidebook
          </button>
        </div>

      </div>
    </section>
  );
}