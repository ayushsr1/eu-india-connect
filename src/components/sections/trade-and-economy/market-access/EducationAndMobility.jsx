import { GraduationCap, Plane, Award, Building2 } from "lucide-react";

export default function EducationAndMobility() {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-aura-gradient opacity-5" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-orange-500 mb-4 block">
            Human Capital
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Mobility</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto">
            Securing the future workforce through massive investments in vocational excellence and streamlined cross-border talent movement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4 items-start">
              <Award className="w-8 h-8 text-blue-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Erasmus+ Centres of Excellence</h4>
                <p className="text-slate-300 text-sm leading-relaxed">Jointly funded vocational training hubs in India built to European standards, ensuring a steady pipeline of highly skilled technicians for joint ventures.</p>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4 items-start">
              <GraduationCap className="w-8 h-8 text-blue-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Massive Scholarship Expansion</h4>
                <p className="text-slate-300 text-sm leading-relaxed">Scaling up the Erasmus Mundus Joint Masters scholarships for Indian students, explicitly targeting STEM and green-energy fields.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4 items-start">
              <Plane className="w-8 h-8 text-orange-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Post-Study Work Visas</h4>
                <p className="text-slate-300 text-sm leading-relaxed">Standardized extensions allowing Indian graduates from European universities to remain and work for up to two years, integrating into the local economy.</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4 items-start">
              <Building2 className="w-8 h-8 text-orange-400 shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Social Security Agreements</h4>
                <p className="text-slate-300 text-sm leading-relaxed">Critical bilateral agreements ensuring Indian professionals working in the EU do not lose their social security contributions upon returning home.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
