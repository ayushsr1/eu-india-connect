"use client";
import { useState, useMemo } from "react";
import { 
  Car, Shirt, Wheat, Anchor, Gem, FlaskConical, 
  Mountain, Armchair, Search, Filter, AlertTriangle, 
  CheckCircle, ArrowRight, BookOpen, ShieldCheck 
} from "lucide-react";

const GOODS_DATA = [
  {
    id: "auto",
    name: "Automotive & EVs",
    icon: Car,
    category: "Industrial",
    flow: "EU to India",
    activeTariff: "60% - 125%",
    activeTariffVal: 85, // for progress indicator visual representation
    targetTariff: "10% - 15% (under quota)",
    targetTariffVal: 12,
    certifications: [
      "BIS (Bureau of Indian Standards)",
      "ARAI (Automotive Research Association of India) Approval",
      "WMI (World Manufacturer Identifier) Certificate"
    ],
    hurdles: "High base customs duty, strict local value addition rules (Rules of Origin), testing duplication, and lack of EV infrastructure incentives.",
    opportunity: "EU automakers gain high-end electric vehicle access; Indian component manufacturers integrate into global green transport supply chains."
  },
  {
    id: "textiles",
    name: "Textiles & Apparel",
    icon: Shirt,
    category: "Consumer Goods",
    flow: "India to EU",
    activeTariff: "9.6% - 12%",
    activeTariffVal: 11,
    targetTariff: "0% (Duty-Free)",
    targetTariffVal: 0,
    certifications: [
      "REACH Chemical Compliance",
      "OEKO-TEX Standard 100",
      "GOTS (Global Organic Textile Standard)"
    ],
    hurdles: "Strict rules of origin (double transformation rules), high ESG compliance costs, chemical restrictions, and carbon border adjustments.",
    opportunity: "Establishes a level playing field with duty-free competitors (Vietnam, Bangladesh); boosts India's high-value sustainable garment exports."
  },
  {
    id: "agri",
    name: "Agriculture & Wine",
    icon: Wheat,
    category: "Agricultural",
    flow: "EU to India",
    activeTariff: "30% - 150%",
    activeTariffVal: 90,
    targetTariff: "0% - 30% (excluding dairy)",
    targetTariffVal: 15,
    certifications: [
      "FSSAI Import Clearance",
      "SPS (Sanitary & Phytosanitary) Certificates",
      "Phytosanitary Import Permits"
    ],
    hurdles: "Sanitary and Phytosanitary (SPS) barriers, strict pesticide residue limits (MRLs), protected dairy and poultry exclusion lists.",
    opportunity: "Lower duties on Mediterranean wines, olive oil, and premium agricultural products, while safeguarding sensitive domestic farmers."
  },
  {
    id: "marine",
    name: "Marine & Seafood",
    icon: Anchor,
    category: "Agricultural",
    flow: "India to EU",
    activeTariff: "6% - 12%",
    activeTariffVal: 9,
    targetTariff: "0% (Duty-Free)",
    targetTariffVal: 0,
    certifications: [
      "EU Approved Processing Plants Inspection",
      "EIC Certificate of Inspection",
      "Catch Certifications for sustainable fishing"
    ],
    hurdles: "Stringent testing for antibiotics (chloramphenicol/nitrofurans), strict temperature/hygiene norms at processing stages.",
    opportunity: "Unlocks massive growth potential for Indian aquaculture (shrimp) in European retail and premium food service sectors."
  },
  {
    id: "gems",
    name: "Gems & Jewellery",
    icon: Gem,
    category: "Consumer Goods",
    flow: "Bilateral",
    activeTariff: "5% - 7.5%",
    activeTariffVal: 6,
    targetTariff: "0% - 2.5%",
    targetTariffVal: 1.5,
    certifications: [
      "KPCS (Kimberley Process Certification Scheme)",
      "Burea of Indian Standards Hallmarking",
      "GIA (Gemological Institute of America) Certifications"
    ],
    hurdles: "Import duty on raw gold and silver inputs in India, compliance with strict international anti-money laundering (AML) protocols.",
    opportunity: "India establishes itself as a premium global design hub; duty-free raw material imports reduce final production costs."
  },
  {
    id: "chemicals",
    name: "Specialty Chemicals",
    icon: FlaskConical,
    category: "Industrial",
    flow: "Bilateral",
    activeTariff: "7.5% - 10%",
    activeTariffVal: 8.5,
    targetTariff: "0% - 2.5%",
    targetTariffVal: 1,
    certifications: [
      "EU REACH Registration",
      "India REACH Compliance (draft status)",
      "ISO 14001 Environmental Management Standards"
    ],
    hurdles: "Intricate chemical registration process, differing safety data sheet (SDS) standards, and toxic substance controls.",
    opportunity: "Encourages joint ventures in active pharmaceutical ingredients (APIs), high-performance polymers, and advanced green chemicals."
  },
  {
    id: "mines",
    name: "Mines & Critical Minerals",
    icon: Mountain,
    category: "Industrial",
    flow: "Bilateral",
    activeTariff: "5% - 15%",
    activeTariffVal: 10,
    targetTariff: "0%",
    targetTariffVal: 0,
    certifications: [
      "Responsible Mining Certification",
      "ESG Compliance Reports",
      "Conflict-Free Minerals Verification"
    ],
    hurdles: "Export restrictions on raw minerals in India, strict European guidelines on supply chain environmental due diligence.",
    opportunity: "Secures reliable access to lithium, cobalt, and rare earths essential for battery and green energy hardware manufacturing."
  },
  {
    id: "furniture",
    name: "Home Décor & Furniture",
    icon: Armchair,
    category: "Consumer Goods",
    flow: "India to EU",
    activeTariff: "5.6% - 10.5%",
    activeTariffVal: 8,
    targetTariff: "0%",
    targetTariffVal: 0,
    certifications: [
      "FSC (Forest Stewardship Council) Certificate",
      "Phytosanitary Treatment Certification",
      "EN Standards for furniture safety"
    ],
    hurdles: "Wood sourcing traceability requirements, stringent compliance with timber regulation (EUTR), and design copying protection.",
    opportunity: "Slashes tariffs to zero, boosting competitive edge for hand-crafted Indian furniture and sustainable bamboo decor."
  }
];

export default function GoodsMarketAccess() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFlow, setSelectedFlow] = useState("All");
  const [expandedSector, setExpandedSector] = useState(GOODS_DATA[0].id);
  const [activeTab, setActiveTab] = useState("tariffs");

  // Filter logic
  const filteredData = useMemo(() => {
    return GOODS_DATA.filter((item) => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.certifications.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.hurdles.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesFlow = selectedFlow === "All" || item.flow === selectedFlow || item.flow === "Bilateral";

      return matchesSearch && matchesCategory && matchesFlow;
    });
  }, [searchQuery, selectedCategory, selectedFlow]);

  return (
    <section id="goods" className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-2">
            Regulatory & Tariff Matrix
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4 tracking-tight">
            Goods <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">Market Access</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-medium">
            Detailed sectoral breakdown of the tariff schedules, regulatory certification frameworks, and non-tariff barriers shaping bilateral trade.
          </p>
        </div>

        {/* Filter & Lookup Controls */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg mb-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search sector, certifications, hurdles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-slate-400 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
              >
                <option value="All">All Categories</option>
                <option value="Industrial">Industrial</option>
                <option value="Consumer Goods">Consumer Goods</option>
                <option value="Agricultural">Agricultural</option>
              </select>
            </div>

            {/* Flow Direction Filter */}
            <div className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-slate-400 shrink-0" />
              <select
                value={selectedFlow}
                onChange={(e) => setSelectedFlow(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
              >
                <option value="All">All Flows (Bilateral)</option>
                <option value="EU to India">EU to India Exports</option>
                <option value="India to EU">India to EU Exports</option>
              </select>
            </div>

          </div>
        </div>
        {/* Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sectors Side List Pane */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-6 shadow-xl lg:h-full flex flex-col justify-between">
            <div className="flex flex-col h-full overflow-hidden">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4 font-bold border-b border-slate-100 dark:border-slate-800/80 pb-3 flex justify-between items-center shrink-0">
                <span>Bilateral Sectors</span>
                <span className="bg-slate-105 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded text-[10px]">
                  {filteredData.length}
                </span>
              </div>
              <div className="flex-grow overflow-y-auto pr-1 space-y-3 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800 scrollbar-track-transparent max-h-[500px]">
                {filteredData.length > 0 ? (
                  filteredData.map((sector) => {
                    const SectorIcon = sector.icon;
                    const isActive = expandedSector === sector.id;
                    return (
                      <button
                        key={sector.id}
                        onClick={() => setExpandedSector(sector.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                          isActive 
                            ? "bg-slate-950 dark:bg-white border-transparent text-white dark:text-slate-950 shadow-md scale-[1.01]"
                            : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-850/60 text-slate-750 dark:text-slate-350 hover:bg-slate-55 dark:hover:bg-slate-950/80 hover:border-orange-300 dark:hover:border-orange-500/20"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className={`p-2.5 rounded-xl transition-all duration-300 ${
                            isActive
                              ? "bg-white/10 dark:bg-slate-900/10 text-orange-400 dark:text-orange-500"
                              : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800/60"
                          }`}>
                            <SectorIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-sm leading-snug">{sector.name}</h4>
                            <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? "text-orange-400" : "text-slate-500"}`}>
                              {sector.category}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isActive ? "translate-x-1 text-orange-400" : "text-slate-400 group-hover:translate-x-1"
                        }`} />
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-10 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 rounded-2xl">
                    <p className="text-slate-500 dark:text-slate-400 font-bold text-sm">No sectors match filters.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
 
          {/* Details Panel */}
          <div className="lg:col-span-8 lg:h-full">
            {(() => {
              const activeSector = GOODS_DATA.find((s) => s.id === expandedSector);
              if (!activeSector) return null;
 
              const SectorIcon = activeSector.icon;
 
              return (
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-200 dark:border-slate-800 p-8 md:p-10 shadow-xl animate-fade-in flex flex-col justify-between h-full">
                  
                  {/* Panel Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-6 shrink-0">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl bg-orange-500/10 dark:bg-orange-500/20 text-orange-500 flex items-center justify-center shrink-0">
                        <SectorIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">{activeSector.name}</h3>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800">
                            {activeSector.category}
                          </span>
                          <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border border-orange-100 dark:border-orange-850">
                            {activeSector.flow}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
 
                  {/* Tabs Switcher */}
                  <div className="flex gap-4 border-b border-slate-100 dark:border-slate-800/80 pb-3 mt-6 shrink-0">
                    <button
                      onClick={() => setActiveTab("tariffs")}
                      className={`pb-1 px-2 text-sm font-bold tracking-tight border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === "tariffs"
                          ? "border-orange-500 text-orange-550 dark:text-orange-500"
                          : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                      Tariffs & Opportunities
                    </button>
                    <button
                      onClick={() => setActiveTab("compliance")}
                      className={`pb-1 px-2 text-sm font-bold tracking-tight border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === "compliance"
                          ? "border-orange-500 text-orange-550 dark:text-orange-500"
                          : "border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-850 dark:hover:text-white"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Compliance & Barriers
                    </button>
                  </div>
 
                  {/* Active Tab Panel Content */}
                  {activeTab === "tariffs" ? (
                    <div className="flex-1 flex flex-col justify-between space-y-6 animate-fade-in mt-6 overflow-hidden">
                      {/* Tariff Comparisons */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Active Tariff Gauge */}
                        <div className="bg-slate-50 dark:bg-slate-950/40 p-6 rounded-2xl border border-slate-150 dark:border-slate-800/60 flex flex-col justify-between h-full">
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Active Tariff Rates
                            </span>
                            <h4 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-1 mb-4">
                              {activeSector.activeTariff}
                            </h4>
                          </div>
                          <div>
                            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-red-500 rounded-full" 
                                style={{ width: `${Math.min(activeSector.activeTariffVal, 100)}%` }}
                              />
                            </div>
                            <p className="text-[11px] text-slate-500 mt-2 font-semibold">
                              Represents average trade-weighted duty barriers currently applied.
                            </p>
                          </div>
                        </div>
 
                        {/* Target Tariff Gauge */}
                        <div className="bg-slate-50 dark:bg-slate-950/40 p-6 rounded-2xl border border-slate-150 dark:border-slate-800/60 flex flex-col justify-between h-full">
                          <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                              Target Tariff (Post-Agreement)
                            </span>
                            <h4 className="text-2xl md:text-3xl font-extrabold text-orange-500 mt-1 mb-4">
                              {activeSector.targetTariff}
                            </h4>
                          </div>
                          <div>
                            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full" 
                                style={{ width: `${Math.max(Math.min(activeSector.targetTariffVal, 100), 5)}%` }}
                              />
                            </div>
                            <p className="text-[11px] text-slate-500 mt-2 font-semibold">
                              Post-tariff phase-out schedule or immediate tariff elimination.
                            </p>
                          </div>
                        </div>
                      </div>
 
                      {/* Strategic Opportunity */}
                      <div className="p-6 bg-blue-50/40 dark:bg-blue-950/10 border border-blue-100 dark:border-blue-900/30 rounded-2xl flex items-start gap-4 mt-auto">
                        <BookOpen className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-1">
                            Bilateral Growth & Investment Opportunity
                          </h4>
                          <p className="text-sm text-slate-700 dark:text-slate-350 font-medium leading-relaxed">
                            {activeSector.opportunity}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col justify-between space-y-6 animate-fade-in mt-6 overflow-hidden">
                      {/* Certifications and Compliance */}
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Required Regulatory Certifications</h4>
                        </div>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {activeSector.certifications.map((cert, idx) => (
                            <li 
                              key={idx} 
                              className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/30 dark:bg-emerald-950/10 border border-emerald-100/70 dark:border-emerald-900/30 text-sm font-semibold text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{cert}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
 
                      {/* Trade Hurdles / Non-Tariff Barriers */}
                      <div className="p-6 bg-amber-50/40 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl flex items-start gap-4 mt-auto">
                        <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-white mb-1">
                            Active Non-Tariff Barriers & Trade Hurdles
                          </h4>
                          <p className="text-sm text-slate-700 dark:text-slate-350 font-medium leading-relaxed">
                            {activeSector.hurdles}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
 
                </div>
              );
            })()}
          </div>
 
        </div>

      </div>
    </section>
  );
}
