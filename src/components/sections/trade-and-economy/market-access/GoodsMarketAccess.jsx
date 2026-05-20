"use client";
import { useState } from "react";
import { Car, Shirt, Wheat, Anchor, Gem, FlaskConical, Mountain, Armchair, ChevronRight } from "lucide-react";

export default function GoodsMarketAccess() {
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      id: "auto",
      name: "Automotive",
      icon: Car,
      color: "blue",
      headline: "110% → 10% Tariff Reduction",
      content: "Major access granted for EU cars with a 250,000 unit quota. Indian auto-component manufacturers gain streamlined access to the European supply chain, tapping into India's 4M+ vehicle domestic market."
    },
    {
      id: "textiles",
      name: "Textiles & Apparel",
      icon: Shirt,
      color: "orange",
      headline: "Zero Duty Access",
      content: "Complete tariff elimination for Indian textiles, allowing aggressive competition with Bangladesh and Vietnam in the EU market. Impacts an estimated INR 22.9 Lakh Crore market."
    },
    {
      id: "agri",
      name: "Agriculture",
      icon: Wheat,
      color: "green",
      headline: "Strategic Tariff Cuts",
      content: "Reduced tariffs on tea, coffee, spices, grapes, meat, and corn. Extremely sensitive domestic products (like dairy) remain protected under the exclusion list."
    },
    {
      id: "marine",
      name: "Marine Products",
      icon: Anchor,
      color: "blue",
      headline: "100% Trade Value Access",
      content: "Total tariff elimination unlocks massive export potential for Indian shrimp and seafood processors, targeting an INR 4.67 Lakh Crore market opportunity."
    },
    {
      id: "gems",
      name: "Gems & Jewellery",
      icon: Gem,
      color: "orange",
      headline: "100% Trade Value Access",
      content: "Seamless access for polished diamonds and finished jewellery. Standardized certification prevents non-tariff barriers, unlocking a massive INR 6.89 Lakh Crore market."
    },
    {
      id: "chemicals",
      name: "Chemicals & Instruments",
      icon: FlaskConical,
      color: "blue",
      headline: "Specialty Chemicals Access",
      content: "High-value specialty chemicals and precision instruments see significant duty reductions, encouraging joint ventures in pharmaceutical precursors."
    },
    {
      id: "mines",
      name: "Mines & Minerals",
      icon: Mountain,
      color: "green",
      headline: "Zero Duty (100% Lines)",
      content: "Complete liberalization of raw mineral trade, ensuring European access to critical raw materials for battery and green-tech manufacturing."
    },
    {
      id: "furniture",
      name: "Home Décor & Furniture",
      icon: Armchair,
      color: "orange",
      headline: "10.5% Duty Reduction",
      content: "Tariffs slashed by up to 10.5%, significantly boosting the competitiveness of Indian handicrafts and wooden furniture in European retail."
    }
  ];

  return (
    <section id="goods" className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Goods <span className="aura-text">Market Access</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl">
            Detailed sectoral breakdown of the tariff eliminations and quota systems that will define the new trade landscape.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/3 flex overflow-x-auto lg:flex-col gap-2 pb-4 lg:pb-0 hide-scrollbar">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(idx)}
                  className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all whitespace-nowrap lg:whitespace-normal shrink-0 ${
                    isActive 
                      ? "bg-slate-900 text-white shadow-lg" 
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-orange-400" : ""}`} />
                  <span className="font-semibold">{cat.name}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto hidden lg:block text-slate-400" />}
                </button>
              );
            })}
          </div>

          <div className="lg:w-2/3">
            <div className="aura-card bg-white p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                {(() => {
                  const ActiveIcon = categories[activeTab].icon;
                  const color = categories[activeTab].color;
                  return (
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      color === 'blue' ? 'bg-blue-100 text-blue-600' :
                      color === 'orange' ? 'bg-orange-100 text-orange-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      <ActiveIcon className="w-8 h-8" />
                    </div>
                  );
                })()}
                <div>
                  <h3 className="text-3xl font-bold text-slate-900">{categories[activeTab].name}</h3>
                  <span className="text-sm font-bold tracking-widest uppercase text-orange-600">
                    {categories[activeTab].headline}
                  </span>
                </div>
              </div>
              <p className="text-xl text-slate-600 leading-relaxed">
                {categories[activeTab].content}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
