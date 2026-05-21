import React from 'react';
import { Helmet } from 'react-helmet-async';
import { 
  Users, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  Scale,
  Sun,
  MapPin,
  CheckCircle2,
  Plane,
  Globe
} from 'lucide-react';

const stats = [
  {
    value: "825,000+",
    label: "Indian Citizens in EU",
    sub: "Largest group receiving EU Blue Cards & ICT permits (2023)",
  },
  {
    value: "~1 Million",
    label: "Schengen Visas",
    sub: "Issued in India in 2024, facilitating short-stay mobility",
  },
  {
    value: "Top Tier",
    label: "Global Talent",
    sub: "Largest groups of students, researchers & Erasmus scholars",
  }
];

const frameworkSections = [
  {
    title: "Gateway & Access",
    icon: <Globe className="w-8 h-8 text-blue-500" />,
    color: "blue",
    points: [
      "Launch the first pilot European Legal Gateway Office in India — a one-stop hub for workers moving to the EU, starting with the ICT sector, with potential expansion to AI, data, quantum, and supercomputing",
      "Modernise and simplify Schengen visa procedures through upcoming digitalisation while jointly addressing visa fraud and document verification",
      "EU's upcoming visa strategy will present actions to facilitate mobility of top students, researchers, and skilled workers",
      "Organise Study in Europe fairs in India to make European education more attractive to top Indian students"
    ]
  },
  {
    title: "Skills & Talent Mobility",
    icon: <Briefcase className="w-8 h-8 text-orange-500" />,
    color: "orange",
    points: [
      "Develop a comprehensive EU-India Framework of Cooperation on Mobility — streamlining legal migration, supporting skills development, comparing qualification frameworks, and easing movement of skilled workers, young professionals, and seasonal workers in shortage sectors",
      "Use the EU Talent Pool IT platform to facilitate recruitment in shortage occupations",
      "Support skills development and technical qualifications in critical tech areas with mobility schemes under Horizon Europe and Indian fellowship programmes",
      "New 'Choose Europe for Science' pilot and co-funding with India's Council for Scientific and Industrial Research (CSIR)"
    ]
  },
  {
    title: "Education Mobility",
    icon: <GraduationCap className="w-8 h-8 text-blue-500" />,
    color: "blue",
    points: [
      "Strengthen mobility of students, academics, and researchers through Erasmus+, Erasmus Mundus Joint Master Programmes, Marie Skłodowska-Curie Actions (MSCA), and India's SPARC programme",
      "Facilitate recognition of qualifications and learning periods abroad — enabling joint programmes, satellite campuses, and language training in India",
      "Facilitate Indian institutions joining Erasmus+ Centres of Vocational Excellence as associated partners",
      "Share EU experience with the European Alliance for Apprenticeships to promote high-quality apprenticeship standards in India",
      "Launch high-level Education and Skills Dialogue bringing together policymakers, quality assurance authorities, education institutions, and training providers",
      "Explore common EU legislation for recognition of third-country qualifications and skills"
    ]
  },
  {
    title: "Migration Management",
    icon: <ShieldCheck className="w-8 h-8 text-orange-500" />,
    color: "orange",
    points: [
      "Manage migration sensibly — tackling irregular flows while supporting balanced talent mobility that serves India's development priorities and EU economic needs",
      "Better data, information sharing, skills matching, and newcomer support to build a durable talent network",
      "Cooperate on effective return and readmission of irregular migrants under CAMM",
      "Counter migrant smuggling and trafficking in human beings"
    ]
  }
];

export default function GlobalMobility() {
  return (
    <>
      <Helmet>
        <title>Global Mobility & Talent | EU-India Connect</title>
        <meta
          name="description"
          content="Explore the EU-India Global Mobility framework, encompassing talent corridors, education, visa access, and skills mobility."
        />
      </Helmet>

      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-24 bg-slate-950 overflow-hidden">
        {/* Dynamic Backgrounds */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-orange-900/20" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <Plane className="w-4 h-4" />
            Talent Corridors
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Mobility</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 font-medium leading-relaxed mb-12">
            Building the most consequential people-to-people infrastructure in the world. Empowering students, researchers, and professionals to cross borders, share knowledge, and drive joint prosperity.
          </p>

          {/* Hero Stats Block */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-slate-800 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300"
              >
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white uppercase tracking-wider mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-400 font-medium leading-relaxed">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="space-y-12">
            {frameworkSections.map((section, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-[2rem] p-8 md:p-12 border border-slate-200 shadow-xl hover:shadow-2xl transition-shadow duration-500"
              >
                <div className="flex items-center gap-6 mb-8 border-b border-slate-100 pb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 bg-${section.color}-50 border border-${section.color}-100`}>
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                      {section.title}
                    </h2>
                  </div>
                </div>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {section.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex gap-4 group">
                      <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center group-hover:border-orange-400 group-hover:bg-orange-50 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-slate-400 group-hover:text-orange-500" />
                      </div>
                      <p className="text-slate-600 font-medium leading-relaxed">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Additional Focus Areas - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-lg hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                    <Scale className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Equal Opportunity</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-blue-500 font-bold">•</span>
                    Promote equal opportunities for women and men across all mobility pillars
                  </li>
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-blue-500 font-bold">•</span>
                    Ensure women have equal access to research, innovation, and skills programmes
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-lg hover:border-orange-200 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                    <Sun className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Sustainable Tourism</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-orange-500 font-bold">•</span>
                    Strengthen two-way sustainable tourism cooperation
                  </li>
                  <li className="flex gap-3 text-slate-600 font-medium">
                    <span className="text-orange-500 font-bold">•</span>
                    Share best practices in tourism management and sustainability
                  </li>
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}