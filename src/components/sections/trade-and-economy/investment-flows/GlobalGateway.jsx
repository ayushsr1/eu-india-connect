import { useState } from "react";
import { globalGateway } from "../../../../content/trade-and-economy/investment-flows/globalGateway";
import { Rocket } from 'lucide-react';

export default function GlobalGateway() {
  const [activeTab, setActiveTab] = useState(0);
  const active = globalGateway.corridors[activeTab];

  return (
    <section className="pb-24 bg-surface dark:bg-slate-950">
      <div className="section-container">
      {/* Global Gateway Interactive Corridors */}
      <div className="mb-24 md:mb-32">
         <div className="flex items-center gap-3 mb-10">
          <Rocket className="text-primary" size={32} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Global Gateway Initiatives
          </h2>
        </div>
        
        <div className="bg-white dark:bg-slate-900 border border-border rounded-2xl shadow-lg overflow-hidden">
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-border scrollbar-hide bg-slate-50/50 dark:bg-slate-800/20">
            {globalGateway.corridors.map((c, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`whitespace-nowrap px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                  activeTab === i 
                    ? "border-primary text-primary bg-white dark:bg-slate-900" 
                    : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                }`}
              >
                {c.tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-12 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">{active.title}</h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 font-medium leading-relaxed">
                {active.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                {active.pills.map((p, i) => (
                  <span key={i} className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-primary/10 text-primary rounded-lg">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {active.metrics.map((m, i) => (
                <div key={i} className="bg-surface dark:bg-slate-950 p-6 rounded-2xl border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-300">
                  <div className="font-extrabold text-3xl md:text-4xl text-primary mb-2">{m.n}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-slate-500 leading-snug">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}