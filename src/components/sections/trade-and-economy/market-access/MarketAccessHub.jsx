import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Laptop, Shield, Sparkles, Link2, ExternalLink } from "lucide-react";
import GoodsMarketAccess from "./GoodsMarketAccess";
import ServicesMarketAccess from "./ServicesMarketAccess";
import TradeAgreements from "./TradeAgreements";

const stepResources = [
  // Trade in Goods Resources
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
    {
      title: "B2B Map",
      url: "https://b2bmap.com",
      type: "B2B Business Directory",
      desc: "B2BMAP helps businesses to connect and communicate digitall",
    }
  ],
  // Trade in Services Resources
  [
    {
      title: "Confederation of Indian Industry",
      url: "https://cii.in/",
      type: "Business Council",
      desc: "India's premier business association enabling B2B partnerships, international trade delegations, and services sector advocacy.",
    },
    {
      title: "European Union Film Festival—India",
      url: "https://euffindia.com/",
      type: "Cultural Exchange ",
      desc: "The film festival brings the finest and the biggest curation of European cinema",
    },
  ],
  // Bilateral Agreements Resources
  [
    {
      title: "DGFT",
      url: "https://www.dgft.gov.in/",
      type: "Directorate General of Foreign Trade ",
      desc: "DGFT is responsible for formulating and implementing the Foreign Trade Policy",
    },
    {
      title: "FEBI",
      url: "https://www.febi.co.in/",
      type: "Federation of European Business in India",
      desc: "FEBI was created to provide the European industry with a single, evidence-based voice to influence policymaking",
    },
    {
      title: "Ministry of Commerce & Industry: India-EU Trade",
      url: "https://commerce.gov.in/",
      type: "Government Portal",
      desc: "Official site of India's Ministry of Commerce and Industry providing updates on trade policies, negotiations, and bilateral cooperation.",
    },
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
      title: "Trade in Goods",
      subtitle: "Tariffs, Standards & Industrial Sectors",
      badge: "8 Sectors Profiled",
      icon: BookOpen,
      color: "from-blue-500 to-indigo-600",
      textColor: "text-blue-500",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500",
      activeBorderColor: "border-blue-600 dark:border-blue-500",
      component: GoodsMarketAccess,
    },
    {
      id: "services",
      title: "Trade in Services",
      subtitle: "IT, Digital Trade & Mobility",
      badge: "4 Segments Profiled",
      icon: Laptop,
      color: "from-orange-500 to-red-600",
      textColor: "text-orange-500",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500",
      activeBorderColor: "border-orange-600 dark:border-orange-500",
      component: ServicesMarketAccess,
    },
    {
      id: "agreements",
      title: "Bilateral Agreements",
      subtitle: "Bilateral FTAs, Investment & GI Pacts",
      badge: "3 Negotiation Tracks",
      icon: Shield,
      color: "from-emerald-500 to-teal-600",
      textColor: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500",
      activeBorderColor: "border-emerald-600 dark:border-emerald-500",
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
            Explore the three key pillars of the economic partnership. Select a category below to view detailed sectoral profiles, regulatory certifications, and trade frameworks.
          </p>
        </div>

        {/* Pillars Switcher Segmented Control */}
        <div className="max-w-4xl mx-auto mb-12 px-2">
          <div className="bg-slate-100/70 dark:bg-slate-900/60 p-1.5 rounded-2xl md:rounded-full border border-slate-200/50 dark:border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-1.5 md:gap-2 shadow-inner backdrop-blur-sm">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;

              return (
                <button
                  key={step.id}
                  onClick={() => handleStepChange(idx)}
                  className={`relative flex items-center justify-center gap-3 px-5 py-3.5 rounded-xl md:rounded-full font-bold text-sm md:text-base transition-all duration-300 cursor-pointer select-none group
                    ${isActive 
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-md border border-slate-200/40 dark:border-slate-700/40" 
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/40 dark:hover:bg-slate-800/30"
                    }`}
                >
                  <div className={`p-2 rounded-xl transition-colors duration-300 ${
                    isActive 
                      ? `${step.bgColor} ${step.textColor}` 
                      : "bg-slate-200/40 dark:bg-slate-850/40 text-slate-400 dark:text-slate-550 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                  }`}>
                    <Icon className="w-4 h-4 md:w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-start text-left">
                    <span className="leading-tight">{step.title}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold leading-none mt-0.5 hidden md:block font-mono">
                      {step.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Embedded Content Panel */}
        <div className="min-h-[500px] mb-16 transition-all duration-500">
          <ActiveComponent isEmbedded={true} />
        </div>

        {/* Contextual Resources Section */}
        <div className="max-w-5xl mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2rem] p-6 md:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-orange-500 font-bold block mb-1">
                Bilateral Trade Enablement
              </span>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
                Official Directories & Actionable Resources
              </h3>
              <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium">
                Official business desks, matchmakers, and regulatory databases corresponding to the selected pillar.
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

      </div>
    </section>
  );
}
