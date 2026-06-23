import { Cpu, Network, Lightbulb, Biohazard } from "lucide-react";

export default function TechAndInnovation() {
  const hubs = [
    { title: "Artificial Intelligence", icon: Network },
    { title: "Quantum Technology", icon: Lightbulb },
    { title: "Advanced Semiconductors", icon: Cpu },
    { title: "Biotechnologies", icon: Biohazard },
  ];

  return (
    <section className="py-20 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-600 dark:from-blue-400 dark:to-orange-400 mb-4 block">
            Pillar 02
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Technology & <span className="aura-text">Innovation</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Includes critical and emerging technologies, digital infrastructure, and cross-border research cooperation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aura-card bg-slate-50 dark:bg-slate-900/50 p-10 flex flex-col justify-center border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">AI Regulation & Governance</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              While technological cooperation can meet with some reluctance, AI regulation is a powerful area for constructive alignment. The <strong className="text-slate-900 dark:text-white">AI Impact Summit 2026</strong> in Delhi demonstrated the shared commitment to inclusive and responsible AI frameworks.
            </p>
            <div className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold uppercase tracking-wider text-sm">
              <Network className="w-5 h-5" /> AI Impact Summit 2026 Focus
            </div>
          </div>

          <div className="aura-card bg-slate-50 dark:bg-slate-900/50 p-10 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Joint Innovation Hubs</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              The 2030 agenda mandates the creation of specialized hubs to bring together manufacturers, start-ups, investors, and civil society.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hubs.map((hub, idx) => {
                const Icon = hub.icon;
                return (
                  <div key={idx} className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center gap-3 shadow-sm dark:shadow-none">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">{hub.title}</span>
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
