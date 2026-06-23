import React, { useState } from 'react';
import { Globe, Briefcase, GraduationCap, ShieldCheck, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

export default function FrameworkCooperation({ frameworkSections }) {
  const [activeTab, setActiveTab] = useState(0);

  const icons = {
    "Gateway & Access": <Globe className="w-6 h-6" />,
    "Skills & Talent Mobility": <Briefcase className="w-6 h-6" />,
    "Education Mobility": <GraduationCap className="w-6 h-6" />,
    "Migration Management": <ShieldCheck className="w-6 h-6" />
  };

  const getPillarStyles = (color) => {
    switch (color) {
      case "orange":
        return {
          bgLight: "bg-orange-50/50",
          border: "border-orange-100",
          text: "text-orange-600",
          iconBg: "bg-orange-50 text-orange-500 border border-orange-100",
          activeBtn: "bg-gradient-to-r from-orange-50 to-amber-50/30 border-orange-200 text-orange-950 shadow-sm",
          bullet: "text-orange-500 bg-orange-50 border-orange-100"
        };
      default: // blue
        return {
          bgLight: "bg-blue-50/50",
          border: "border-blue-100",
          text: "text-blue-600",
          iconBg: "bg-blue-50 text-blue-500 border border-blue-100",
          activeBtn: "bg-gradient-to-r from-blue-50 to-indigo-50/30 border-blue-200 text-blue-950 shadow-sm",
          bullet: "text-blue-500 bg-blue-50 border-blue-100"
        };
    }
  };

  const activeSection = frameworkSections[activeTab];
  const activeStyles = getPillarStyles(activeSection.color);

  return (
    <section className="py-24 bg-slate-50 relative">
      {/* Visual top border blend */}
      <div className="absolute top-0 inset-x-0 h-px bg-slate-200" />
      
      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Header */}
        <div className="mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/60 border border-slate-300 text-slate-700 font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            Bilateral Cooperation Hub
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Strategic Policy Framework
          </h2>
          <p className="text-slate-500 mt-3 text-sm md:text-base font-semibold max-w-2xl">
            Explore the four critical columns of the EU-India mobility partnership, designed to optimize talent flow, unify skills standards, and support mutual security.
          </p>
        </div>

        {/* Dynamic Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LHS Tabs Column */}
          <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
            {frameworkSections.map((section, idx) => {
              const isActive = activeTab === idx;
              const styles = getPillarStyles(section.color);
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`group flex items-center justify-between p-5 rounded-2xl border text-left transition-all duration-300 ${
                    isActive 
                      ? `${styles.activeBtn} border-l-4 border-l-blue-600` 
                      : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? styles.iconBg : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}>
                      {icons[section.title] || <Globe className="w-5 h-5" />}
                    </div>
                    <div>
                      <span className="font-extrabold text-sm tracking-wide block leading-tight">{section.title}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
                        {section.points.length} Actions
                      </span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                    isActive ? `${styles.text} translate-x-1` : 'text-slate-300 opacity-0 group-hover:opacity-100'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* RHS Detail Display Box */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-slate-200 rounded-[2.5rem] p-8 md:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 min-h-[500px] flex flex-col justify-between">
              
              <div>
                {/* Header */}
                <div className="flex items-center gap-6 mb-8 border-b border-slate-100 pb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${activeStyles.iconBg}`}>
                    {icons[activeSection.title] || <Globe className="w-8 h-8" />}
                  </div>
                  <div>
                    <span className={`text-xs font-black uppercase tracking-wider font-mono ${activeStyles.text}`}>
                      Framework Stream
                    </span>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                      {activeSection.title}
                    </h3>
                  </div>
                </div>

                {/* Point Lists */}
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {activeSection.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-4 group">
                      <div className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors shrink-0 ${activeStyles.bullet}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-slate-600 font-semibold leading-relaxed text-xs md:text-sm">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Policy Indicator Footer inside the card */}
              <div className={`mt-12 pt-6 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4`}>
                <div className="text-xs font-mono font-bold text-slate-400">
                  Updated: Bilateral Migration Agenda 2026
                </div>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${activeStyles.bullet}`}>
                  Active Cooperation Corridor
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
