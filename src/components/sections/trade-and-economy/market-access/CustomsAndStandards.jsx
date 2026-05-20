import { customsData } from "../../../../content/trade-and-economy/market-access/customsAndStandards";
import { CheckCircle2, MapPin, Package, FileCheck, ArrowRightLeft } from "lucide-react";

export default function CustomsAndStandards() {
  const { gi, total, benefits } = customsData;

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Operational Efficiency
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Customs Cooperation & <span className="aura-text">Standards</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Beyond tariffs, the EU-India FTA aims to dismantle non-tariff barriers through robust customs cooperation, mutual recognition of standards, and protection of Geographical Indications (GIs).
          </p>
        </div>

        {/* Customs Cooperation Highlight */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="aura-card p-8 bg-white border-l-4 border-l-blue-600 flex flex-col justify-center">
            <FileCheck className="w-10 h-10 text-blue-600 mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Streamlined Customs</h3>
            <p className="text-slate-600 mb-4">
              Moving away from complex, paper-heavy border processes. The agreement introduces self-certification of origin, digital documentation, and advanced rulings to provide certainty to exporters before goods are shipped.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Digital documentation acceptance
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Pre-arrival processing
              </li>
            </ul>
          </div>

          <div className="aura-card p-8 bg-white border-l-4 border-l-orange-500 flex flex-col justify-center">
            <ArrowRightLeft className="w-10 h-10 text-orange-500 mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Mutual Recognition (AEO)</h3>
            <p className="text-slate-600 mb-4">
              By establishing mutual recognition of Authorized Economic Operators (AEOs), trusted traders from both regions will experience "green-lane" clearances, reducing port dwell times and slashing logistics costs.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Reduced physical inspections
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-green-500" /> Priority clearance at ports
              </li>
            </ul>
          </div>
        </div>

        {/* Geographical Indications Section */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-900">Geographical Indications (GIs)</h3>
          <p className="text-slate-600 mt-2">Protecting premium local products from imitation across both markets.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* EU Products */}
          <div className="aura-card p-6 bg-white">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-3xl">🇪🇺</span>
              <h3 className="text-lg font-bold text-slate-800">
                EU Products Protected
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {gi.eu.map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-lg p-3 border border-gray-100 hover:border-blue-200 transition-colors">
                  <div className="text-sm font-bold text-slate-800">{item.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* India Products */}
          <div className="aura-card p-6 bg-white">
            <div className="flex items-center gap-2 mb-5">
              <span className="text-3xl">🇮🇳</span>
              <h3 className="text-lg font-bold text-slate-800">
                Indian Products Protected
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {gi.india.map((item, i) => (
                <div key={i} className="bg-slate-50 rounded-lg p-3 border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="text-sm font-bold text-slate-800">{item.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{item.type}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}