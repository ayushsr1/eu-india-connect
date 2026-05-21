import { Cpu, Network, Lightbulb, Biohazard } from "lucide-react";

export default function TechAndInnovation() {
  const hubs = [
    { title: "Artificial Intelligence", icon: Network },
    { title: "Quantum Technology", icon: Lightbulb },
    { title: "Advanced Semiconductors", icon: Cpu },
    { title: "Biotechnologies", icon: Biohazard },
  ];

  return (
    <section className="py-20 bg-gray-50 border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Pillar 02
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Technology & <span className="aura-text">Innovation</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Includes critical and emerging technologies, digital infrastructure, and cross-border research cooperation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aura-card bg-white p-10 flex flex-col justify-center">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">AI Regulation & Governance</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              While technological cooperation can meet with some reluctance, AI regulation is a powerful area for constructive alignment. The <strong className="text-slate-900">AI Impact Summit 2026</strong> in Delhi demonstrated the shared commitment to inclusive and responsible AI frameworks.
            </p>
            <div className="inline-flex items-center gap-2 text-orange-600 font-bold uppercase tracking-wider text-sm">
              <Network className="w-5 h-5" /> AI Impact Summit 2026 Focus
            </div>
          </div>

          <div className="aura-card bg-slate-900 p-10 text-white">
            <h3 className="text-2xl font-bold mb-4">Joint Innovation Hubs</h3>
            <p className="text-slate-400 mb-8">
              The 2030 agenda mandates the creation of specialized hubs to bring together manufacturers, start-ups, investors, and civil society.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hubs.map((hub, idx) => {
                const Icon = hub.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-sm">{hub.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
