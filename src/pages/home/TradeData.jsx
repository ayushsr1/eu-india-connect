import React from 'react';
import { Lightbulb, Euro, Globe2, TrendingUp, Shield, Rocket, Building2, Factory, Leaf, Anchor, Scale, Zap, Briefcase, GraduationCap, Users } from 'lucide-react';

export default function TradeDataInsights() {

const factsData = [
  {
    id: "EIB",
    title: "EIB Investment",
    category: "Finance",
    icon: <Euro className="w-8 h-8" />,
    color: "from-primary to-slate-900 border-secondary",
    front: "EIB",
    back: "The European Investment Bank, under the EU’s Global Gateway strategy, is scaling multi-billion euro investments across renewable energy, urban transport, and digital infrastructure—driving India's green and digital transformation"
  },

  {
    id: "EFTA",
    title: "EFTA $100B Deal",
    category: "Agreements",
    icon: <Globe2 className="w-8 h-8" />,
    color: "from-secondary to-slate-800 border-primary",
    front: "TEPA & CETA",
    back: "In 2024, India signed a landmark Trade and Economic Partnership Agreement (TEPA) with EFTA countries, bringing $100 Billion in guaranteed FDI and 1 million jobs over 15 years."
  },

  {
    id: "TTC",
    title: "Trade & Tech Council",
    category: "Technology",
    icon: <Rocket className="w-8 h-8" />,
    color: "from-secondary to-slate-900 border-primary",
    front: "TTC",
    back: "The Trade and Technology Council anchors collaboration in AI, semiconductors, and secure supply chains—positioning India as a critical partner in shaping resilient global tech ecosystems"
  },

  {
    id: "FEBI",
    title: "FEBI Leadership",
    category: "Institutions",
    icon: <Building2 className="w-8 h-8" />,
    color: "from-primary to-slate-800 border-secondary",
    front: "FEBI",
    back: "FEBI acts as the definitive apex chamber for the 6,000+ European companies operating in India, bridging the massive EU-India policy gap."
  },

  {
    id: "Defense",
    title: "Security Partnership",
    category: "Defence",
    icon: <Shield className="w-8 h-8" />,
    color: "from-primary to-slate-950 border-secondary",
    front: "ESIWA+",
    back: "A formal Security and Defence Partnership is expanding cooperation in maritime security, cyber threats, and defence industry collaboration reflecting rising geopolitical alignment"
  },

  {
  id: "GI",
  title: "IP & GI Framework",
  category: "Trade",
  icon: <Scale className="w-8 h-8" />,
  color: "from-secondary to-slate-700 border-primary",
  front: "IP & GI", 
  back: "The agreement provides a high level of protection and enforcement of Intellectual Property Rights, and a Geographical Indications deal to protect iconic products"
},

  {
    id: "Women",
    title: "Skills & Mobility",
    category: "Social",
    icon: <Users className="w-8 h-8" />,
    color: "from-primary to-slate-950 border-secondary",
    front: "ICT",
    back: "Over 800,000 Indians live in the EU, with expanding pathways through Erasmus+, research programs, and skilled mobility frameworks—deepening people-to-people ties"
  },

  {
    id: "Green Hydrogen",
    title: "Clean Energy",
    category: "Energy",
    icon: <GraduationCap className="w-8 h-8" />,
    color: "from-primary to-slate-900 border-secondary",
    front: "CBAM",
    back: "EU offering technical support to help Indian industry decarbonize, through a €500 million financial package"
  }
];

  return (
    <section aria-labelledby="trade-facts-title" className="section bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-slate-950 to-slate-950 rounded-[3rem] overflow-hidden py-24 mb-10 relative border border-white/5">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 opacity-60" />
      
      <div className="section-container relative z-10">
        <header className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 text-secondary px-6 py-2 rounded-full font-bold uppercase tracking-widest text-[11px] mb-8 border border-white/10 backdrop-blur-md shadow-2xl">
            <Lightbulb className="w-4 h-4" />
            Did You Know?
          </div>
          <h2 id="trade-facts-title" className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
            Awesome <span className="aura-text">Facts & Stories</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed opacity-80">
            Discover the game-changing components, institutions, and business successes driving the historic EU-India strategic partnership.
          </p>
        </header>

        {/* FACT GRID - CSS 3D FLIP */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {factsData.map((fact) => (
            <article 
              key={fact.id} 
              className="w-full h-80 group [perspective:1000px] cursor-pointer"
            >
              <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-2xl rounded-3xl">
                
                {/* FRONT FACE - Sleek Dark Glass UI */}
                <div className="absolute inset-0 w-full h-full 
                bg-white/5 backdrop-blur-xl border border-white/10 
                rounded-3xl p-8 flex flex-col gap-6 overflow-hidden">

                  {/* Top */}
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-white/10 rounded-2xl text-primary group-hover:scale-110 transition-transform">
                      {fact.icon}
                    </div>
                    <span className="text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-slate-400">
                      {fact.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white leading-none tracking-tight">
                    {fact.front}
                  </h3>

                  {/* Preview */}
                  <p className="text-slate-400 text-sm font-medium leading-relaxed line-clamp-3">
                    <span className="text-secondary font-bold block mb-1">
                      {fact.title}
                    </span>
                    {fact.back}
                  </p>

                </div>                

                {/* BACK FACE - Glowing Gradient Focus */}
                <div 
                  className={`absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br ${fact.color} border-b-4 rounded-3xl p-8 flex flex-col justify-center text-center`}
                >
                  <h4 className="text-2xl font-bold text-white mb-4 tracking-tighter">{fact.title}</h4>
                  <p className="text-white/90 leading-relaxed text-sm font-bold">
                    {fact.back}
                  </p>
                </div>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}