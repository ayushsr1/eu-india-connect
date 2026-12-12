import React, { useState, useEffect, useMemo } from "react";
import { X, Cpu, Sparkles, ArrowRight } from "lucide-react";
import { KNOWLEDGE_INDEX } from "../../content/searchKnowledge";

const LOADING_STEPS = [
  { p: 20, text: "Scanning strategic policy index..." },
  { p: 50, text: "Formatting bilateral alignment metrics..." },
  { p: 80, text: "Preparing executive policy summary..." },
  { p: 100, text: "Briefing Ready!" }
];

function checkOffTopic(query) {
  const strategicTriggers = [
    "trade", "tariff", "export", "import", "cbam", "bilateral", "fta", "market", "commerce", "economy", "goods", "services",
    "talent", "mobility", "visa", "schengen", "blue card", "career", "jobs", "education", "student", "university", "exchange", "skills", "migration",
    "startup", "venture", "investment", "funding", "incubator", "accelerator", "capital", "fdi", "investor", "founders", "unicorn", "co-investment",
    "green", "hydrogen", "solar", "energy", "clean", "renewable", "carbon", "climate", "sustainability", "wind", "electric", "battery", "ev",
    "digital", "regulation", "ai", "artificial intelligence", "tech", "data", "gdpr", "dpdp", "privacy", "ttc", "cyber", "semiconductor", "quantum", "standards",
    "space", "satellites", "defense", "military", "security", "telecom", "maritime", "shipping", "agriculture", "pharma", "health", "cooperation", "policy",
    "india", "eu", "europe", "hub", "connect", "agenda", "brief", "strategic", "partnership", "forum", "timeline", "framework", "action", "plan", "roadmap"
  ];

  const words = query.toLowerCase().split(/\s+/).filter((word) => word.length > 2);
  const isStrategic = words.some((word) =>
    strategicTriggers.some((trigger) => trigger.includes(word) || word.includes(trigger))
  );
  return !isStrategic && words.length > 0;
}

function synthesizeQuery(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return { data: KNOWLEDGE_INDEX[0], isOffTopic: false };

  const matchedItem = KNOWLEDGE_INDEX.find((item) =>
    item.keywords.some((keyword) =>
      keyword.length > 0 &&
      (normalized.includes(keyword) || (normalized.length >= 2 && keyword.includes(normalized)))
    )
  );
  if (matchedItem) return { data: matchedItem, isOffTopic: false };

  const isOffTopic = checkOffTopic(normalized);
  if (isOffTopic) {
    const tradeBaseline = KNOWLEDGE_INDEX.find((item) => item.id === "trade");
    return {
      data: {
        ...tradeBaseline,
        pivotTitle: `Bilateral Agricultural Regulations (Related to '${query}')`,
        pivotText: `I noticed you searched for '${query}'. While our search corridor focuses on the EU-India Strategic Partnership, did you know that bilateral frameworks heavily govern agricultural imports (like cocoa tariffs or food security standards)? Let's explore how trade agreements govern cross-border commerce!`
      },
      isOffTopic: true
    };
  }

  const capitalizedQuery = query.replace(/\b\w/g, (letter) => letter.toUpperCase());
  let categoryName = "Strategic Bilateral Development Corridor";
  if (normalized.match(/(tech|ai|quantum|digital|space|cyber|semiconductor|hardware)/)) {
    categoryName = "Digital & DeepTech Collaboration";
  } else if (normalized.match(/(green|energy|solar|hydrogen|climate|carbon|sustainability)/)) {
    categoryName = "Clean Energy & Ecological Pact";
  } else if (normalized.match(/(job|visa|career|student|exchange|education|mobility)/)) {
    categoryName = "Bilateral Mobility Corridor";
  }

  return {
    data: {
      id: "synthesized",
      title: `${capitalizedQuery} Strategic Alignment Hub`,
      subtitle: `EU-India Co-innovation Blueprint • ${categoryName}`,
      summary: `The EU and India are actively exploring strategic avenues for ${capitalizedQuery}. By aligning regional developmental goals, technical standards, and joint venture funds under the EU-India Trade & Technology Council (TTC) frameworks, both regions seek to scale security, efficiency, and sustainability in the ${capitalizedQuery} domain.`,
      recommendations: [
        `Formulate a shared standards guidelines paper under the next TTC summit.`,
        `Initiate a dual-degree vocational exchange focusing on ${capitalizedQuery} architectures.`,
        `Encourage joint venture syndication between EU VC and Indian tech accelerators.`
      ]
    },
    isOffTopic: false
  };
}

export default function SearchVisualizerModal({ query, onClose }) {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Compiling bilateral policy parameters...");
  const { data: synthesizedData, isOffTopic } = useMemo(() => synthesizeQuery(query), [query]);

  // Keyboard close trigger (Escape key)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Body scroll lock effect
  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  useEffect(() => {
    let currentPct = 0;
    let completionTimeout;
    const interval = setInterval(() => {
      currentPct += 2;
      setProgress(currentPct);

      const matchedStep = LOADING_STEPS.find(step => currentPct <= step.p);
      if (matchedStep) {
        setLoadingText(matchedStep.text);
      }

      if (currentPct >= 100) {
        clearInterval(interval);
        completionTimeout = setTimeout(() => setLoading(false), 150);
      }
    }, 12);

    return () => {
      clearInterval(interval);
      clearTimeout(completionTimeout);
    };
  }, [query]);

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in cursor-pointer"
    >
      {/* Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Container */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[85vh] md:max-h-[90vh] bg-slate-900/90 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-white cursor-default"
      >
        
        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/95 backdrop-blur-md px-6">
            <div className="w-12 h-12 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
              <Cpu className="w-5 h-5 text-primary animate-pulse" />
            </div>

            <div className="mt-4 text-center max-w-xs">
              <h3 className="text-sm font-bold tracking-wide bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent flex items-center justify-center gap-1.5">
                <Sparkles className="w-4 h-4 text-orange-400 animate-pulse" /> Bilateral Policy Synthesis
              </h3>
              <p className="text-xs text-slate-400 mt-1 h-5 animate-pulse">{loadingText}</p>
              
              <div className="w-44 h-1 bg-slate-800 rounded-full mt-3 overflow-hidden mx-auto border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 bg-slate-950/45 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-gradient-to-br from-primary to-orange-500 rounded-lg text-white shadow-md">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white leading-none">Bilateral Strategic Explorer</h2>
              <p className="text-[10px] text-slate-400 mt-1">Topic: <span className="text-orange-400 font-mono font-semibold">"{query}"</span></p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white active:text-white bg-white/5 hover:bg-white/10 active:bg-white/15 rounded-full transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Context Intercept banner */}
        {isOffTopic && (
          <div className="bg-gradient-to-r from-orange-950/20 to-blue-950/20 border-b border-orange-500/10 px-5 py-2.5 flex items-start gap-2.5 flex-shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5 animate-pulse" />
            <p className="text-[10px] text-slate-300 leading-normal">
              <span className="font-bold text-orange-400">Context Pivot:</span> {synthesizedData?.pivotText}
            </p>
          </div>
        )}

        {/* Modal Body */}
        {synthesizedData && (
          <div className="p-6 space-y-5 overflow-y-auto flex-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            
            {/* Title & Category Header */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400">
                {isOffTopic ? "Trade Baseline Briefing" : synthesizedData.subtitle || "Bilateral Strategic Briefing"}
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                {isOffTopic ? synthesizedData.pivotTitle : synthesizedData.title}
              </h3>
            </div>

            {/* Strategic Briefing Paragraph */}
            <p className="text-xs text-slate-300 leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5">
              {synthesizedData.summary}
            </p>

            {/* Action Takeaways */}
            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Bilateral Priority Deliverables</h4>
              
              <div className="space-y-2.5">
                {synthesizedData.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 flex-shrink-0" />
                    <p className="text-xs text-slate-300 leading-normal">{rec}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Modal Footer Links */}
        <div className="border-t border-white/5 px-5 py-4 bg-slate-950/45 flex items-center justify-between text-[11px] text-slate-400 flex-shrink-0">
          <div className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>EU-India Co-innovation Brief</span>
          </div>
          
          {synthesizedData?.id && synthesizedData.id !== "synthesized" ? (
            <a 
              href={
                synthesizedData.id === "trade" 
                  ? "/trade-and-economy/eu-india-trade" 
                  : synthesizedData.id === "talent"
                  ? "/talent-and-innovation/talent-and-mobility"
                  : synthesizedData.id === "startups"
                  ? "/talent-and-innovation/industrial-tech-innovation"
                  : synthesizedData.id === "green"
                  ? "/framework-and-policy/strategic-agenda"
                  : "/framework-and-policy/policy-briefs"
              }
              onClick={onClose}
              className="flex items-center gap-1 text-blue-400 hover:text-orange-400 transition-all font-semibold"
            >
              Explore Hub Section <ArrowRight className="w-3 h-3" />
            </a>
          ) : (
            <a 
              href="/framework-and-policy/strategic-agenda" 
              onClick={onClose}
              className="flex items-center gap-1 text-blue-400 hover:text-orange-400 transition-all font-semibold"
            >
              Strategic Agenda Hub <ArrowRight className="w-3 h-3" />
            </a>
          )}
        </div>

      </div>
    </div>
  );
}
