import { Cpu, Handshake, Eye } from "lucide-react";

export default function ImplementationFramework() {
  const mechanisms = [
    {
      title: "Trade & Technology Council (TTC)",
      scope: "Prosperity, Sustainability, Tech & Innovation",
      desc: "High-level forum to drive the first two pillars, focusing on digital infrastructure, green energy, and critical supply chains.",
      icon: Cpu,
      color: "blue"
    },
    {
      title: "Strategic Dialogue",
      scope: "Security, Defence, Connectivity",
      desc: "Ministerial-level mechanism guiding the geopolitical alignment, military cooperation, and joint global issue responses.",
      icon: Handshake,
      color: "orange"
    },
    {
      title: "Strategic Partnership Review",
      scope: "Joint Implementation Committee",
      desc: "The overarching senior officials' framework acting as the monitoring body to track progress and report back to ministerial fora.",
      icon: Eye,
      color: "green"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Governance
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Implementation <span className="aura-text">Framework</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            How the 2030 vision is executed: a tri-level governance structure designed to ensure accountability and strategic momentum.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {mechanisms.map((mech, idx) => {
            const Icon = mech.icon;
            return (
              <div key={idx} className="aura-card p-8 bg-white flex flex-col hover:-translate-y-2 transition-transform">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  mech.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  mech.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{mech.title}</h3>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">{mech.scope}</div>
                <p className="text-slate-600 leading-relaxed flex-1">{mech.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
