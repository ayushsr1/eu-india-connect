"use client";
import { useState } from "react";
import { tradeSectors } from "../../../../content/trade-and-economy/eu-india-trade/tradeSectors";
import { Shirt, Pill, Monitor, Factory, Car, Wine, ChevronLeft, ChevronRight, TrendingUp, Info } from "lucide-react";

// Map string names to Lucide components
const iconMap = {
  Shirt,
  Pill,
  Monitor,
  Factory,
  Car,
  Wine,
};

const SECTOR_STATS = {
  textiles: {
    exportsToEU: 8.5, // Billion Euros
    importsFromEU: 0.4,
    indiaTopProducts: "T-Shirts, Denim, Bed Linen, Knitted Apparel",
    euTopProducts: "High-tech synthetic fibers, advanced dyes, design templates",
    integrationVolume: "€8.9B",
    cooperativeIntegration: "Bilateral Synergy: India's garment production scale integrated with EU's high-tech inputs & design expertise."
  },
  pharma: {
    exportsToEU: 6.2,
    importsFromEU: 2.1,
    indiaTopProducts: "Generic APIs, vaccines, formulation tablets, biosimilars",
    euTopProducts: "Patented oncology drugs, specialized diagnostic kits, chemical reagents",
    integrationVolume: "€8.3B",
    cooperativeIntegration: "Complementary Hubs: India's active API scaling & generic formulations paired with EU's diagnostic & clinical research."
  },
  it: {
    exportsToEU: 18.5,
    importsFromEU: 5.2,
    indiaTopProducts: "Custom software engineering, cloud migration, AI consulting, SaaS",
    euTopProducts: "ERP solutions, telecom networking software, cybersecurity licensing",
    integrationVolume: "€23.7B",
    cooperativeIntegration: "Digital Collaboration: India's custom software scale combined with EU's enterprise platforms & cybersecurity networks."
  },
  machinery: {
    exportsToEU: 3.1,
    importsFromEU: 12.5,
    indiaTopProducts: "Pump castings, agricultural implements, small engine components",
    euTopProducts: "Precision CNC machinery, automotive robotics, high-precision gearboxes",
    integrationVolume: "€15.6B",
    cooperativeIntegration: "Industrial Partnership: EU precision CNC technologies boosting India's domestic manufacturing capacity."
  },
  auto: {
    exportsToEU: 1.5,
    importsFromEU: 5.8,
    indiaTopProducts: "Compact combustion engines, steel stampings, wiring harnesses",
    euTopProducts: "Premium EVs, luxury sedans, advanced safety chassis systems",
    integrationVolume: "€7.3B",
    cooperativeIntegration: "Shared Mobility: India-manufactured components feeding directly into premium EU vehicle assembly lines."
  },
  wine: {
    exportsToEU: 0.05,
    importsFromEU: 1.2,
    indiaTopProducts: "Nashik Valley reserve wines, craft botanical gins",
    euTopProducts: "French Bordeaux, Italian Prosecco, Scotch single malt whiskies",
    integrationVolume: "€1.25B",
    cooperativeIntegration: "Premium Consumer Exchange: EU premium vintages matching India's rising regional gourmet markets."
  }
};

export default function SectorBreakdown() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredPart, setHoveredPart] = useState(null); // 'india' | 'eu' | null

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % tradeSectors.length);
    setHoveredPart(null);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + tradeSectors.length) % tradeSectors.length);
    setHoveredPart(null);
  };

  const sector = tradeSectors[currentIndex];
  const stats = SECTOR_STATS[sector.id] || { exportsToEU: 1, importsFromEU: 1, indiaTopProducts: "", euTopProducts: "", integrationVolume: "Balanced", cooperativeIntegration: "Bilateral integration" };
  const Icon = iconMap[sector.iconName] || null;
  
  const totalTrade = stats.exportsToEU + stats.importsFromEU;
  const indiaPct = ((stats.exportsToEU / totalTrade) * 100).toFixed(1);
  const euPct = ((stats.importsFromEU / totalTrade) * 100).toFixed(1);

  const isBlue = currentIndex % 2 === 0;
  const themeColor = isBlue ? "text-blue-600 dark:text-blue-400" : "text-orange-500 dark:text-orange-400";
  const themeBg = isBlue ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400";
  const themeBorder = isBlue ? "border-blue-200 dark:border-blue-800" : "border-orange-200 dark:border-orange-850";
  
  return (
    <div className="w-full h-full text-slate-900 dark:text-white">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-2">
            Bilateral Goods & Services Breakdown
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4 tracking-tight">
            Key Sectors in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">EU–India Trade</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg font-medium max-w-2xl mx-auto">
            Explore the primary sectors driving bilateral trade integration, with interactive export-import flow balances.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden p-8 md:p-12 transition-all duration-300">
          
          {/* Main Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Sector Text Information */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
              
              <div className="flex items-center gap-4">
                {Icon && (
                  <div className={`w-14 h-14 bg-slate-50 dark:bg-slate-950 rounded-2xl flex items-center justify-center border ${themeBorder} ${themeColor}`}>
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                )}
                <div>
                  {sector.tag && (
                    <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${themeBg}`}>
                      {sector.tag}
                    </span>
                  )}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {sector.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base font-medium leading-relaxed">
                {sector.description}
              </p>

              {/* Trade Integration KPI */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 flex flex-col gap-2 w-full max-w-md text-left">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-orange-500 shrink-0" />
                  <div className="text-xs md:text-sm font-bold text-slate-900 dark:text-white">
                    Cooperative Sourcing Volume: <span className="font-extrabold text-orange-500">{stats.integrationVolume}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {stats.cooperativeIntegration}
                </p>
              </div>

            </div>

            {/* Right: SVG / CSS Custom Interactive Ratio Chart */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              
              {/* Tooltip Overlay */}
              <div className="h-16 flex items-center justify-center text-center w-full mb-4">
                {hoveredPart ? (
                  <div className="animate-fade-in p-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs md:text-sm font-semibold border border-transparent shadow-lg max-w-sm">
                    {hoveredPart === "india" ? (
                      <p>
                        🇮🇳 <span className="font-extrabold">India exports to EU:</span> €{stats.exportsToEU}B ({indiaPct}%)
                        <br />
                        <span className="text-[11px] text-slate-300 dark:text-slate-600 font-medium">Top: {stats.indiaTopProducts}</span>
                      </p>
                    ) : (
                      <p>
                        🇪🇺 <span className="font-extrabold">EU exports to India:</span> €{stats.importsFromEU}B ({euPct}%)
                        <br />
                        <span className="text-[11px] text-slate-300 dark:text-slate-600 font-medium">Top: {stats.euTopProducts}</span>
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-xs md:text-sm font-bold text-slate-400">
                    <Info className="w-4 h-4 text-orange-500 animate-bounce" />
                    <span>Hover segments below to see detailed export-import statistics</span>
                  </div>
                )}
              </div>

              {/* Custom SVG Ratio Donut / Bar Grid */}
              <div className="relative w-64 h-64 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                    className="dark:stroke-slate-800"
                  />
                  
                  {/* Segment 1: India Exports (Orange) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#f97316"
                    strokeWidth={hoveredPart === "india" ? "14" : "10"}
                    strokeDasharray={`${(stats.exportsToEU / totalTrade) * 251.2} 251.2`}
                    strokeDashoffset="0"
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredPart("india")}
                    onMouseLeave={() => setHoveredPart(null)}
                  />

                  {/* Segment 2: EU Exports (Blue) */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#2563eb"
                    strokeWidth={hoveredPart === "eu" ? "14" : "10"}
                    strokeDasharray={`${(stats.importsFromEU / totalTrade) * 251.2} 251.2`}
                    strokeDashoffset={`-${(stats.exportsToEU / totalTrade) * 251.2}`}
                    className="transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredPart("eu")}
                    onMouseLeave={() => setHoveredPart(null)}
                  />
                </svg>

                {/* Center Stats */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    €{totalTrade.toFixed(1)}B
                  </span>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    Total Bilateral Trade
                  </span>
                </div>
              </div>

              {/* Legend Indicator */}
              <div className="flex gap-6 mt-6">
                <div 
                  className="flex items-center gap-2 cursor-pointer group"
                  onMouseEnter={() => setHoveredPart("india")}
                  onMouseLeave={() => setHoveredPart(null)}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-orange-500 transition-transform group-hover:scale-125" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">India Exports</span>
                </div>
                <div 
                  className="flex items-center gap-2 cursor-pointer group"
                  onMouseEnter={() => setHoveredPart("eu")}
                  onMouseLeave={() => setHoveredPart(null)}
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-blue-600 transition-transform group-hover:scale-125" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">EU Exports</span>
                </div>
              </div>

            </div>

          </div>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none">
            <button 
              onClick={prevSlide}
              className="pointer-events-auto w-12 h-12 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-md flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 focus:outline-none"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextSlide}
              className="pointer-events-auto w-12 h-12 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-md flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 focus:outline-none"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {tradeSectors.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx 
                    ? "bg-orange-500 w-8"
                    : "bg-slate-300 dark:bg-slate-700 w-2 hover:bg-orange-300"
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