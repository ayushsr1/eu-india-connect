import React from 'react';
import { Lightbulb, Euro, Globe2, TrendingUp, Shield, Rocket, Building2, Factory, Leaf, Anchor, Scale, Zap, Briefcase, GraduationCap, Users } from 'lucide-react';

export default function TradeDataInsights() {

const factsData = [
  {
    id: "EIB",
    title: "EIB Investment",
    category: "Finance",
    icon: <Euro className="w-8 h-8" />,
    color: "from-blue-600 to-blue-900 border-orange-500",
    front: "EIB",
    back: "The European Investment Bank, under the EU’s Global Gateway strategy, is scaling multi-billion euro investments across renewable energy, urban transport, and digital infrastructure—driving India's green and digital transformation"
  },

  {
    id: "EFTA",
    title: "EFTA $100B Deal",
    category: "Agreements",
    icon: <Globe2 className="w-8 h-8" />,
    color: "from-orange-500 to-orange-800 border-blue-400",
    front: "TEPA & CETA",
    back: "In 2024, India signed a landmark Trade and Economic Partnership Agreement (TEPA) with EFTA countries, bringing $100 Billion in guaranteed FDI and 1 million jobs over 15 years."
  },

  {
    id: "TTC",
    title: "Trade & Tech Council",
    category: "Technology",
    icon: <Rocket className="w-8 h-8" />,
    color: "from-orange-600 to-orange-900 border-blue-500",
    front: "TTC",
    back: "The Trade and Technology Council anchors collaboration in AI, semiconductors, and secure supply chains—positioning India as a critical partner in shaping resilient global tech ecosystems"
  },

  {
    id: "FEBI",
    title: "FEBI Leadership",
    category: "Institutions",
    icon: <Building2 className="w-8 h-8" />,
    color: "from-blue-500 to-blue-800 border-orange-400",
    front: "FEBI",
    back: "FEBI acts as the definitive apex chamber for the 6,000+ European companies operating in India, bridging the massive EU-India policy gap."
  },

  {
    id: "Defense",
    title: "Security Partnership",
    category: "Defence",
    icon: <Shield className="w-8 h-8" />,
    color: "from-blue-800 to-[rgba(10,25,47,1)] border-orange-500",
    front: "ESIWA+",
    back: "A formal Security and Defence Partnership is expanding cooperation in maritime security, cyber threats, and defence industry collaboration—reflecting rising geopolitical alignment"
  },

  {
  id: "GI",
  title: "IP & GI Framework",
  category: "Trade",
  icon: <Scale className="w-8 h-8" />,
  color: "from-orange-400 to-orange-700 border-blue-600",
  front: "IP & GI",
  back: "EU–India negotiations aim to establish a high-standard IP regime covering trademarks, designs, copyrights, trade secrets, and geographical indications. The framework also strengthens enforcement through robust legal procedures, ensuring protection of iconic products and innovation-driven industries."
},

  {
    id: "Women",
    title: "Skills & Mobility",
    category: "Social",
    icon: <Users className="w-8 h-8" />,
    color: "from-blue-700 to-blue-950 border-orange-400",
    front: "ICT",
    back: "Over 800,000 Indians live in the EU, with expanding pathways through Erasmus+, research programs, and skilled mobility frameworks—deepening people-to-people ties"
  },

  {
    id: "Green Hydrogen",
    title: "Clean Energy",
    category: "Energy",
    icon: <GraduationCap className="w-8 h-8" />,
    color: "from-blue-600 to-blue-900 border-orange-500",
    front: "CBAM",
    back: "The EU–India Green Hydrogen Task Force is accelerating collaboration in clean fuel technologies to decarbonise heavy industries and lead the global energy transition"
  }
];

  return (
    <div className="section section-container bg-gradient-to-br from-gray-900 to-[#111827] rounded-[3rem] overflow-hidden py-24 mb-10 relative">
      {/* Abstract Background Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 opacity-60" />
      
      <div className="relative z-10">
        <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-2 bg-white/10 text-orange-400 px-4 py-2 rounded-full font-bold uppercase tracking-widest text-xs mb-6 border border-white/5 backdrop-blur-md">
            <Lightbulb className="w-4 h-4" />
            Did You Know?
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-6 drop-shadow-sm">
            Awesome Facts & Stories
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium">
            Discover the game-changing components, institutions, and business successes driving the historic EU-India strategic partnership.
          </p>
        </div>

        {/* FACT GRID - CSS 3D FLIP */}
        {/* Switched to a rigid grid to permanently eliminate layout flickering */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 lg:px-12">
          {factsData.map((fact) => (
            <div 
              key={fact.id} 
              className="w-full h-80 group [perspective:1000px] cursor-pointer"
            >
              <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-2xl rounded-3xl">
                
                {/* FRONT FACE - Sleek Dark Glass UI */}
                <div className="absolute inset-0 w-full h-full 
                bg-white/5 backdrop-blur-xl border border-white/10 
                rounded-3xl p-6 flex flex-col gap-4 overflow-hidden">

                {/* Top */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-white/10 rounded-2xl text-blue-400">
                    {fact.icon}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400">
                    {fact.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {fact.front}
                </h3>

                {/* Preview */}
                <p className="text-gray-400 text-sm line-clamp-3">
                  <span className="text-orange-400 font-semibold">
                    {fact.title}:
                  </span>{" "}
                  {fact.back}
                </p>

              </div>                

                {/* BACK FACE - Glowing Gradient Focus */}
                <div 
                  className={`absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-br ${fact.color} border-b-4 rounded-3xl p-8 flex flex-col justify-center text-center`}
                >
                  <h4 className="text-2xl font-bold text-white mb-4 drop-shadow-md">{fact.title}</h4>
                  <p className="text-white/90 leading-relaxed text-sm drop-shadow-sm font-medium">
                    {fact.back}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}