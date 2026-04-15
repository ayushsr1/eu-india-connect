import { techBrief } from "../../../../content/framework-and-policy/strategic-agenda/techInnovation";
import { useState } from "react";
import { ArrowRight, Cpu, Sparkles, Zap, Rocket, ChevronRight } from "lucide-react";

export default function TechInnovation() {
  const [openId, setOpenId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  // Icon mapping
  const getIcon = (id) => {
    const icons = {
      "01": Cpu,
      "02": Sparkles,
      "03": Zap,
      "04": Rocket,
    };
    const Icon = icons[id];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header with Orange Accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {techBrief.kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {techBrief.title.split(' ')[0]}
            <span className="block text-orange-500 mt-1">
              {techBrief.title.split(' ')[1]}
            </span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {techBrief.description}
          </p>
        </div>

        {/* Accordion Grid */}
        <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
          {techBrief.segments.map((s) => {
            const isOpen = openId === s.id;
            return (
              <div 
                key={s.id} 
                className={`border-b border-gray-100 last:border-b-0 transition-all duration-300 ${
                  isOpen ? "bg-orange-50" : "hover:bg-gray-50"
                }`}
              >
                {/* Trigger Area */}
                <div 
                  onClick={() => toggleAccordion(s.id)}
                  className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                      {getIcon(s.id)}
                    </div>
                    <div>
                      <span className="font-mono text-xs text-orange-500 block mb-1">
                        {s.id}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {s.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[9px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-500">
                      {s.tag}
                    </span>
                    <ChevronRight 
                      className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                        isOpen ? "rotate-90 text-orange-500" : ""
                      }`} 
                    />
                  </div>
                </div>

                {/* Reveal Content */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="flex flex-col md:flex-row gap-8 p-6 pt-0 pl-6 md:pl-16 pb-6">
                    <p className="md:w-1/3 text-sm text-gray-500 leading-relaxed">
                      {s.detail}
                    </p>
                    <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {s.points.map((p, i) => (
                        <div key={i} className="flex items-center gap-2 p-3 bg-white border border-gray-100 rounded-lg hover:border-orange-200 hover:bg-orange-50 transition-all group">
                          <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                          <span className="text-xs text-gray-600 group-hover:text-orange-600 transition-colors">
                            {p}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-4">
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              Ref: 16th EU-India Summit
            </span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-orange-500">
              Status: Strategic Implementation
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500 opacity-70 group-hover:opacity-100 transition"></span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
              Sync Active: 27.01.2026
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}