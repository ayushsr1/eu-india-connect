import { useState } from "react";
import { investmentOverview } from "../../../../content/trade-and-economy/investment-flows/investmentOverview";
import { 
  TrendingUp, 
  Leaf, 
  Cpu, 
  Anchor, 
  ArrowRight, 
  Globe, 
  Zap, 
  Network, 
  Shield, 
  Rocket, 
  CheckCircle2, 
  ChevronRight,
  Sparkles,
  ArrowRightLeft,
  DollarSign
} from 'lucide-react';

const DOTTED_GRID = (
  <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
    <svg width="100%" height="100%">
      <pattern id="dot-grid" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="currentColor" className="text-slate-900 dark:text-white" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#dot-grid)" />
    </svg>
  </div>
);

const STAT_THEMES = [
  {
    border: "border-t-4 border-t-amber-500",
    hoverBg: "group-hover:shadow-amber-500/10",
    glow: "bg-amber-500/5",
    iconColor: "text-amber-500",
  },
  {
    border: "border-t-4 border-t-blue-500",
    hoverBg: "group-hover:shadow-blue-500/10",
    glow: "bg-blue-500/5",
    iconColor: "text-blue-500",
  },
  {
    border: "border-t-4 border-t-emerald-500",
    hoverBg: "group-hover:shadow-emerald-500/10",
    glow: "bg-emerald-500/5",
    iconColor: "text-emerald-500",
  }
];

const StatCard = ({ num, label, sub, idx }) => {
  const theme = STAT_THEMES[idx] || STAT_THEMES[0];
  return (
    <div className={`group relative bg-white dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 ${theme.border} rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${theme.hoverBg} overflow-hidden`}>
      {DOTTED_GRID}
      <div className={`absolute -right-8 -bottom-8 w-24 h-24 rounded-full ${theme.glow} blur-xl group-hover:scale-150 transition-transform duration-500`} />
      <div className="relative z-10">
        <div className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-2.5 transition-colors">
          {num}
        </div>
        <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1 flex items-center gap-1.5">
          <span className={`w-1.5 h-3 rounded-full ${theme.iconColor} bg-current`} />
          {label}
        </div>
        <div className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
          {sub}
        </div>
      </div>
    </div>
  );
};

const Sparkline = ({ points, colorClass, id }) => {
  const width = 120;
  const height = 44;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  
  const linePath = points.map((p, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = height - ((p - min) / range) * height;
    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const gradId = `sparkline-grad-${id}`;

  return (
    <svg width={width} height={height} className="overflow-visible select-none" viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" className={colorClass} />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" className={colorClass} />
        </linearGradient>
      </defs>
      
      {/* Grid lines */}
      <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="currentColor" className="text-slate-200/50 dark:text-slate-800/40" strokeDasharray="3,3" strokeWidth="1" />
      <line x1="0" y1={height - 2} x2={width} y2={height - 2} stroke="currentColor" className="text-slate-200/30 dark:text-slate-800/20" strokeWidth="1" />
      
      {/* Area under the line */}
      <path
        d={areaPath}
        fill={`url(#${gradId})`}
        className={`${colorClass} transition-all duration-300`}
      />
      
      {/* Line shadow glow */}
      <path
        d={linePath}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${colorClass} opacity-20 blur-[2px] transition-all duration-300`}
      />
      
      {/* Main line path */}
      <path
        d={linePath}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${colorClass} transition-all duration-300`}
      />
      
      {/* Pulse dot at the end point */}
      {points.length > 0 && (() => {
        const lastX = width;
        const lastY = height - ((points[points.length - 1] - min) / range) * height;
        return (
          <g className="transition-all duration-300">
            <circle
              cx={lastX}
              cy={lastY}
              r="4"
              fill="currentColor"
              className={`${colorClass} animate-ping opacity-45`}
            />
            <circle
              cx={lastX}
              cy={lastY}
              r="2.5"
              fill="currentColor"
              className={colorClass}
            />
          </g>
        );
      })()}
    </svg>
  );
};

const SECTOR_METADATA = {
  "semiconductors": {
    metric: "$110BN",
    metricLabel: "2030 Target Market",
    priorityIndex: 85,
    sparklinePoints: [20, 35, 50, 72, 88, 110],
    colorClass: "text-indigo-600 dark:text-indigo-400",
    bgClass: "bg-indigo-50 dark:bg-indigo-950/40 border-indigo-100 dark:border-indigo-900/40",
    barColor: "bg-indigo-500",
    glowColor: "group-hover:shadow-indigo-500/10"
  },
  "defense & security": {
    metric: "74% FDI",
    metricLabel: "Automatic Route Limit",
    priorityIndex: 75,
    sparklinePoints: [30, 42, 50, 60, 68, 74],
    colorClass: "text-rose-600 dark:text-rose-400",
    bgClass: "bg-rose-50 dark:bg-rose-950/40 border-rose-100 dark:border-rose-900/40",
    barColor: "bg-rose-500",
    glowColor: "group-hover:shadow-rose-500/10"
  },
  "blue economy": {
    metric: "€1.0BN",
    metricLabel: "Joint Ocean Pact",
    priorityIndex: 60,
    sparklinePoints: [10, 22, 38, 52, 78, 100],
    colorClass: "text-sky-600 dark:text-sky-400",
    bgClass: "bg-sky-50 dark:bg-sky-950/40 border-sky-100 dark:border-sky-900/40",
    barColor: "bg-sky-500",
    glowColor: "group-hover:shadow-sky-500/10"
  },
  "green & urban": {
    metric: "€13.0BN",
    metricLabel: "FDI Stock in India",
    priorityIndex: 90,
    sparklinePoints: [40, 58, 72, 88, 110, 130],
    colorClass: "text-emerald-600 dark:text-emerald-400",
    bgClass: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-100 dark:border-emerald-900/40",
    barColor: "bg-emerald-500",
    glowColor: "group-hover:shadow-emerald-500/10"
  },
  "startups": {
    metric: "100+",
    metricLabel: "Cooperation Hubs",
    priorityIndex: 80,
    sparklinePoints: [15, 32, 48, 65, 82, 102],
    colorClass: "text-amber-600 dark:text-amber-400",
    bgClass: "bg-amber-50 dark:bg-amber-950/40 border-amber-100 dark:border-amber-900/40",
    barColor: "bg-amber-500",
    glowColor: "group-hover:shadow-amber-500/10"
  }
};

export default function InvestmentOverview() {
  const { subhead, stats, sectors } = investmentOverview;
  
  const headline = "$136.5BN";

  // Strategic pillars data configuration
  const pillars = [
    {
      icon: TrendingUp,
      title: "Trade & Investment Engine",
      subtitle: "Removing bottlenecks, boosting ease of doing business",
      points: [
        "CETA offers duty-free access to 99% of India's exports to UK, covering nearly 100% trade value",
        "EU FDI stock €132.8Bn (2024) · some 6,000 EU companies · 3.7Mn direct jobs in India",
        "India–EFTA Desk: single-window for investors · Gateway to deeper engagement",
      ],
      metrics: [
        { label: "FDI Stock (2024)", value: "€132.8Bn" },
        { label: "EU Companies", value: "~6,000" },
        { label: "Direct Jobs", value: "3.7Mn" }
      ]
    },
    {
      icon: Leaf,
      title: "Green & Digital Transition",
      subtitle: "Aligning sustainable infrastructure and net-zero targets",
      points: [
        "Global Gateway €300Bn by 2027 · 120 smart infra projects in NE India",
        "EU-India Wind Business Summit + Green Hydrogen Task Force",
        "Smart & Sustainable Urbanisation: city-to-city cooperation",
      ],
      metrics: [
        { label: "Gateway Fund", value: "€300Bn" },
        { label: "NE projects", value: "120+" },
        { label: "Target", value: "Net Zero" }
      ]
    },
    {
      icon: Cpu,
      title: "Tech & Strategic Autonomy",
      subtitle: "Coordinating standardisation, tech controls and R&D",
      points: [
        "EU-India Semiconductor MoU · EU Chips Act 2030 · India semiconductor market to reach $100-110Bn",
        "EU-India Startup Partnership: Innovation hubs · DPI · TTC · EBTC ",
        "Defense: ESIWA+ & EUNAVFOR · Cybersec · Space Dialogue ",
      ],
      metrics: [
        { label: "Chip Target", value: "$110Bn" },
        { label: "FDI Limit", value: "74%" },
        { label: "Coop Hubs", value: "100+" }
      ]
    },
    {
      icon: Anchor,
      title: "Connectivity & Blue Economy",
      subtitle: "Securing maritime corridors and high-bandwidth links",
      points: [
        "€1Bn European Ocean Pact · Maritime Amrit Kaal Vision 2047",
        "Blue Raman submarine cable · Sustainable fisheries governance",
        "India-Middle East-Europe Corridor IMEC · Green shipping ecosystem",
      ],
      metrics: [
        { label: "Ocean Pact", value: "€1.0Bn" },
        { label: "Amrit Kaal", value: "2047" },
        { label: "Corridor", value: "IMEC" }
      ]
    },
  ];

  // Currently selected strategic pillar in the explorer
  const [activePillar, setActivePillar] = useState(0);

  // Sector icon helper mapping
  const getSectorIcon = (name) => {
    switch (name.toLowerCase()) {
      case "semiconductors": return Cpu;
      case "defense & security": return Shield;
      case "blue economy": return Anchor;
      case "green & urban": return Leaf;
      case "startups": return Rocket;
      default: return Sparkles;
    }
  };

  const renderPillarDetails = (pillar, i, isMobile = false) => {
    const ActiveIcon = pillar.icon;
    return (
      <div 
        id={isMobile ? `pillar-details-card-${i}` : undefined}
        className={`bg-white dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/85 overflow-hidden shadow-sm relative transition-all duration-300
        ${isMobile 
          ? "w-full mt-3 p-5 rounded-2xl border-l-[3px] border-l-blue-500 bg-slate-50/50 dark:bg-slate-950/20" 
          : "hidden lg:flex lg:col-span-7 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
        }`}
      >
        {DOTTED_GRID}
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-md">
              Cooperation Area Details
            </span>
            <ActiveIcon className="text-blue-600 dark:text-blue-400 opacity-20" size={isMobile ? 24 : 32} />
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
            {pillar.title}
          </h3>
          <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mb-6 pb-4 border-b border-slate-200/60 dark:border-slate-800/60">
            {pillar.subtitle}
          </p>

          {/* Point highlights */}
          <div className="space-y-4 mb-6 sm:mb-8">
            {pillar.points.map((pt, idx) => (
              <div key={idx} className="flex items-start gap-3.5 group/item">
                <div className="mt-1 shrink-0 p-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors duration-200">
                  <CheckCircle2 size={15} />
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed font-semibold transition-colors duration-200">
                  {pt}
                </p>
              </div>
            ))}
          </div>

          {/* Extra visual metrics grid to fill space */}
          {pillar.metrics && (
            <div className="grid grid-cols-3 gap-1.5 xs:gap-3 p-1.5 xs:p-3 sm:p-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800/65 shadow-inner">
              {pillar.metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center text-center p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-100/40 dark:border-slate-800/40 shadow-sm gap-1 min-w-0">
                  <div className="text-xs xs:text-sm sm:text-xl md:text-2xl font-black text-blue-600 dark:text-blue-400 tracking-tight leading-none truncate w-full">
                    {metric.value}
                  </div>
                  <div className="text-[8px] xs:text-[9px] sm:text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider sm:tracking-widest leading-tight line-clamp-2">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between relative z-10">
          <div className="text-[10px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500">
            Targeting 2030 Agenda Integration
          </div>
          <div className="text-[10px] sm:text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
            Explore Global Gateway Details Below
            <ArrowRight size={12} className="animate-pulse" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full text-slate-800 dark:text-slate-100">
      
      {/* 1. INTERACTIVE CORRIDOR HERO BANNER */}
      <div className="max-w-5xl mx-auto mb-16 md:mb-20">
        
        {/* Dynamic Header container */}
        <div className="relative bg-slate-50 dark:bg-slate-900/40 rounded-3xl p-6 sm:p-10 border border-slate-200/60 dark:border-slate-800/80 shadow-sm overflow-hidden">
          {DOTTED_GRID}
          
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />

          {/* Top category label */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200/60 dark:border-slate-800/60 relative z-10">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/50 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider">
              <Globe size={13} className="animate-spin-slow" />
              Bilateral Economic Dashboard
            </div>
          </div>

          {/* Corridor Visual */}
          <div className="grid md:grid-cols-3 items-center gap-6 sm:gap-8 relative z-10 py-2">
            
            {/* European Union Node */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right group">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-200/80 dark:border-slate-700/80 shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 120 80" className="w-full h-full object-cover">
                  <rect width="120" height="80" fill="#003399" />
                  <g fill="#FFCC00" transform="translate(60,40)">
                    {Array.from({ length: 12 }).map((_, i) => {
                      const angle = (i * 30 * Math.PI) / 180;
                      const x = 22 * Math.sin(angle);
                      const y = -22 * Math.cos(angle);
                      return (
                        <path
                          key={i}
                          transform={`translate(${x}, ${y}) scale(0.65)`}
                          d="M0,-5 L1.5,-1.5 L5,-1.5 L2,1 L3.5,4.5 L0,2.5 L-3.5,4.5 L-2,1 L-5,-1.5 L-1.5,-1.5 Z"
                        />
                      );
                    })}
                  </g>
                </svg>
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-3 mb-0.5">
                European Union
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">
                27 Member Economies
              </p>
            </div>

            {/* Central glowing link node */}
            <div className="flex flex-col items-center justify-center text-center py-4 relative">
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <ArrowRightLeft size={12} className="text-indigo-500" />
                Annual Exchange
              </div>
              <div className="text-4xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tight animate-fade-in drop-shadow-xs">
                {headline}
              </div>
              <div className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-wide">
                Goods & Services
              </div>
            </div>

            {/* India Node */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left group">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-slate-200/80 dark:border-slate-700/80 shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 120 80" className="w-full h-full object-cover">
                  <rect width="120" height="26.67" fill="#FF9933" />
                  <rect y="26.67" width="120" height="26.67" fill="#FFFFFF" />
                  <rect y="53.34" width="120" height="26.67" fill="#138808" />
                  <circle cx="60" cy="40" r="8" fill="none" stroke="#000080" strokeWidth="1.2" />
                  <circle cx="60" cy="40" r="1.5" fill="#000080" />
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 15 * Math.PI) / 180;
                    const x2 = 60 + 8 * Math.sin(angle);
                    const y2 = 40 - 8 * Math.cos(angle);
                    return (
                      <line
                        key={i}
                        x1="60"
                        y1="40"
                        x2={x2}
                        y2={y2}
                        stroke="#000080"
                        strokeWidth="0.5"
                      />
                    );
                  })}
                </svg>
              </div>
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white mt-3 mb-0.5">
                India
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wide">
                Largest Global Democracy
              </p>
            </div>

          </div>

          {/* Subheading details */}
          <div className="text-center mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800/60 relative z-10">
            <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
              {subhead}
            </p>
          </div>

        </div>
      </div>

      {/* 2. STATS GRID */}
      <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
        {stats.map((s, i) => (
          <StatCard key={i} num={s.num} label={s.label} sub={s.sub} idx={i} />
        ))}
      </div>

      {/* 3. INTERACTIVE BILATERAL COOPERATION EXPLORER */}
      <div className="mb-16 md:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-xl">
            <Network size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Bilateral Cooperation Areas
          </h2>
        </div>

        {/* Large Side-by-Side Dashboard Layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left panel: Vertical Navigation Links */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              const isActive = activePillar === i;
              return (
                <div key={i} id={`pillar-btn-wrapper-${i}`} className="w-full">
                  <button
                    onClick={() => {
                      const isNew = activePillar !== i;
                      
                      if (isNew) {
                        let targetY = window.scrollY;
                        const el = document.getElementById(`pillar-btn-wrapper-${i}`);
                        if (el) {
                          const currentTop = el.getBoundingClientRect().top + window.scrollY;
                          targetY = currentTop - 90; // offset for sticky header

                          if (activePillar !== null && activePillar < i) {
                            const activeEl = document.getElementById(`pillar-details-card-${activePillar}`);
                            if (activeEl) {
                              targetY -= activeEl.offsetHeight;
                            }
                          }
                        }

                        setActivePillar(i);

                        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                          window.scrollTo({ top: targetY, behavior: 'smooth' });
                        }
                      } else {
                        if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                          setActivePillar(null);
                        }
                      }
                    }}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center gap-5 relative overflow-hidden group
                      ${isActive 
                        ? "bg-blue-600/95 text-white border-blue-500 shadow-md shadow-blue-500/10 scale-[1.01]" 
                        : "bg-white dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/85 hover:border-blue-500/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300"
                      }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow-400" />
                    )}
                    <div className={`p-3 rounded-xl shrink-0 transition-colors
                      ${isActive 
                        ? "bg-white/10 text-white" 
                        : "bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 group-hover:bg-blue-100/50 dark:group-hover:bg-slate-700"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <div className="grow">
                      <h4 className="font-extrabold text-lg tracking-tight leading-tight mb-1">
                        {pillar.title}
                      </h4>
                      <p className={`text-xs sm:text-sm font-semibold leading-normal ${isActive ? "text-blue-100" : "text-slate-500 dark:text-slate-400"}`}>
                        {pillar.subtitle}
                      </p>
                    </div>
                    <ChevronRight size={18} className={`shrink-0 transition-transform ${isActive ? "text-white translate-x-1 rotate-90 lg:rotate-0" : "text-slate-400 group-hover:translate-x-1"}`} />
                  </button>

                  {/* Mobile Accordion details panel */}
                  <div
                    className={`transition-all duration-300 ease-in-out lg:hidden
                      ${isActive ? "max-h-[5000px] overflow-visible" : "max-h-0 overflow-hidden"}`}
                  >
                    {isActive && renderPillarDetails(pillar, i, true)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: Active Pillar Details Screen (Desktop Only) */}
          {renderPillarDetails(pillars[activePillar !== null ? activePillar : 0], activePillar !== null ? activePillar : 0, false)}

        </div>
      </div>

      {/* 4. PRIORITY SECTORS */}
      <div className="pt-2">
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <div className="p-2 bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-xl">
            <Zap size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Priority Sectors
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors?.map((s, i) => {
            const Icon = getSectorIcon(s.name);
            const meta = SECTOR_METADATA[s.name.toLowerCase()] || SECTOR_METADATA["semiconductors"];
            
            // Extract chips/badges by splitting on the dot indicator
            const badges = s.detail.split("·").map(b => b.trim()).filter(Boolean);
            
            return (
              <div 
                key={i} 
                className={`group relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/85 hover:border-blue-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between ${meta.glowColor}`}
              >
                {DOTTED_GRID}
                
                <div>
                  {/* Top sector header with icon and metric */}
                  <div className="flex flex-col gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800/50">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${meta.bgClass} ${meta.colorClass} transition-colors duration-350 shrink-0`}>
                        <Icon size={22} className="transition-transform duration-500 group-hover:rotate-12" />
                      </div>
                      <div className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight leading-tight">
                        {s.name}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between gap-2 bg-slate-50/85 dark:bg-slate-950/45 px-3 py-2 rounded-xl border border-slate-200/60 dark:border-slate-800/50">
                      <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {meta.metricLabel}
                      </span>
                      <span className={`text-sm sm:text-base font-black ${meta.colorClass} tracking-tight leading-none shrink-0`}>
                        {meta.metric}
                      </span>
                    </div>
                  </div>

                  {/* Visualizations Container */}
                  <div className="my-4 p-4 bg-slate-50/50 dark:bg-slate-950/30 rounded-2xl border border-slate-100/50 dark:border-slate-800/20 space-y-4">
                    {/* Cooperation Index Progress Bar */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                          Cooperation Index
                        </span>
                        <span className={`text-xs font-extrabold ${meta.colorClass}`}>
                          {meta.priorityIndex}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-200/50 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${meta.barColor} rounded-full transition-all duration-1000`}
                          style={{ width: `${meta.priorityIndex}%` }}
                        />
                      </div>
                    </div>

                    {/* Growth Projection Line Graph */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/40 flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                          Growth Trajectory
                        </span>
                        <span className="text-[9px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">
                          Relative Proj. Trend
                        </span>
                      </div>
                      <div className="shrink-0 flex items-center p-1 bg-white dark:bg-slate-900/60 rounded-xl border border-slate-100/60 dark:border-slate-800/40">
                        <Sparkline points={meta.sparklinePoints} colorClass={meta.colorClass} id={s.name.toLowerCase().replace(/[^a-z0-9]/g, '-')} />
                      </div>
                    </div>
                  </div>

                  {/* Render parsed details as clean tags */}
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {badges.map((badge, idx) => (
                      <span 
                        key={idx} 
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/40 group-hover:border-blue-500/20 group-hover:bg-blue-50/10 dark:group-hover:bg-blue-950/10 transition-all"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${meta.colorClass} bg-current opacity-70`} />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                    Joint Target Sector
                  </span>
                  <ChevronRight size={14} className="text-slate-300 dark:text-slate-700 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
