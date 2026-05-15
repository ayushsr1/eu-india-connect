import { sustainableTrade } from "../../../../content/trade-and-economy/eu-india-trade/sustainableTrade";
import { useState } from "react";
import { Globe, Leaf, Zap, RefreshCw, Cpu, ShieldCheck } from "lucide-react";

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

  const activeItem = sustainableTrade[activeIndex];
  const ActiveIcon = ICON_MAP[activeItem.tag] || Leaf;

  // Circle progress calculation
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (activeItem.heat / 100) * circumference;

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
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          
          {/* Left: Tab List */}
          <div className="w-full lg:w-5/12 flex flex-col gap-3">
            {sustainableTrade.map((item, i) => {
              const isActive = activeIndex === i;
              const Icon = ICON_MAP[item.tag] || Leaf;
              return (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`flex items-center gap-5 p-4 rounded-[1.25rem] transition-all duration-300 border text-left group ${
                    isActive 
                      ? "bg-white border-emerald-200 shadow-lg ring-1 ring-emerald-100 transform scale-[1.02] z-10" 
                      : "bg-transparent border-transparent hover:bg-white/60 text-slate-500 hover:text-slate-900"
                  }`}
                >
                  <div className={`p-3 rounded-xl transition-all duration-300 shadow-sm ${isActive ? "bg-emerald-500 text-white shadow-emerald-200" : "bg-white text-slate-400 group-hover:text-emerald-500 border border-border"}`}>
                    <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                  </div>
                  <div>
                    <h3 className={`font-bold text-lg md:text-xl transition-colors ${isActive ? "text-slate-900" : ""}`}>
                      {item.title}
                    </h3>
                    <p className={`text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest mt-1 transition-colors ${isActive ? "text-emerald-600" : "text-slate-400"}`}>
                      {item.tagLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Dashboard Card */}
          <div className="w-full lg:w-7/12">
            <div className="bg-white rounded-[2rem] shadow-2xl border border-emerald-100/50 p-8 md:p-12 relative overflow-hidden transition-all duration-500 min-h-[400px] flex items-center">
              
              {/* Background watermark */}
              <div className="absolute -right-16 -bottom-16 opacity-[0.03] text-emerald-900 pointer-events-none transform rotate-12 transition-all duration-700">
                <ActiveIcon size={350} strokeWidth={1} />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center md:items-start w-full">
                
                {/* Content Side */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
                    <span className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-sm ${DOT[activeItem.impact]}`} />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
                      {activeItem.impactLabel}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight transition-all duration-300">
                    {activeItem.title}
                  </h3>
                  
                  <p className="text-lg text-slate-600 leading-relaxed transition-all duration-300">
                    {activeItem.description}
                  </p>
                </div>

                {/* Heat Ring Side */}
                <div className="flex flex-col items-center justify-center shrink-0 bg-surface/50 p-6 rounded-3xl border border-border/50">
                  <div className="relative w-40 h-40 flex items-center justify-center drop-shadow-md">
                    {/* Background Circle */}
                    <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                      <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-gray-200"
                      />
                      {/* Progress Circle */}
                      <circle
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="text-emerald-500 transition-all duration-1000 ease-out"
                        strokeLinecap="round"
                      />
                    </svg>
                    
                    {/* Center Text */}
                    <div className="text-center mt-1">
                      <span className="text-4xl font-black text-slate-900 tracking-tighter">{activeItem.heat}</span>
                      <span className="text-[10px] font-extrabold text-slate-400 block mt-0.5 tracking-widest">INDEX</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 mt-6 tracking-widest uppercase bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100/50">
                    Strategic Priority
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Footer Links */}
        <div className="mt-16 pt-8 border-t border-emerald-100/50 flex flex-wrap justify-center gap-6 md:gap-12 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <span className="flex items-center gap-2"><Leaf size={14} className="text-emerald-500"/> EU Green Deal</span>
          <span className="flex items-center gap-2"><Zap size={14} className="text-yellow-500"/> India Net Zero 2070</span>
          <span className="flex items-center gap-2"><Globe size={14} className="text-blue-500"/> Paris Agreement</span>
        </div>

      </div>
    </div>
  );
}