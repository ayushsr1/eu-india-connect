import { investmentOverview } from "../../../../content/trade-and-economy/investment-flows/investmentOverview";
import { TrendingUp, Leaf, Cpu, Anchor, ArrowRight, Activity, Globe, Zap, Network } from 'lucide-react';

const StatCard = ({ num, label, sub }) => (
  <div className="group relative bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/50 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative">
      <div className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-primary transition-colors">
        {num}
      </div>
      <div className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
        {label}
      </div>
      <div className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
        {sub}
      </div>
    </div>
  </div>
);

const PillarCard = ({ icon: Icon, title, points }) => (
  <div className="group relative bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:shadow-lg hover:border-primary/50">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-3.5 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white text-primary transition-colors duration-300">
        <Icon size={26} />
      </div>
      <h3 className="font-bold text-xl md:text-2xl text-slate-900 dark:text-white tracking-tight">
        {title}
      </h3>
    </div>
    <div className="space-y-4">
      {points.map((p, i) => (
        <div key={i} className="flex gap-3 items-start">
          <ArrowRight className="text-primary mt-1 shrink-0" size={18} />
          <p className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{p}</p>
        </div>
      ))}
    </div>
  </div>
);

const CSRBar = ({ focus, percent }) => (
  <div className="mb-6 group">
    <div className="flex justify-between mb-2.5">
      <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{focus}</span>
      <span className="text-sm font-extrabold text-primary">{percent}</span>
    </div>
    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
      <div
        className="bg-primary h-full rounded-full transition-all duration-1000 ease-out group-hover:bg-blue-500"
        style={{ width: percent }}
      />
    </div>
  </div>
);

export default function InvestmentOverview() {
  const { headline, subhead, stats, sectors, csr } = investmentOverview;

  const pillars = [
    {
      icon: TrendingUp,
      title: "Trade & Investment Engine",
      points: [
        "CETA offers duty-free access to 99% of India's exports to UK, covering nearly 100% trade value",
        "EU FDI stock €140Bn+ · 6,000+ EU companies · 3.7Mn direct jobs in India",
        "India–EFTA Desk: single-window for investors · Gateway to deeper engagement",
      ]
    },
    {
      icon: Leaf,
      title: "Green & Digital Transition",
      points: [
        "Global Gateway €300Bn by 2027 · 120 smart infra projects in NE India",
        "EU-India Wind Business Summit + Green Hydrogen Task Force",
        "Smart & Sustainable Urbanisation: city-to-city cooperation",
      ]
    },
    {
      icon: Cpu,
      title: "Tech & Strategic Autonomy",
      points: [
        "EU-India Semiconductor MoU · EU Chips Act 2030 · India semiconductor market to reach $100-110Bn",
        "EU-India Startup Partnership: Innovation hubs · DPI · TTC · EBTC ",
        "Defense: ESIWA+ & EUNAVFOR · Cybersec · Space Dialogue ",
      ]
    },
    {
      icon: Anchor,
      title: "Connectivity & Blue Economy",
      points: [
        "€1Bn European Ocean Pact · Maritime Amrit Kaal Vision 2047",
        "Blue Raman submarine cable · Sustainable fisheries governance",
        "India-Middle East-Europe Corridor IMEC · Green shipping ecosystem",
      ]
    },
  ];

  return (
    <section className="section-container py-24 bg-surface dark:bg-slate-950">
      {/* Hero Header */}
      <div className="max-w-4xl mb-16 md:mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-6 animate-fade-in shadow-sm">
          <Globe size={16} />
          EU–India Corridor
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6 leading-[1.15]">
          {headline}
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl font-medium">
          {subhead}
        </p>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 md:gap-8 mb-24 md:mb-32">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Strategic Pillars */}
      <div className="mb-24 md:mb-32">
        <div className="flex items-center gap-3 mb-10">
          <Network className="text-primary" size={32} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Strategic Pillars
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {pillars.map((p, i) => (
            <PillarCard key={i} {...p} />
          ))}
        </div>
      </div>

      {/* Sector Deep-Dive + CSR */}
      <div className="grid xl:grid-cols-5 gap-12 xl:gap-16 pt-16 border-t border-border">
        <div className="xl:col-span-3">
          <div className="flex items-center gap-3 mb-8 md:mb-10">
            <Zap className="text-primary" size={32} />
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Priority Sectors
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {sectors?.map((s, i) => (
              <div key={i} className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-border hover:border-primary/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="font-bold text-lg text-slate-900 dark:text-white mb-2.5 group-hover:text-primary transition-colors">
                  {s.name}
                </div>
                <div className="text-[15px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  {s.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-2">
          <div className="flex items-center gap-3 mb-8 md:mb-10">
            <Activity className="text-primary" size={32} />
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              EU CSR in India
            </h2>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-border rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300">
            {csr?.map((c, i) => (
              <CSRBar key={i} {...c} />
            ))}
            <div className="text-xs font-bold text-slate-400 mt-8 tracking-wider uppercase">
              Source: FEBI Survey 2026 / Roadmap 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}