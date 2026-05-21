import { Target, Lightbulb, Shield, Globe, Users } from "lucide-react";

export default function StrategicHero() {
  const pillars = [
    { title: "Prosperity & Sustainability", icon: Target, delay: "delay-100" },
    { title: "Technology & Innovation", icon: Lightbulb, delay: "delay-200" },
    { title: "Security & Defence", icon: Shield, delay: "delay-300" },
    { title: "Connectivity & Global Issues", icon: Globe, delay: "delay-400" },
    { title: "People-to-People", icon: Users, delay: "delay-500" }
  ];

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-orange-900/20" />
      
      <div className="container mx-auto px-4 relative z-10 max-w-7xl text-center">
        <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">
          The 16th EU-India Summit
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight max-w-5xl mx-auto break-words">
          Towards 2030: <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Joint Comprehensive Strategic Agenda</span>
        </h1>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-16">
          The official framework guiding the geopolitical and economic cooperation between the European Union and India over the next decade.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center hover:bg-white/10 transition-colors animate-fade-in-up ${pillar.delay} ${idx === 4 ? 'col-span-2 md:col-span-1' : ''}`}>
                <Icon className="w-8 h-8 text-blue-400 mb-4" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider text-center">{pillar.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
