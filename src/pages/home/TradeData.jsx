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
      front: "European Investment Bank (EIB)",
      back: "The EIB has committed nearly €5 Billion to India's infrastructure, financing massive green energy and urban transit projects like the Pune and Bangalore Metros."
    },
    {
      id: "EFTA",
      title: "EFTA $100B Deal",
      category: "Agreements",
      icon: <Globe2 className="w-8 h-8" />,
      color: "from-orange-500 to-orange-800 border-blue-400",
      front: "EFTA's Historic Milestone",
      back: "In 2024, India signed a landmark Trade and Economic Partnership Agreement (TEPA) with EFTA countries, bringing $100 Billion in guaranteed FDI and 1 million jobs over 15 years."
    },
    {
      id: "IMEC",
      title: "IMEC Corridor",
      category: "Connectivity",
      icon: <Anchor className="w-8 h-8" />,
      color: "from-blue-700 to-blue-950 border-orange-400",
      front: "India-Middle East-Europe",
      back: "IMEC is a monumental geo-economic corridor that aims to reduce transit time between India and Europe by 40%, fundamentally reshaping global trade routes."
    },
    {
      id: "TTC",
      title: "TTC Hub",
      category: "Technology",
      icon: <Rocket className="w-8 h-8" />,
      color: "from-orange-600 to-orange-900 border-blue-500",
      front: "Trade & Tech Council",
      back: "The EU-India TTC is only the second such council created by the EU (the first being with the US), making India a singular strategic partner in AI and quantum computing."
    },
    {
      id: "FEBI",
      title: "FEBI Leadership",
      category: "Institutions",
      icon: <Building2 className="w-8 h-8" />,
      color: "from-blue-500 to-blue-800 border-orange-400",
      front: "Federation of EU Businesses",
      back: "FEBI acts as the definitive apex chamber for the 6,000+ European companies operating in India, bridging the massive EU-India policy gap."
    },
    {
      id: "Alstom",
      title: "Alstom Make In India",
      category: "Success Story",
      icon: <Factory className="w-8 h-8" />,
      color: "from-orange-500 to-orange-800 border-blue-500",
      front: "Alstom India",
      back: "The French giant has 6 global engineering centers in India and localized almost 90% of its supply chain, powering India's vast metro networks and high-speed rail."
    },
    {
      id: "Defense",
      title: "Defense Deals",
      category: "Security",
      icon: <Shield className="w-8 h-8" />,
      color: "from-blue-800 to-[rgba(10,25,47,1)] border-orange-500",
      front: "Aerospace & Submarines",
      back: "From French Rafale jets and Scorpene submarines to Airbus transport planes, EU-India defense trade heavily centers around vital capability and tech transfers."
    },
    {
      id: "GI",
      title: "Geographical Indications",
      category: "Trade",
      icon: <Scale className="w-8 h-8" />,
      color: "from-orange-400 to-orange-700 border-blue-600",
      front: "GI Protection",
      back: "As part of ongoing negotiations, both blocks are establishing a robust list of 100+ iconic protected products, from Darjeeling Tea to Champagne."
    },
    {
      id: "VanOord",
      title: "Van Oord Maritime",
      category: "Success Story",
      icon: <Anchor className="w-8 h-8" />,
      color: "from-blue-600 to-blue-900 border-orange-400",
      front: "Van Oord",
      back: "This Dutch marine contractor has been quietly operating in India for 25+ years, executing major dredging and wind energy coastal projects that build India's ports."
    },
    {
      id: "MSME",
      title: "MSME Integration",
      category: "Economy",
      icon: <Briefcase className="w-8 h-8" />,
      color: "from-orange-500 to-orange-800 border-blue-500",
      front: "Empowering SMEs",
      back: "Over 60% of job creation from the FTA is expected to be absorbed by MSMEs, connecting local Indian hubs directly to European supply chains."
    },
    {
      id: "Women",
      title: "Women in Trade",
      category: "Social",
      icon: <Users className="w-8 h-8" />,
      color: "from-blue-700 to-blue-950 border-orange-400",
      front: "Women Entrepreneurship",
      back: "EU-India economic programs actively ringfence funds explicitly for women-led startups, ensuring sustainable and inclusive economic development."
    },
    {
      id: "FDI",
      title: "FDI Surge",
      category: "Finance",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "from-orange-600 to-orange-900 border-blue-400",
      front: "Foreign Direct Investment",
      back: "The EU is India's 3rd largest source of FDI, crossing €140B. The ongoing Investment Protection Agreement (IPA) aims to turbocharge this further."
    },
    {
      id: "EBTC",
      title: "Innovation Centric",
      category: "Institutions",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "from-blue-600 to-blue-900 border-orange-500",
      front: "EBTC",
      back: "The European Business and Technology Centre operates at the forefront of the green transition, localizing European clean-tech solutions in India."
    },
    {
      id: "Fluitecnik",
      title: "Fluitecnik Wind",
      category: "Success Story",
      icon: <Leaf className="w-8 h-8" />,
      color: "from-orange-500 to-orange-800 border-blue-600",
      front: "Fluitecnik",
      back: "The Spanish renewable energy parts manufacturer perfectly demonstrates the 'Make in India for the World' strategy, exporting wind turbine systems globally from Pune."
    },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-6 lg:px-12">
          {factsData.map((fact) => (
            <div 
              key={fact.id} 
              className="w-full h-80 group [perspective:1000px] cursor-pointer"
            >
              <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-2xl rounded-3xl">
                
                {/* FRONT FACE - Sleek Dark Glass UI */}
                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 flex flex-col justify-between overflow-hidden">
                   {/* Abstract background gradient accent to match theme */}
                   <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 blur-2xl rounded-full" />
                   
                   <div className="flex justify-between items-start z-10">
                     <div className="p-3 bg-white/10 rounded-2xl text-blue-400">
                       {fact.icon}
                     </div>
                     <span className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400">
                        {fact.category}
                     </span>
                   </div>
                   <div className="z-10">
                     <h3 className="text-3xl font-bold text-white mb-2 leading-tight">
                       {fact.front}
                     </h3>
                     <p className="text-orange-400 font-semibold text-sm flex items-center gap-2 mt-4">
                        Hover to reveal <TrendingUp className="w-4 h-4" />
                     </p>
                   </div>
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