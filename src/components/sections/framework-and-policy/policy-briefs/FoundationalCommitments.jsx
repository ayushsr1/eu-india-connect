import { foundationalCommitments } from "../../../../content/framework-and-policy/policy-briefs/commitments";
import { 
  BriefcaseBusiness, 
  Leaf, 
  Network, 
  Cpu, 
  Shield, 
  Globe, 
  Users, 
  Landmark,
  CheckCircle2 
} from "lucide-react";

const iconMap = {
  BriefcaseBusiness,
  Leaf,
  Network,
  Cpu,
  Shield,
  Globe,
  Users,
  Landmark
};

export default function FoundationalCommitments() {
  return (
    <>
      {/* Premium Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-950 to-orange-900/20" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            Roadmap 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Foundational <br className="md:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Commitments</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-medium">
            The comprehensive framework defining the action items and strategic commitments driving EU-India geopolitical and economic cooperation.
          </p>
        </div>
      </section>

      {/* Spacious 2-Column Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {foundationalCommitments.map((commitment, idx) => {
              const Icon = iconMap[commitment.icon] || Globe;
              // Alternate styling for premium feel: every 2nd and 3rd card in a block of 4 can be dark.
              // Pattern: Light, Dark, Dark, Light
              const isDark = idx % 4 === 1 || idx % 4 === 2;

              return (
                <div 
                  key={idx} 
                  className={`rounded-[2rem] p-8 md:p-12 transition-all duration-500 group flex flex-col hover:-translate-y-2 relative overflow-hidden shadow-xl ${
                    isDark 
                      ? 'bg-slate-900 text-white border border-slate-800 hover:shadow-blue-900/20' 
                      : 'bg-white text-slate-900 border border-slate-200 hover:shadow-orange-900/10 hover:border-primary/30'
                  }`}
                >
                  {/* Top Right Watermark */}
                  <div className={`absolute -top-10 -right-10 opacity-[0.03] pointer-events-none transform rotate-12 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110 ${
                    isDark ? 'text-white' : 'text-primary'
                  }`}>
                    <Icon size={200} strokeWidth={1} />
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center gap-6 mb-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm ${
                        isDark 
                          ? 'bg-slate-800 text-blue-400 group-hover:bg-blue-500 group-hover:text-white border border-slate-700' 
                          : 'bg-slate-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white border border-slate-100'
                      }`}>
                        <Icon size={32} />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                        {commitment.title}
                      </h3>
                    </div>

                    <ul className="space-y-5 mt-auto flex-grow">
                      {commitment.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-4">
                          <CheckCircle2 className={`w-6 h-6 shrink-0 mt-0.5 transition-colors ${
                            isDark ? 'text-blue-400 group-hover:text-blue-300' : 'text-orange-500 group-hover:text-orange-400'
                          }`} />
                          <span className={`text-base md:text-lg font-medium leading-relaxed ${
                            isDark ? 'text-slate-300' : 'text-slate-600'
                          }`}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
