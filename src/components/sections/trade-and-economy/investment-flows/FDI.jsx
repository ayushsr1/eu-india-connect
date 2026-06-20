"use client";
import { useState, useEffect } from "react";
import { fdiData } from "../../../../content/trade-and-economy/investment-flows/fdi";
import { Car, Zap, Laptop, Beaker, Cog, Shield, Info, ArrowRight } from "lucide-react";

const SECTORS_DATA = [
  {
    id: "automotive",
    name: "Automotive & EVs",
    icon: Car,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
    textColor: "text-orange-600 dark:text-orange-400",
    borderColor: "border-orange-200 dark:border-orange-800",
    euCountries: [
      { name: "Germany", share: 55 },
      { name: "France", share: 25 },
      { name: "Italy", share: 12 },
      { name: "Sweden", share: 8 }
    ],
    indianStates: [
      { name: "Tamil Nadu", share: 40 },
      { name: "Maharashtra", share: 35 },
      { name: "Karnataka", share: 15 },
      { name: "Haryana", share: 10 }
    ],
    highlight: "Volkswagen Group's massive EV production line expansion in Pune, Mercedes-Benz luxury EV assembly in Chakan, and Renault-Nissan's long-term R&D alliance in Chennai."
  },
  {
    id: "renewable",
    name: "Renewable Energy",
    icon: Zap,
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-50 dark:bg-amber-950/20",
    textColor: "text-amber-600 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800",
    euCountries: [
      { name: "Spain", share: 40 },
      { name: "Denmark", share: 30 },
      { name: "Germany", share: 20 },
      { name: "France", share: 10 }
    ],
    indianStates: [
      { name: "Rajasthan", share: 45 },
      { name: "Gujarat", share: 30 },
      { name: "Andhra Pradesh", share: 15 },
      { name: "Tamil Nadu", share: 10 }
    ],
    highlight: "Spanish giants investing in massive solar grids in Thar Desert, Danish offshore wind developers collaborating on Tamil Nadu coastlines, and French green hydrogen project partnerships."
  },
  {
    id: "tech",
    name: "Technology & IT",
    icon: Laptop,
    color: "from-blue-500 to-indigo-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
    textColor: "text-blue-600 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800",
    euCountries: [
      { name: "Netherlands", share: 45 },
      { name: "Ireland", share: 30 },
      { name: "Germany", share: 15 },
      { name: "Sweden", share: 10 }
    ],
    indianStates: [
      { name: "Karnataka", share: 50 },
      { name: "Telangana", share: 30 },
      { name: "Maharashtra", share: 15 },
      { name: "Delhi NCR", share: 5 }
    ],
    highlight: "Dutch semiconductor fabrication equipment hubs, Irish software development centers, and Swedish global R&D networks centered in Bengaluru's Silicon Valley."
  },
  {
    id: "pharma",
    name: "Pharmaceuticals",
    icon: Beaker,
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/20",
    textColor: "text-emerald-600 dark:text-emerald-400",
    borderColor: "border-emerald-200 dark:border-emerald-800",
    euCountries: [
      { name: "Belgium", share: 40 },
      { name: "Germany", share: 30 },
      { name: "France", share: 20 },
      { name: "Italy", share: 10 }
    ],
    indianStates: [
      { name: "Telangana", share: 45 },
      { name: "Andhra Pradesh", share: 25 },
      { name: "Gujarat", share: 20 },
      { name: "Maharashtra", share: 10 }
    ],
    highlight: "Belgian biopharma manufacturing in Hyderabad's Genome Valley, German pharmaceutical plants in Gujarat, and clinical trial collaborations with French CROs."
  },
  {
    id: "machinery",
    name: "Heavy Machinery",
    icon: Cog,
    color: "from-slate-500 to-slate-800",
    bgColor: "bg-slate-100 dark:bg-slate-800/40",
    textColor: "text-slate-700 dark:text-slate-300",
    borderColor: "border-slate-300 dark:border-slate-700",
    euCountries: [
      { name: "Germany", share: 50 },
      { name: "Sweden", share: 25 },
      { name: "Finland", share: 15 },
      { name: "Austria", share: 10 }
    ],
    indianStates: [
      { name: "Maharashtra", share: 40 },
      { name: "Tamil Nadu", share: 30 },
      { name: "Gujarat", share: 20 },
      { name: "West Bengal", share: 10 }
    ],
    highlight: "German machine tool hubs in Pune, Swedish bearing manufacturers in Chennai, and Finnish heavy engineering and marine propulsion manufacturing centers."
  }
];

export default function FDI() {
  const { kpis, collaborationAreas, insights } = fdiData;
  const [selectedSector, setSelectedSector] = useState(SECTORS_DATA[0]);
  const [animProgress, setAnimProgress] = useState(false);

  // Trigger progress bar animations on sector change
  useEffect(() => {
    setAnimProgress(false);
    const timer = setTimeout(() => setAnimProgress(true), 50);
    return () => clearTimeout(timer);
  }, [selectedSector]);

  const SectorIcon = selectedSector.icon;

  return (
    <div className="w-full h-full text-slate-900 dark:text-white">
      
      {/* 1. Header & KPI Grid */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-2">
          Foreign Direct Investment Dashboard
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4 tracking-tight">
          Deep, Broad <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">and Growing</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-medium">
          European FDI in India has surged over 100% in the last decade. With the FTA concluded, capital inflows are setting new records across manufacturing, clean energy, and digital sectors.
        </p>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {kpis.map((k, i) => (
          <div 
            key={i} 
            className="text-center group p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 hover:shadow-xl dark:hover:shadow-orange-950/20 transition-all duration-300"
          >
            <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 mb-3">
              {k.num}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              {k.label}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Interactive FDI Dashboard */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Interactive Sector Analysis
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            Select a Sector to View Bilateral Capital Distribution
          </h3>
        </div>

        {/* Sector Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {SECTORS_DATA.map((sector) => {
            const IconComponent = sector.icon;
            const isSelected = selectedSector.id === sector.id;
            return (
              <button
                key={sector.id}
                onClick={() => setSelectedSector(sector)}
                className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition-all duration-300 ${
                  isSelected
                    ? `bg-slate-900 dark:bg-white border-transparent text-white dark:text-slate-950 shadow-lg scale-105`
                    : `bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-orange-400 hover:text-orange-500`
                }`}
              >
                <IconComponent className="w-6 h-6 mb-3" />
                <span className="text-xs font-bold tracking-tight">{sector.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dashboard Visualization Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-xl">
          
          {/* Left Column: Top EU Investors */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">EU</span>
              <h4 className="font-extrabold text-lg tracking-tight">Top Investing EU Countries</h4>
            </div>
            
            <div className="space-y-5">
              {selectedSector.euCountries.map((country, idx) => (
                <div key={country.name} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{country.name}</span>
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{country.share}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-1000 ease-out"
                      style={{
                        width: animProgress ? `${country.share}%` : "0%",
                        transitionDelay: `${idx * 100}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spacer Icon Container */}
          <div className="hidden lg:flex lg:col-span-2 items-center justify-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center border animate-pulse ${selectedSector.bgColor} ${selectedSector.borderColor} ${selectedSector.textColor}`}>
              <SectorIcon className="w-8 h-8" />
            </div>
          </div>

          {/* Right Column: Receiving Indian States */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400">IND</span>
              <h4 className="font-extrabold text-lg tracking-tight">Receiving Indian States</h4>
            </div>

            <div className="space-y-5">
              {selectedSector.indianStates.map((state, idx) => (
                <div key={state.name} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{state.name}</span>
                    <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">{state.share}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-1000 ease-out"
                      style={{
                        width: animProgress ? `${state.share}%` : "0%",
                        transitionDelay: `${idx * 100}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights & Projects Section */}
          <div className="lg:col-span-12 mt-4 p-6 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-start gap-4">
            <Info className="w-6 h-6 text-orange-500 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-1">
                {selectedSector.name} R&D and Manufacturing Focus
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                {selectedSector.highlight}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Corporate Expansion & Cooperation Priorities */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-2">
            EU Enterprise Survey Insights
          </span>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            Expansion Priorities & Cooperation Focus Areas
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto mt-2 font-medium">
            Surveyed European firms in India highlight the following key sectors for investment expansion and collaborative R&D under the 2030 Roadmap:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collaborationAreas?.map((item, idx) => {
            // Give each card a distinct gradient highlight or index accent
            const colors = [
              { border: "hover:border-blue-500/50", text: "text-blue-600 dark:text-blue-400", bar: "bg-blue-600" },
              { border: "hover:border-emerald-500/50", text: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-600" },
              { border: "hover:border-violet-500/50", text: "text-violet-600 dark:text-violet-400", bar: "bg-violet-600" },
              { border: "hover:border-amber-500/50", text: "text-amber-600 dark:text-amber-400", bar: "bg-amber-600" },
              { border: "hover:border-cyan-500/50", text: "text-cyan-600 dark:text-cyan-400", bar: "bg-cyan-600" },
              { border: "hover:border-rose-500/50", text: "text-rose-600 dark:text-rose-400", bar: "bg-rose-600" }
            ];
            const theme = colors[idx % colors.length];

            return (
              <div 
                key={idx}
                className={`group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 ${theme.border} transition-all duration-350 shadow-sm hover:shadow-md flex flex-col justify-between`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-550">
                      AREA 0{idx + 1}
                    </span>
                    <span className={`text-2xl font-black ${theme.text}`}>
                      {item.pct}%
                    </span>
                  </div>
                  <h4 className="text-base font-extrabold text-slate-800 dark:text-white leading-snug mb-3">
                    {item.label}
                  </h4>
                </div>
                <div className="w-full mt-4">
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${theme.bar} opacity-80 group-hover:opacity-100 transition-all duration-1000`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Bottom Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-slate-200 dark:border-slate-800">
        {insights.map((ins, i) => (
          <div key={i} className="text-center group p-6">
            <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500 mb-3">
              {ins.num}
            </div>
            <div className="text-[13px] text-slate-500 dark:text-slate-400 font-bold leading-relaxed uppercase tracking-wider">
              {ins.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

