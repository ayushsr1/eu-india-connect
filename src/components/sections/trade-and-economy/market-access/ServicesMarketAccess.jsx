import { Laptop, BriefcaseBusiness, Activity, BookOpen } from "lucide-react";

export default function ServicesMarketAccess({ isEmbedded = false }) {
  const services = [
    {
      title: "IT & ITeS",
      stats: "144 EU Subsectors unlocked",
      desc: "Massive liberalization in digital services. India gains access to 144 EU subsectors, while opening 102 domestic subsectors to European tech firms, driving a bilateral digital boom.",
      icon: Laptop
    },
    {
      title: "Professional Services",
      stats: "37 Business / 17 Independent",
      desc: "Streamlined mutual recognition for accountants, architects, and legal consultants. 37 subsectors opened for corporate entities and 17 for independent professionals (Mode 4).",
      icon: BriefcaseBusiness
    },
    {
      title: "Traditional Medicine",
      stats: "Home Title Recognition",
      desc: "A landmark achievement allowing Indian Ayurveda and traditional medicine practitioners to operate in the EU under their home-country titles and certifications.",
      icon: Activity
    },
    {
      title: "Education Services",
      stats: "Cross-Border Knowledge",
      desc: "Deepened access for European universities to establish campuses in India, alongside reciprocal recognition of degrees to foster academic mobility.",
      icon: BookOpen
    }
  ];

  const content = (
    <div className="grid md:grid-cols-2 gap-6">
      {services.map((service, idx) => {
        const Icon = service.icon;
        return (
          <div 
            key={idx} 
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 hover:bg-slate-50 dark:hover:bg-slate-900/80 hover:border-orange-300 dark:hover:border-orange-500/20 transition-all duration-300 group shadow-md hover:shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{service.title}</h3>
                  <div className="text-sm font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider mt-0.5">{service.stats}</div>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {service.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );

  if (isEmbedded) {
    return <div className="w-full">{content}</div>;
  }

  return (
    <section id="services" className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-aura-gradient opacity-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Services & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Digital Trade</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            India's powerhouse service sector secures unprecedented access to the European market, heavily focused on Mode 4 mobility and digital integration.
          </p>
        </div>

        {content}
      </div>
    </section>
  );
}
