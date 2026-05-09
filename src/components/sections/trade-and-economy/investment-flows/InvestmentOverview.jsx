import { investmentOverview } from "../../../../content/trade-and-economy/investment-flows/investmentOverview";

const StatCard = ({ num, label, sub }) => (
  <div className="group border border-gray-100 dark:border-gray-800 p-6 hover:border-orange-500 dark:hover:border-orange-500 transition-all hover:shadow-lg">
    <div className="text-4xl md:text-5xl font-['Bebas_Neue'] text-blue-700 dark:text-blue-400 group-hover:text-orange-600 transition-colors">
      {num}
    </div>
    <div className="mt-2">
      <div className="text-sm font-semibold text-gray-900 dark:text-white">
        {label}
      </div>
      <div className="font-['JetBrains_Mono'] text-xs tracking-wider text-gray-500 mt-1 uppercase">
        {sub}
      </div>
    </div>
  </div>
);

const PillarCard = ({ icon, title, points }) => (
  <div className="group relative border-l-2 border-gray-200 dark:border-gray-800 pl-6 py-4 hover:border-orange-500 transition-colors">
    <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-white dark:bg-gray-950 border-2 border-gray-300 group-hover:border-orange-500 group-hover:bg-orange-500 transition-all" />
    <div className="flex items-start gap-3 mb-3">
      <span className="text-xl">{icon}</span>
      <h3 className="font-['Bebas_Neue'] text-2xl text-gray-900 dark:text-white leading-tight">
        {title}
      </h3>
    </div>
    <div className="space-y-2">
      {points.map((p, i) => (
        <div key={i} className="flex gap-2">
          <span className="text-orange-500 mt-1">→</span>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-snug">{p}</p>
        </div>
      ))}
    </div>
  </div>
);

const CSRBar = ({ focus, percent }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{focus}</span>
      <span className="font-['JetBrains_Mono'] text-xs text-orange-600">{percent}</span>
    </div>
    <div className="w-full bg-gray-100 dark:bg-gray-800 h-1.5">
      <div
        className="bg-gradient-to-r from-blue-600 to-orange-500 h-1.5 transition-all duration-1000"
        style={{ width: percent }}
      />
    </div>
  </div>
);

export default function InvestmentOverview() {
  const { headline, subhead, stats, sectors, csr } = investmentOverview;

  const pillars = [
    {
      icon: "🚀",
      title: "Trade & Investment Engine",
      points: [
        "TEPA enters force: $100Bn EFTA FDI commitment over 15 years",
        "EU FDI stock €140Bn+ · 6,000+ EU companies · 3.7Mn direct jobs in India",
        "India–EFTA Desk: single-window for investors · Gateway to deeper engagement",
      ]
    },
    {
      icon: "⚡",
      title: "Green & Digital Transition",
      points: [
        "Global Gateway €300Bn by 2027 · 120 smart infra projects in NE India",
        "EU-India Wind Business Summit + Green Hydrogen Task Force",
        "Smart & Sustainable Urbanisation: city-to-city cooperation",
      ]
    },
    {
      icon: "🔬",
      title: "Tech & Strategic Autonomy",
      points: [
        "EU-India Semiconductor MoU · EU Chips Act 2030 · India PLI $100-110Bn",
        "EU-India Startup Partnership: EIC + Start-up India · Deep-tech scale-ups",
        "Defense: 74% FDI via DPA · Cybersec · Space Dialogue · Critical tech protection",
      ]
    },
    {
      icon: "🌊",
      title: "Connectivity & Blue Economy",
      points: [
        "€1Bn European Ocean Pact · Maritime Amrit Kaal Vision 2047",
        "Blue Raman submarine cable · Sustainable fisheries governance",
        "India-Middle East-Europe Corridor IMEC · Green shipping ecosystem",
      ]
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-white dark:bg-transparent">
      {/* Hero Stats Grid */}
      <div className="mb-16">
        <div className="flex items-center gap-3 opacity-60 mb-6">
          <div className="w-6 h-px bg-gray-400" />
          <span className="font-['JetBrains_Mono'] text-sm tracking-[0.2em] uppercase">
            EU–India Corridor
          </span>
        </div>

        <h1 className="font-['Bebas_Neue'] leading-[0.9] tracking-tight text-gray-900 dark:text-white mb-4"
            style={{ fontSize: "clamp(52px, 8vw, 110px)" }}>
          {headline}
        </h1>
        <p className="font-['Crimson_Pro'] text-lg italic text-gray-500 max-w-md leading-tight mb-10">
          {subhead}
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>
      </div>

      {/* Strategic Pillars */}
      <div className="mb-16">
        <h2 className="font-['Bebas_Neue'] text-3xl text-gray-900 dark:text-white mb-8">
          STRATEGIC PILLARS
        </h2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {pillars.map((p, i) => (
            <PillarCard key={i} {...p} />
          ))}
        </div>
      </div>

      {/* Sector Deep-Dive + CSR */}
      <div className="grid md:grid-cols-5 gap-8 border-t border-gray-200 dark:border-gray-800 pt-12">
        <div className="md:col-span-3">
          <h2 className="font-['Bebas_Neue'] text-3xl text-gray-900 dark:text-white mb-6">
            PRIORITY SECTORS
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {sectors?.map((s, i) => (
              <div key={i} className="border border-gray-100 dark:border-gray-800 p-5 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors">
                <div className="font-semibold text-lg text-gray-900 dark:text-orange-500 mb-2">
                  {s.name}
                </div>
                <div className="font-['JetBrains_Mono'] text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {s.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-['Bebas_Neue'] text-3xl text-gray-900 dark:text-white mb-6">
            EU CSR IN INDIA
          </h2>
          <div className="bg-gray-50 dark:bg-gray-900/30 p-6">
            {csr?.map((c, i) => (
              <CSRBar key={i} {...c} />
            ))}
            <div className="font-['JetBrains_Mono'] text-xs text-gray-400 mt-6 uppercase tracking-wider">
              Source: FEBI Survey 2026 / Roadmap 2025
            </div>
          </div>
        </div>
      </div>

      <footer className="flex items-center justify-between mt-12 pt-6 border-t border-gray-200 dark:border-gray-800">
        <span className="font-['JetBrains_Mono'] text-sm tracking-widest uppercase text-gray-400">
          euindiaconnect.com
        </span>
        <a href="#" className="group font-['Crimson_Pro'] italic text-lg text-gray-900 dark:text-white">
          View Full Dealflow
          <span className="inline-block transition-transform group-hover:translate-x-1 ml-1">→</span>
        </a>
      </footer>
    </section>
  );
}