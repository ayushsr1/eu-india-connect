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
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-600 dark:from-blue-400 dark:to-orange-400 mb-4 block">
            Pillar 01
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Prosperity & <span className="aura-text">Sustainability</span>
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Encompasses trade, investment, supply chains, and the massive push towards a clean energy transition.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Supply Chain Security */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Economic Security & Supply Chains</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Strengthening the bilateral Macroeconomic Dialogue with a focus on mitigating risks in critical supply chains.
            </p>
            
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex gap-4 shadow-sm dark:shadow-none">
              <Stethoscope className="w-8 h-8 text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Active Pharmaceutical Ingredients</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">Deepening collaboration on early warning systems to prevent API shortages.</p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex gap-4 shadow-sm dark:shadow-none">
              <ShieldAlert className="w-8 h-8 text-orange-500 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Agrifood Contingency</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">Joint reflection papers on contingency planning for global agrifood supply chain disruptions.</p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex gap-4 shadow-sm dark:shadow-none">
              <FlaskConical className="w-8 h-8 text-green-600 dark:text-green-400 shrink-0" />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">Bio-Manufacturing</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">Advancing biotechnology capabilities to secure next-generation manufacturing resilience.</p>
              </div>
            </div>
          </div>

          {/* Clean Transition Grid */}
          <div className="aura-card bg-white dark:bg-slate-950 p-8 rounded-3xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none">
            <h3 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">Advancing the Clean Transition</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm">Scaling up climate action in light of national circumstances.</p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {transitionItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors shadow-sm dark:shadow-none">
                    <Icon className="w-6 h-6 text-orange-500 dark:text-orange-400 mb-2" />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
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
