import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Laptop, Shield, Sparkles, Link2, ExternalLink } from "lucide-react";
import GoodsMarketAccess from "./GoodsMarketAccess";
import ServicesMarketAccess from "./ServicesMarketAccess";
import TradeAgreements from "./TradeAgreements";

const stepResources = [
  // Goods Market Access Resources
  [
    {
      title: "CBI Market Information Centre",
      url: "https://www.cbi.eu/market-information",
      type: "Market Intelligence",
      desc: "Detailed reports on European buyer requirements, safety guidelines, and market trends for exporters to the EU.",
    },
    {
      title: "Germany's Import Promotion Desk",
      url: "https://www.importpromotiondesk.de/en",
      type: "Matchmaking Desk",
      desc: "Bilateral initiative facilitating market entry and linking developing country exporters directly with European importers.",
    },
    {
      title: "Swedish Export Support Portal",
      url: "https://www.kommerskollegium.se/en/import--export/firms-in-developing-countries-wanting-to-export-to-sweden/",
      type: "Compliance Helpdesk",
      desc: "Official guidelines and resources from Kommerskollegium for companies looking to export goods and services to Sweden.",
    },
    {
      title: "Europages B2B Directory",
      url: "https://www.europages.co.uk/",
      type: "B2B Sourcing",
      desc: "Leading European B2B matchmaking search engine and business directory to find buyers, partners, and suppliers.",
    },
    {
      title: "wlw (Wer liefert was)",
      url: "https://www.wlw.de/en",
      type: "B2B Marketplace",
      desc: "The leading B2B marketplace in the DACH region (Germany, Austria, Switzerland) for commercial buyers and suppliers.",
    },
  ],
  // Services & Digital Trade Resources
  [
    {
      title: "Confederation of Indian Industry",
      url: "https://cii.in/",
      type: "Business Council",
      desc: "India's premier business association enabling B2B partnerships, international trade delegations, and services sector advocacy.",
    },
    {
      title: "EU-India Fast Track Mechanism",
      url: "https://euffindia.com/",
      type: "Investment Desk",
      desc: "Official platform designed to address trade issues, expedite clearances, and resolve hurdles for EU businesses active in India.",
    },
  ],
  // Interlocking Agreements Resources
  [
    {
      title: "Opportunity Hub EU",
      url: "https://opportunityhub.eu/",
      type: "Green Tech Matchmaking",
      desc: "EU-funded portal matchmaking green technology providers, sustainable businesses, and innovators between Europe and India.",
    },
  ],
];

export default function MarketAccessHub() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: "goods",
      title: "Goods Market Access",
      subtitle: "Tariff & Compliance Matrix",
      icon: BookOpen,
      color: "from-blue-500 to-indigo-600",
      textColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500",
      component: GoodsMarketAccess,
    },
    {
      id: "services",
      title: "Services & Digital Trade",
      subtitle: "Mobility & Tech Integration",
      icon: Laptop,
      color: "from-orange-500 to-red-600",
      textColor: "text-orange-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500",
      component: ServicesMarketAccess,
    },
    {
      id: "agreements",
      title: "Interlocking Agreements",
      subtitle: "FTA & Strategic Blocs",
      icon: Shield,
      color: "from-emerald-500 to-teal-600",
      textColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500",
      component: TradeAgreements,
    },
  ];

  // Hash-based navigation and sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === "#goods") {
        setActiveStep(0);
      } else if (hash === "#services") {
        setActiveStep(1);
      } else if (hash === "#agreements") {
        setActiveStep(2);
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleStepChange = (index) => {
    setActiveStep(index);
    const stepId = steps[index].id;
    window.history.pushState(null, null, `#${stepId}`);
  };

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      handleStepChange(activeStep + 1);
      const element = document.getElementById("market-access-hub");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleBack = () => {
    if (activeStep > 0) {
      handleStepChange(activeStep - 1);
      const element = document.getElementById("market-access-hub");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const ActiveComponent = steps[activeStep].component;

  return (
    <section 
      id="market-access-hub" 
      className="py-24 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Anchor targets to preserve original scroll IDs */}
      <div id="goods" className="absolute top-0 left-0 h-0 w-0 opacity-0" />
      <div id="services" className="absolute top-0 left-0 h-0 w-0 opacity-0" />
      <div id="agreements" className="absolute top-0 left-0 h-0 w-0 opacity-0" />

      {/* Decorative background glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-orange-500/5 dark:bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Hub Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 text-xs font-mono uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Policy Navigator</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4 tracking-tight">
            Bilateral <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">Market Access</span> Hub
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-base md:text-lg font-medium">
            Explore tariffs, non-tariff barriers, digital mobility, and strategic trade pacts at your own pace.
          </p>
        </div>

        {/* Stepper Progress bar & Indicators */}
        <div className="max-w-5xl mx-auto mb-16">
          {/* Progress track */}
          <div className="relative mb-6 hidden md:block">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 rounded-full" />
            <div 
              className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 via-orange-500 to-emerald-500 -translate-y-1/2 rounded-full transition-all duration-500" 
              style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              const isCompleted = activeStep > idx;

              return (
                <button
                  key={step.id}
                  onClick={() => handleStepChange(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 relative group ${
                    isActive 
                      ? "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 shadow-lg scale-[1.02]" 
                      : "bg-white/40 dark:bg-slate-900/30 border-slate-200/60 dark:border-slate-800/40 hover:bg-white dark:hover:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  {/* Step counter / state bubble */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isActive 
                      ? `bg-gradient-to-r ${step.color} text-white shadow-md shadow-orange-500/10` 
                      : isCompleted
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950" 
                      : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                  }`}>
                    {isCompleted ? (
                      <span className="text-sm font-extrabold font-mono">✓</span>
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Step {idx + 1} of {steps.length}
                    </div>
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight mt-0.5">
                      {step.title}
                    </h4>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold block mt-0.5">
                      {step.subtitle}
                    </span>
                  </div>

                  {/* Active bottom highlight bar */}
                  {isActive && (
                    <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r ${step.color}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Embedded Content Panel */}
        <div className="min-h-[500px] mb-12 transition-all duration-500">
          <ActiveComponent isEmbedded={true} />
        </div>

        {/* Contextual Resources Section */}
        <div className="max-w-5xl mx-auto mt-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-1">
                Bilateral Trade Enablement
              </span>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
                B2B Directories & Matchmaking Portals
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                Actionable resource desks and official business intelligence databases for EU-India trade.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <Link2 className="w-4 h-4 text-orange-500" />
              <span>{stepResources[activeStep].length} Verified Resources</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stepResources[activeStep].map((resource, index) => (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900 hover:border-orange-500/50 dark:hover:border-orange-500/50 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {resource.type}
                    </span>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-orange-500 transition-colors" />
                  </div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white mt-3 group-hover:text-orange-500 transition-colors">
                    {resource.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1 leading-relaxed">
                    {resource.desc}
                  </p>
                </div>
                <div className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-4 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  <span>Visit Official Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Footbar */}
        <div className="max-w-5xl mx-auto flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-8 mt-12">
          {/* Back button */}
          <button
            onClick={handleBack}
            disabled={activeStep === 0}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all ${
              activeStep === 0
                ? "text-slate-300 dark:text-slate-800 cursor-not-allowed"
                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Step</span>
          </button>

          {/* Current Progress bubble */}
          <div className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 tracking-wider">
            {activeStep + 1} / {steps.length} • {Math.round(((activeStep + 1) / steps.length) * 100)}% COMPLETE
          </div>

          {/* Next/Finish button */}
          <button
            onClick={handleNext}
            disabled={activeStep === steps.length - 1}
            className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm transition-all ${
              activeStep === steps.length - 1
                ? "bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed"
                : "bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:opacity-90 hover:scale-[1.02] shadow-md"
            }`}
          >
            <span>{activeStep === steps.length - 1 ? "Completed" : "Next Step"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
