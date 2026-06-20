import { sustainableTrade } from "../../../../content/trade-and-economy/eu-india-trade/sustainableTrade";
import { useState, useEffect } from "react";
import { Globe, Leaf, Zap, RefreshCw, Cpu, ShieldCheck, ChevronRight } from "lucide-react";

const ICON_MAP = {
  trade: ShieldCheck,
  supply: RefreshCw,
  climate: Zap,
  circular: Leaf,
  tech: Cpu,
  global: Globe,
};

const DOT = {
  high: "bg-emerald-500",
  growing: "bg-primary/100",
};

export default function SustainableTrade() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setActiveIndex(-1); // Start collapsed on mobile so user sees all options
    }
  }, []);

  const activeItem = sustainableTrade[activeIndex] || sustainableTrade[0];
  const ActiveIcon = ICON_MAP[activeItem?.tag] || Leaf;

  const renderDashboardCard = (item, Icon) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (item.heat / 100) * circumference;

    return (
      <div className="bg-white rounded-[2rem] shadow-2xl border border-emerald-100/50 p-8 md:p-12 relative overflow-hidden transition-all duration-500 flex items-center w-full animate-fade-in mt-4 lg:mt-0 lg:h-full lg:min-h-0 flex-1">
        {/* Background watermark */}
        <div className="absolute -right-16 -bottom-16 opacity-[0.03] text-emerald-900 pointer-events-none transform rotate-12 transition-all duration-700">
          <Icon size={350} strokeWidth={1} />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center md:items-start w-full">
          {/* Content Side */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
              <span className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-sm ${DOT[item.impact]}`} />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                {item.impactLabel}
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight transition-all duration-300">
              {item.title}
            </h3>

            <p className="text-lg text-slate-600 leading-relaxed transition-all duration-300">
              {item.description}
            </p>
          </div>

          {/* Heat Ring Side */}
          <div className="flex flex-col items-center justify-center shrink-0 bg-surface/50 p-6 rounded-3xl border border-border/50">
            <div className="relative w-40 h-40 flex items-center justify-center drop-shadow-md">
              {/* Background Circle */}
              <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                <circle cx="80" cy="80" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-200" />
                {/* Progress Circle */}
                <circle cx="80" cy="80" r={radius} stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="text-emerald-500 transition-all duration-1000 ease-out" strokeLinecap="round" />
              </svg>

              {/* Center Text */}
              <div className="text-center mt-1">
                <span className="text-4xl font-black text-slate-900 tracking-tighter">{item.heat}</span>
                <span className="text-[10px] font-extrabold text-slate-400 block mt-0.5 tracking-widest">INDEX</span>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold text-emerald-600 mt-6 tracking-widest uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/50">
              Strategic Priority
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full">
      <div className="w-full">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold font-mono uppercase tracking-widest text-emerald-600 bg-emerald-100/80 px-4 py-1.5 rounded-full shadow-sm">
            Green Transition
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-6 mb-6">
            Sustainable Trade & Climate Action
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Sustainability is the core driver of EU-India economic cooperation, linking trade liberalisation with clean industrial technologies to build resilient, low-carbon growth.
          </p>
        </div>

        {/* Split View Interactive Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">

          {/* Left: Tab List */}
          <div className="w-full lg:w-5/12 flex flex-col gap-3">
            <div className="lg:hidden text-center mb-2 text-slate-400 font-extrabold uppercase tracking-widest text-[9.5px] flex items-center justify-center gap-2 py-2 bg-slate-50 border border-slate-200/50 rounded-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Tap a card below to explore strategic metrics</span>
            </div>
            {sustainableTrade.map((item, i) => {
              const isActive = activeIndex === i;
              const Icon = ICON_MAP[item.tag] || Leaf;
              return (
                <div key={i} className="flex flex-col">
                  <button
                    onClick={() => setActiveIndex(isActive && typeof window !== 'undefined' && window.innerWidth < 1024 ? -1 : i)}
                    className={`w-full flex items-center justify-between p-4 lg:py-3 lg:px-4 rounded-[1.25rem] transition-all duration-300 border text-left group ${isActive
                        ? "bg-white border-emerald-200 shadow-lg ring-1 ring-emerald-100 transform lg:scale-[1.02] z-10"
                        : "bg-white/80 border-slate-200/60 text-slate-500 hover:text-slate-900 shadow-sm hover:bg-white"
                      }`}
                  >
                    <div className="flex items-center gap-5 lg:gap-4 flex-1 min-w-0">
                      <div className={`p-3 lg:p-2.5 rounded-xl transition-all duration-300 shadow-sm shrink-0 ${isActive ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-slate-50 text-slate-400 group-hover:text-emerald-500 border border-slate-200/50"}`}>
                        <Icon className="w-6 h-6 lg:w-5 lg:h-5" strokeWidth={isActive ? 2.5 : 2} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className={`font-bold text-base md:text-xl lg:text-lg transition-colors truncate ${isActive ? "text-slate-900" : "text-slate-700"}`}>
                          {item.title}
                        </h3>
                        <p className={`text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest mt-1 lg:mt-0.5 transition-colors ${isActive ? "text-emerald-600" : "text-slate-400"}`}>
                          {item.tagLabel}
                        </p>
                      </div>
                    </div>
                    {/* Interactive Expand/Collapse Chevron with Pulsing Beacon */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-300 shrink-0 ${isActive
                        ? "bg-emerald-50 border-emerald-200 text-emerald-600 animate-none"
                        : "bg-slate-50 border-slate-200/60 text-slate-400 group-hover:text-slate-700 hover:border-slate-300"
                      }`}>
                      {!isActive && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                      )}
                      <span className="text-[9.5px] font-mono font-extrabold uppercase tracking-widest">
                        {isActive ? "Collapse" : "Tap to Expand"}
                      </span>
                      <ChevronRight size={14} className={`transition-transform duration-300 ${isActive ? "rotate-90" : ""}`} />
                    </div>
                  </button>

                  {/* Mobile Accordion */}
                  {isActive && (
                    <div className="lg:hidden w-full px-1 pb-6 pt-2">
                      {renderDashboardCard(item, Icon)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Dashboard Card (Desktop Only) */}
          <div className="hidden lg:flex w-full lg:w-7/12 sticky top-12 flex-col justify-stretch">
            {activeIndex !== -1 && renderDashboardCard(sustainableTrade[activeIndex], ICON_MAP[sustainableTrade[activeIndex].tag] || Leaf)}
          </div>

        </div>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-emerald-100/50 flex flex-wrap justify-center gap-6 md:gap-12 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span className="flex items-center gap-2"><Leaf size={14} className="text-emerald-500" /> EU Green Deal</span>
          <span className="flex items-center gap-2"><Zap size={14} className="text-yellow-500" /> India Net Zero 2070</span>
          <span className="flex items-center gap-2"><Globe size={14} className="text-blue-500" /> Paris Agreement</span>
        </div>

      </div>
    </div>
  );
}