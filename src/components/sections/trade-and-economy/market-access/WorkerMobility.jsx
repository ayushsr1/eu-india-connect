import { Users, Globe2, Briefcase, GraduationCap, Building2 } from "lucide-react";

export default function WorkerMobility() {
  const mobilityHighlights = [
    {
      title: "IT & Services Professionals",
      desc: "Streamlined visa processes for Indian IT professionals servicing EU clients on-site.",
      icon: Briefcase,
      color: "blue"
    },
    {
      title: "Intra-Corporate Transfers",
      desc: "Easier movement of managers and specialists within multinational corporations (Mode 4).",
      icon: Building2,
      color: "orange"
    },
    {
      title: "Students & Researchers",
      desc: "Enhanced post-study work rights and mutual recognition of academic qualifications.",
      icon: GraduationCap,
      color: "green"
    },
    {
      title: "Independent Professionals",
      desc: "Access for independent consultants and freelancers to provide services in the EU market.",
      icon: Users,
      color: "purple"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column: Narrative */}
          <div className="lg:w-1/2">
            <span className="text-sm font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-4 block">
              Cross-Border Talent
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Worker Movement & <span className="aura-text">Mobility</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Market access extends beyond goods; the flow of talent is the lifeblood of the modern services economy. The EU-India negotiations prioritize resolving mobility bottlenecks, particularly for India's robust IT services sector.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              By facilitating the movement of professionals (Mode 4), mutual recognition of professional qualifications, and streamlined intra-corporate transfers, businesses can seamlessly deploy talent across borders to service European clients.
            </p>
            
            <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-2xl">
              <div className="flex items-start gap-4">
                <Globe2 className="w-6 h-6 text-primary shrink-0 mt-1" />
                <p className="text-sm text-slate-700 italic">
                  "For Indian IT companies, securing long-term business in the EU requires the agility to send domain experts on-site. Worker mobility provisions in the FTA are designed to eliminate arbitrary visa quotas and delays."
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Areas */}
          <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
            {mobilityHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="aura-card p-6 bg-white flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 shrink-0 ${
                    item.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    item.color === 'orange' ? 'bg-orange-100 text-orange-600' :
                    item.color === 'green' ? 'bg-green-100 text-green-600' :
                    'bg-purple-100 text-purple-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
