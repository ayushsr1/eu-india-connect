import { Lightbulb, ShieldCheck, Sprout, Target } from "lucide-react";

export default function StrategicPartnership() {
  const pillars = [
    {
      title: "Macroeconomic Dialogue",
      desc: "Establishing structured financial channels to align monetary policies, combat inflation, and ensure stable cross-border investment flows.",
      icon: Target,
      color: "blue"
    },
    {
      title: "Regulatory Cooperation",
      desc: "Mutual recognition of standards and certifications to drastically reduce non-tariff barriers for manufactured goods and digital services.",
      icon: ShieldCheck,
      color: "orange"
    },
    {
      title: "Carbon Trading (CCTS & ETS)",
      desc: "Aligning India's Carbon Credit Trading Scheme with the EU's Emissions Trading System to prevent CBAM penalization and promote green tech.",
      icon: Sprout,
      color: "green"
    },
    {
      title: "2047 Development Vision",
      desc: "Strategic alignment supporting India's transition to a developed economy by its centennial, with the EU as the primary technological partner.",
      icon: Lightbulb,
      color: "blue"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            The Foundation
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Strategic <span className="aura-text">Partnership</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Beyond immediate trade tariffs, the agreement establishes a deep institutional framework to align the EU and India on global economic challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="aura-card p-8 bg-white flex items-start gap-6 hover:shadow-xl transition-shadow">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                  pillar.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  pillar.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
