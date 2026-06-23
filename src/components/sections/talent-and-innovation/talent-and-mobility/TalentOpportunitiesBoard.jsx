import React from "react";
import { 
  Award, 
  BookOpen, 
  Briefcase, 
  Globe, 
  ArrowUpRight, 
  CheckCircle2, 
  FileText, 
  Building2, 
  Sparkles,
  Link
} from "lucide-react";

const officialPathways = [
  {
    id: "msca-fellowships",
    title: "MSCA Postdoctoral Fellowships",
    category: "Academic & Research",
    frequency: "Annual Call",
    sponsor: "Horizon Europe / European Commission",
    framework: "Bilateral Science & Tech Roadmap 2025",
    desc: "Fully funded postdoctoral research positions across European universities, offering fast-track scientific visa corridors for Indian researchers and their families.",
    benefit: "100% research funding, living/family allowance, prestige CV credential.",
    basis: "EU-India Science & Technology Cooperation Agreement",
    url: "https://marie-sklodowska-curie-actions.ec.europa.eu/"
  },
  {
    id: "erasmus-masters",
    title: "Erasmus Mundus Joint Master Degrees",
    category: "Academic & Research",
    frequency: "Annual Call",
    sponsor: "European Commission (EACEA)",
    framework: "Erasmus+ Mobility Framework",
    desc: "Integrated international master's programmes allowing students to study at multiple European institutions. High quotas reserved for competitive Indian scholars.",
    benefit: "Full tuition waiver, €1,400 monthly living stipend, Schengen student visa.",
    basis: "EU-India Joint Declaration on Higher Education",
    url: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters"
  },
  {
    id: "young-professionals",
    title: "Young Professionals Scheme (YPS)",
    category: "Bilateral Visa Corridor",
    frequency: "Treaty Mandated (Annual Quotas)",
    sponsor: "EU-India Migration & Mobility Partnership (MMPA)",
    framework: "Common Agenda on Migration & Mobility (CAMM)",
    desc: "Standardized mutual visa framework permitting eligible young graduates (aged 18–35) to reside, work, or train in the partner region for up to 2 years.",
    benefit: "Pre-authorized work rights, streamlined consular tracks.",
    basis: "EU-India Common Agenda on Migration & Mobility (CAMM)",
    url: "https://www.consilium.europa.eu/en/press/press-releases/2021/05/08/eu-india-leaders-meeting-joint-statement/"
  },
  {
    id: "co-funding-mechanism",
    title: "DST/DBT-Horizon Europe Co-Funding",
    category: "Academic & Research",
    frequency: "Annual Call",
    sponsor: "DST / DBT (India) & Horizon Europe (EU)",
    framework: "Trade & Technology Council (TTC) Climate Stream",
    desc: "Co-funded collaborative research grants where Indian and European academic consortia build joint solutions in clean energy, biotech, and cybersecurity.",
    benefit: "Direct state-backed capital, institutional research partnerships.",
    basis: "EU-India Trade & Technology Council (TTC)",
    url: "https://dst.gov.in/call-for-proposals"
  },
  {
    id: "ict-corporate-fasttrack",
    category: "Corporate Placement",
    title: "Intra-Company Transfer (ICT) Corridor",
    frequency: "Permanent Pathway",
    sponsor: "Mode 4 Services Trade Protocol",
    framework: "FTA Services Chapter (Under Negotiation)",
    desc: "Standardized fast-track transfer guidelines for engineering managers, IT specialists, and senior advisors shifting between Indian hubs and European corporate HQs.",
    benefit: "Exemption from labor market tests, accelerated family unification visas.",
    basis: "EU-India Comprehensive Economic Cooperation Agreement (Mode 4)",
    url: "https://europa.eu/eures/portal/jv-se/home"
  },
  {
    id: "jean-monnet-grants",
    title: "Jean Monnet Excellence Initiatives",
    category: "Corporate Placement",
    frequency: "Annual Call",
    sponsor: "Erasmus+ Program",
    framework: "Bilateral Policy Integration Track",
    desc: "Grants for Indian universities to create dedicated European studies programs, promoting academic research, policy roundtables, and mutual strategic dialogue.",
    benefit: "Institutional funding, direct integration with EU academic networks.",
    basis: "Erasmus+ Bilateral Integration Strategy",
    url: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-organisations/jean-monnet-actions"
  }
];

export default function TalentOpportunitiesBoard() {
  const getIcon = (category) => {
    switch (category) {
      case "Academic & Research":
        return <BookOpen className="w-5 h-5 text-blue-400" />;
      case "Bilateral Visa Corridor":
        return <Globe className="w-5 h-5 text-orange-400" />;
      default:
        return <Briefcase className="w-5 h-5 text-emerald-400" />;
    }
  };

  const getBadgeColor = (category) => {
    switch (category) {
      case "Academic & Research":
        return "bg-blue-500/10 border-blue-500/20 text-blue-400";
      case "Bilateral Visa Corridor":
        return "bg-orange-500/10 border-orange-500/20 text-orange-400";
      default:
        return "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";
    }
  };

  return (
    <section className="relative py-24 bg-slate-950 border-b border-slate-900">
      {/* Background glow effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-mono text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Bilateral Opportunity Portal
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-5 tracking-tight">
            Institutional Mobility Pathways
          </h2>
          <p className="text-sm md:text-base text-slate-400 font-semibold leading-relaxed">
            Explore active career pathways, joint academic programs, and elite fellowships designed to bridge talent between Europe and India. These permanent and annual programs are secured under bilateral treaties and trade framework mandates.
          </p>
        </div>

        {/* Pathways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {officialPathways.map((item) => (
            <div 
              key={item.id}
              className="group relative bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] flex flex-col justify-between hover:border-slate-700 hover:bg-slate-900/60 hover:shadow-2xl transition-all duration-350 overflow-hidden"
            >
              {/* Subtle hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div>
                {/* Header Tags & Category Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-black uppercase tracking-wider border ${getBadgeColor(item.category)}`}>
                    {item.category}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center justify-center">
                    {getIcon(item.category)}
                  </div>
                </div>

                {/* Pathway Info */}
                <div className="mb-4">
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wide block">
                    {item.frequency}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-white mt-1 group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-400 mt-1 leading-normal">
                    {item.sponsor}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 font-semibold leading-relaxed mb-6">
                  {item.desc}
                </p>

                {/* Benefits Block */}
                <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-800/60 mb-6">
                  <span className="text-[9px] font-mono font-black uppercase text-orange-500 tracking-wider mb-1.5 block">
                    Primary Benefit
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                    {item.benefit}
                  </p>
                </div>
              </div>

              {/* Treaty & Action Footer */}
              <div className="pt-5 border-t border-slate-800/60 mt-auto flex flex-col gap-4">
                <div className="flex items-start gap-2">
                  <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[9px] font-mono font-extrabold uppercase text-slate-500 block">Treaty Foundation</span>
                    <span className="text-[10px] font-bold text-slate-400 leading-tight block text-slate-400">{item.basis}</span>
                  </div>
                </div>

                <a 
                  href={item.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-600 hover:border-transparent hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-200"
                >
                  <span>Official Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-orange-500" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
