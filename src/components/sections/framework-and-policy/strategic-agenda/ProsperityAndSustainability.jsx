import { Wind, Droplet, Zap, Wheat, Recycle, Car, Cloud, Building, ShieldAlert, FlaskConical, Stethoscope } from "lucide-react";

export default function ProsperityAndSustainability() {
  const transitionItems = [
    { name: "Offshore Wind", icon: Wind },
    { name: "Green Hydrogen", icon: Droplet },
    { name: "Power Markets", icon: Zap },
    { name: "Sustainable Agriculture", icon: Wheat },
    { name: "Circular Economy", icon: Recycle },
    { name: "Sustainable Mobility", icon: Car },
    { name: "Carbon Market", icon: Cloud },
    { name: "Sustainable Urbanisation", icon: Building },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Pillar 01
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Prosperity & <span className="aura-text">Sustainability</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Encompasses trade, investment, supply chains, and the massive push towards a clean energy transition.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Supply Chain Security */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Economic Security & Supply Chains</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Strengthening the bilateral Macroeconomic Dialogue with a focus on mitigating risks in critical supply chains.
            </p>
            
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <Stethoscope className="w-8 h-8 text-blue-600 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Active Pharmaceutical Ingredients</h4>
                <p className="text-sm text-slate-600">Deepening collaboration on early warning systems to prevent API shortages.</p>
              </div>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <ShieldAlert className="w-8 h-8 text-orange-500 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Agrifood Contingency</h4>
                <p className="text-sm text-slate-600">Joint reflection papers on contingency planning for global agrifood supply chain disruptions.</p>
              </div>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex gap-4">
              <FlaskConical className="w-8 h-8 text-green-600 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Bio-Manufacturing</h4>
                <p className="text-sm text-slate-600">Advancing biotechnology capabilities to secure next-generation manufacturing resilience.</p>
              </div>
            </div>
          </div>

          {/* Clean Transition Grid */}
          <div className="aura-card bg-slate-900 p-8 rounded-3xl text-white">
            <h3 className="text-2xl font-bold mb-2">Advancing the Clean Transition</h3>
            <p className="text-slate-400 mb-8 text-sm">Scaling up climate action in light of national circumstances.</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {transitionItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-white/10 transition-colors">
                    <Icon className="w-6 h-6 text-orange-400 mb-2" />
                    <span className="text-xs font-semibold">{item.name}</span>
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
