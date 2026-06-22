import React from 'react';
import { Scale, Sun, ArrowUpRight } from 'lucide-react';

export default function FocusAreas() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Equal Opportunity Box */}
          <div className="group relative bg-slate-50 border border-slate-200/60 rounded-[2rem] p-8 md:p-10 shadow-lg hover:shadow-xl hover:border-blue-200 transition-all duration-350 overflow-hidden">
            {/* Corner soft accent gradient */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors pointer-events-none" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center border border-blue-100/50">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Equal Opportunity</h3>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-350 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-650 font-semibold text-sm leading-relaxed text-slate-600">
                <span className="text-blue-500 font-bold">•</span>
                Promote equal opportunities for women and men across all mobility pillars, ensuring fair recruitment pathways.
              </li>
              <li className="flex gap-3 text-slate-650 font-semibold text-sm leading-relaxed text-slate-600">
                <span className="text-blue-500 font-bold">•</span>
                Ensure women have equal access to research, innovation, technology pathways, and higher education skills programmes.
              </li>
            </ul>
          </div>

          {/* Sustainable Tourism Box */}
          <div className="group relative bg-slate-50 border border-slate-200/60 rounded-[2rem] p-8 md:p-10 shadow-lg hover:shadow-xl hover:border-orange-200 transition-all duration-350 overflow-hidden">
            {/* Corner soft accent gradient */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors pointer-events-none" />
            
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100/50">
                  <Sun className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Sustainable Tourism</h3>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-350 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 text-slate-650 font-semibold text-sm leading-relaxed text-slate-600">
                <span className="text-orange-500 font-bold">•</span>
                Strengthen two-way sustainable tourism cooperation to promote mutual understanding and economic links.
              </li>
              <li className="flex gap-3 text-slate-650 font-semibold text-sm leading-relaxed text-slate-600">
                <span className="text-orange-500 font-bold">•</span>
                Share best practices in tourism management, community-based lodging, and environmental protection.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
