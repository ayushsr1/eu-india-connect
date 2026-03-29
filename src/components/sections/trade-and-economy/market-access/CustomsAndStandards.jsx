"use client";
import { customsData } from "../../../../content/trade-and-economy/market-access/customsAndStandards";
import { CheckCircle2, ArrowUpRight, MapPin, Package } from "lucide-react";

export default function CustomsAndStandards() {
  const { headline, gi, total, benefits } = customsData;

  return (
    <section className="max-w-6xl mx-auto px-4 py-20 bg-white">
      
      {/* Header with Orange Accent */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
          Customs & Standards
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
          {headline.title}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          {headline.subtitle}
        </p>
      </div>

      {/* GI Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* EU Products */}
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-2xl">🇪🇺</span>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              EU Products Protected
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {gi.eu.map((item, i) => (
              <div key={i} className="bg-white rounded-lg p-3 border border-gray-100 hover:border-orange-200 hover:shadow-sm transition-all group">
                <div className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                  {item.name}
                </div>
                <div className="text-[10px] font-mono text-gray-400 mt-0.5">
                  {item.type}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* India Products */}
        <div className="bg-gray-50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="text-2xl">🇮🇳</span>
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Indian Products Protected
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {gi.india.map((item, i) => (
              <div key={i} className="bg-white rounded-lg p-3 border border-gray-100 hover:border-orange-200 hover:shadow-sm transition-all group">
                <div className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                  {item.name}
                </div>
                <div className="text-[10px] font-mono text-gray-400 mt-0.5">
                  {item.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Total & Benefits */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Total GI Card */}
        <div className="md:w-1/3 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 border border-orange-100 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4">
            <Package className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">
            {total}
          </div>
          <div className="text-sm text-gray-600">
            Geographical Indications Protected
          </div>
          <div className="text-xs text-gray-400 mt-2">
            Under EU-India GI Agreement
          </div>
        </div>

        {/* Benefits List */}
        <div className="md:w-2/3 bg-gray-50 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-orange-500" />
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Key Benefits
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-600 group">
                <CheckCircle2 className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform flex-shrink-0" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Customs Info */}
      <div className="mt-8 p-5 bg-gray-50 rounded-xl">
        <div className="flex items-start gap-3">
          <div className="bg-orange-100 rounded-full p-1.5">
            <MapPin className="w-4 h-4 text-orange-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-1">Simplified Customs Procedures</h4>
            <p className="text-xs text-gray-500">
              Self-certification of origin, streamlined documentation, and mutual recognition of authorized economic operators (AEO) to reduce clearance times.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
        <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
          Source: EU-India FTA · GI Agreement
        </span>
        <a href="#" className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
          View Full GI Registry
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

    </section>
  );
}