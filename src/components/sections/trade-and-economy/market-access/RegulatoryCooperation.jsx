"use client";
import { regulatoryData } from "../../../../content/trade-and-economy/market-access/regulatoryCooperation";
import { Shield, Scale, Gavel, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function RegulatoryCooperation() {
  const { headline, pillars, ip } = regulatoryData;

  const pillarIcons = [Shield, Scale, Gavel];

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      
      {/* Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Regulatory Cooperation
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {headline.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {headline.subtitle}
        </p>
      </div>

      {/* Three Pillars */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {pillars.map((p, i) => {
          const Icon = pillarIcons[i];
          return (
            <div key={i} className="group">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  {Icon && <Icon className="w-5 h-5 text-orange-500" />}
                  <span className="font-mono text-[11px] text-orange-400">
                    {p.num}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-orange-600 transition-colors">
                  {p.title}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{p.focus}</p>
                <ul className="space-y-2">
                  {p.items.map((item, idx) => (
                    <li key={idx} className="text-[13px] text-gray-600 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* IP Standard - Orange Theme */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-100">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 rounded-full p-2">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-orange-500 mb-1">
                Intellectual Property Protection
              </div>
              <div className="text-sm text-gray-600">
                {ip.coverage}
              </div>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <div className="text-3xl font-bold text-orange-600">
              {ip.standard}
            </div>
            <div className="text-[10px] font-mono uppercase text-gray-400">
              TRIPS+ Standard
            </div>
          </div>
        </div>

        {/* Additional IP details */}
        <div className="mt-4 pt-4 border-t border-orange-100">
          <div className="flex flex-wrap gap-3">
            <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600">
              📚 Traditional Knowledge Digital Library (TKDL) recognized
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600">
              ⚖️ Doha Declaration affirmed
            </span>
            <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600">
              🔒 Trade secrets protection
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
        <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
          Source: EU-India FTA · IPR Chapter
        </span>
        <a href="#" className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
          Read Full Regulatory Framework
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

    </section>
  );
}