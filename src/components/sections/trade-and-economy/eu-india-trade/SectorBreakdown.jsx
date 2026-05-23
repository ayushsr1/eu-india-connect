import { useState } from "react";
import { tradeSectors } from "../../../../content/trade-and-economy/eu-india-trade/tradeSectors";
import { Shirt, Pill, Monitor, Factory, Car, Wine, ChevronLeft, ChevronRight } from "lucide-react";

// Map string names to Lucide components
const iconMap = {
  Shirt,
  Pill,
  Monitor,
  Factory,
  Car,
  Wine,
};

export default function SectorBreakdown() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % tradeSectors.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + tradeSectors.length) % tradeSectors.length);

  const sector = tradeSectors[currentIndex];
  const Icon = iconMap[sector.iconName] || null;
  const isBlue = currentIndex % 2 === 0;
  const themeColor = isBlue ? "text-primary" : "text-secondary";
  const themeBg = isBlue ? "bg-blue-100 text-primary" : "bg-orange-100 text-secondary";
  const themeBorder = isBlue ? "border-blue-100" : "border-orange-100";
  const themeHover = isBlue ? "hover:bg-primary/10 hover:border-primary/20 hover:text-primary" : "hover:bg-secondary/10 hover:border-secondary/20 hover:text-secondary";

  return (
    <div className="w-full h-full">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold font-mono uppercase tracking-widest text-primary bg-blue-100 px-3 py-1 rounded-full">
            Sector Analysis
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-6 mb-4">
            Key Sectors in EU–India Trade
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Swipe through the primary industries expected to benefit from deeper trade integration.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-surface rounded-[2rem] border border-border shadow-lg overflow-hidden p-8 md:p-16 text-center transition-all duration-500">
          
          {/* Background decorative icon */}
          {Icon && (
            <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none transition-all duration-500 ${themeColor}`}>
              <Icon size={350} strokeWidth={1} />
            </div>
          )}

          <div className="relative z-10 flex flex-col items-center min-h-[320px] justify-center">
            {Icon && (
              <div className={`w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-8 border ${themeColor} ${themeBorder}`}>
                <Icon size={40} strokeWidth={1.5} />
              </div>
            )}
            
            {sector.tag && (
              <span className={`mb-5 inline-block text-sm font-mono font-bold px-4 py-1.5 rounded-full ${themeBg}`}>
                {sector.tag}
              </span>
            )}
            
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 transition-all duration-300">
              {sector.title}
            </h3>
            
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl transition-all duration-300">
              {sector.description}
            </p>
          </div>

          {/* Controls */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-6 pointer-events-none">
            <button 
              onClick={prevSlide}
              className={`pointer-events-auto w-12 h-12 rounded-full bg-white border border-border text-slate-800 shadow-sm flex items-center justify-center transition-all focus:outline-none ${themeHover}`}
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className={`pointer-events-auto w-12 h-12 rounded-full bg-white border border-border text-slate-800 shadow-sm flex items-center justify-center transition-all focus:outline-none ${themeHover}`}
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
            {tradeSectors.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx 
                    ? (isBlue ? "bg-primary w-8" : "bg-orange-600 w-8")
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}