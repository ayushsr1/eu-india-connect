import { Shield, Globe } from "lucide-react";

export default function SecurityAndConnectivity() {
  return (
    <section className="py-20 bg-white relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Security & Defence */}
          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-200">
            <span className="text-sm font-bold tracking-widest uppercase text-blue-600 mb-4 block">
              Pillar 03
            </span>
            <div className="flex items-center gap-4 mb-6">
              <Shield className="w-10 h-10 text-slate-900" />
              <h2 className="text-3xl font-extrabold text-slate-900">Security & Defence</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-8">
              Focusing on new operational agreements, ensuring regional security in the Indo-Pacific, and countering both traditional military and modern hybrid threats.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> New Defence Agreements
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> Regional Security Alignment
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> Countering Hybrid Threats
              </li>
            </ul>
          </div>

          {/* Connectivity & Global Issues */}
          <div className="bg-slate-50 rounded-3xl p-10 border border-slate-200">
            <span className="text-sm font-bold tracking-widest uppercase text-orange-600 mb-4 block">
              Pillar 04
            </span>
            <div className="flex items-center gap-4 mb-6">
              <Globe className="w-10 h-10 text-slate-900" />
              <h2 className="text-3xl font-extrabold text-slate-900">Connectivity</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-8">
              Addressing global challenges through high-quality infrastructure investments, cooperation in third countries, and shaping global governance.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Third-Country Cooperation
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Global Governance Reform
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Sustainable Infrastructure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
