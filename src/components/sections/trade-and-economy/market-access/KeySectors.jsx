import { useState } from "react";
import { Factory, Grape, TrendingDown, ArrowRight, ShieldCheck, Car, Cpu, Droplets, Gem, Settings, Syringe } from "lucide-react";

const industrialData = [
  { product: "Machinery & Electrical", export: "€16.3 billion", current: "Up to 44%", future: "0% for almost all products", icon: Cpu },
  { product: "Aircraft & Spacecraft", export: "€6.4 billion", current: "Up to 11%", future: "0% for almost all products", icon: Settings },
  { product: "Optical & Medical Equip.", export: "€3.4 billion", current: "Up to 27.5%", future: "0% for 90% of products", icon: Syringe },
  { product: "Chemicals", export: "€3.2 billion", current: "Up to 22%", future: "0% for almost all products", icon: Droplets },
  { product: "Plastics", export: "€2.2 billion", current: "Up to 16.5%", future: "0% for almost all products", icon: Factory },
  { product: "Pearls & Precious Stones", export: "€2.1 billion", current: "Up to 22.5%", future: "0% (20%), reduced (36%)", icon: Gem },
  { product: "Motor Vehicles", export: "€1.6 billion", current: "110%", future: "10% (quota of 250k)", icon: Car },
  { product: "Iron & Steel", export: "€1.5 billion", current: "Up to 22%", future: "0% for almost all products", icon: Factory },
  { product: "Pharmaceuticals", export: "€1.1 billion", current: "11%", future: "0% for almost all products", icon: ShieldCheck },
];

const agriFoodData = [
  { product: "Wine", current: "150%", future: "20% (premium); 30% (medium)" },
  { product: "Spirits", current: "Up to 150%", future: "40%" },
  { product: "Beer", current: "110%", future: "50%" },
  { product: "Olive Oil & Vegetable Oils", current: "Up to 45%", future: "0%" },
  { product: "Kiwis and Pears", current: "33%", future: "10% in-quota" },
  { product: "Fruit Juices & Non-Alc Beer", current: "Up to 55%", future: "0%" },
  { product: "Processed Food (Pastries, etc)", current: "Up to 50%", future: "0%" },
  { product: "Sheep Meat", current: "33%", future: "0%" },
  { product: "Sausages & Meat Prep", current: "Up to 110%", future: "50%" },
];

export default function KeySectors() {
  const [activeTab, setActiveTab] = useState("industrial");

  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
            Sectoral Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Key Sectors & <span className="aura-text">Tariff Reductions</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The EU-India FTA will drastically reduce tariffs across major industrial and agri-food sectors, opening unprecedented market access and reducing costs for supply chains.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-2 rounded-2xl shadow-md border border-border inline-flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab("industrial")}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
                activeTab === "industrial" 
                  ? "bg-gradient-to-r from-primary to-blue-700 text-white shadow-lg scale-105" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-primary"
              }`}
            >
              <Factory className="w-5 h-5" />
              Industrial & Manufactured Goods
            </button>
            <button
              onClick={() => setActiveTab("agri")}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
                activeTab === "agri" 
                  ? "bg-gradient-to-r from-orange-500 to-secondary text-white shadow-lg scale-105" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-orange-600"
              }`}
            >
              <Grape className="w-5 h-5" />
              Agri-Food Sectors
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === "industrial" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {industrialData.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="aura-card p-6 flex flex-col h-full bg-white">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-primary shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-slate-900 leading-tight">
                        {item.product}
                      </h3>
                    </div>
                    
                    <div className="mb-4">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                        2024 EU Exports
                      </span>
                      <span className="text-lg font-bold text-slate-700">
                        {item.export}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 mt-auto pt-4 bg-slate-50 p-4 rounded-xl">
                      <div className="flex-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Current</span>
                        <span className="text-red-500 font-bold line-through text-sm">{item.current}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-300 shrink-0" />
                      <div className="flex-1 text-right">
                        <span className="text-[10px] font-bold text-orange-500 uppercase block mb-1">Future</span>
                        <span className="text-green-600 font-bold text-sm">{item.future}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100">
                      <th className="py-5 px-6 font-bold text-slate-900">Product</th>
                      <th className="py-5 px-6 font-bold text-slate-900">Current Tariff</th>
                      <th className="py-5 px-6 font-bold text-orange-600">Future Tariff</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agriFoodData.map((item, idx) => (
                      <tr key={idx} className="border-b border-gray-50 hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-6 font-semibold text-slate-800 flex items-center gap-3">
                          <Grape className="w-4 h-4 text-orange-400" />
                          {item.product}
                        </td>
                        <td className="py-4 px-6 text-red-500 font-medium">
                          {item.current}
                        </td>
                        <td className="py-4 px-6 text-green-600 font-bold flex items-center gap-2">
                          <TrendingDown className="w-4 h-4" />
                          {item.future}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
