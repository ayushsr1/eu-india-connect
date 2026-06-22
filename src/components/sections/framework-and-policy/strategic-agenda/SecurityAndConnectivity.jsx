import { Shield, Globe } from "lucide-react";

export default function SecurityAndConnectivity() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Security & Defence */}
          <div className="bg-white dark:bg-slate-950 rounded-3xl p-10 border border-slate-200 dark:border-slate-850 shadow-sm dark:shadow-none">
            <span className="text-sm font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-4 block">
              Pillar 03
            </span>
            <div className="flex items-center gap-4 mb-6">
              <Shield className="w-10 h-10 text-slate-900 dark:text-white" />
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Security & Defence</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 font-medium">
              Focusing on new operational agreements, ensuring regional security in the Indo-Pacific, and countering both traditional military and modern hybrid threats.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> New Defence Agreements
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> Regional Security Alignment
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-orange-500" /> Countering Hybrid Threats
              </li>
            </ul>
          </div>

          {/* Connectivity & Global Issues */}
          <div className="bg-white dark:bg-slate-950 rounded-3xl p-10 border border-slate-200 dark:border-slate-850 shadow-sm dark:shadow-none">
            <span className="text-sm font-bold tracking-widest uppercase text-orange-600 dark:text-orange-400 mb-4 block">
              Pillar 04
            </span>
            <div className="flex items-center gap-4 mb-6">
              <Globe className="w-10 h-10 text-slate-900 dark:text-white" />
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Connectivity</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 font-medium">
              Addressing global challenges through high-quality infrastructure investments, cooperation in third countries, and shaping global governance.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Third-Country Cooperation
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Global Governance Reform
              </li>
              <li className="flex items-center gap-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <div className="w-2 h-2 rounded-full bg-blue-600" /> Sustainable Infrastructure
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
