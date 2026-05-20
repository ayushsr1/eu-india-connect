import { ShieldAlert, Building, Landmark, Scale, BarChart, FileCheck } from "lucide-react";

export default function InvestmentAndExport() {
  const policies = [
    { title: "Investment Protection", icon: ShieldAlert, desc: "A robust bilateral Investment Protection Agreement (IPA) ensuring fair treatment and secure dispute resolution mechanisms." },
    { title: "IP Rights", icon: FileCheck, desc: "Alignment on Intellectual Property frameworks, balancing European R&D protection with India's need for affordable public goods." },
    { title: "Public Procurement", icon: Landmark, desc: "Mutual access to massive government contracts, allowing Indian IT to bid on EU tenders, and EU firms to bid on Indian infrastructure." },
    { title: "SME Support & Trade Facilitation", icon: Scale, desc: "Dedicated helpdesks and simplified self-certification of origin specifically designed to keep compliance costs low for small businesses." },
    { title: "Export Promotion Mission", icon: BarChart, desc: "Aggressive, sector-specific targets set by the Ministry of Commerce to hit the $56B trade benchmark." },
    { title: "Global Capability Centres", icon: Building, desc: "Incentivizing European multinationals to establish massive R&D and GCC hubs in tier-1 and tier-2 Indian cities." }
  ];

  return (
    <section className="py-20 bg-gray-50 border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Investment & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500">Export Strategy</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            The regulatory backstop ensuring that tariff reductions translate into actual, on-the-ground business growth and secure capital flows.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {policies.map((policy, idx) => {
            const Icon = policy.icon;
            return (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-orange-200 hover:shadow-lg transition-all group">
                <Icon className="w-8 h-8 text-blue-600 mb-4 group-hover:text-orange-500 transition-colors" />
                <h4 className="text-xl font-bold text-slate-900 mb-2">{policy.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{policy.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
