import { investmentOverview } from "../../../../content/trade-and-economy/investment-flows/investmentOverview";

const StatItem = ({ num, label, sub, isLast }) => (
<div className={`flex items-baseline gap-4 ${!isLast ? "pb-6 border-b border-gray-100" : ""} group`}>
  <div className="text-4xl md:text-5xl font-bold text-blue-700 group-hover:text-orange-600 transition-colors min-w-[96px]">
    {num}
  </div>
  <div>
    <div className="text-sm font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
      {label}
    </div>
    <div className="font-mono text-[10px] tracking-wider text-gray-500 mt-0.5 uppercase">
      {sub}
    </div>
  </div>
</div>
);

const MilestoneRow = ({ m, isLast }) => (
  <div className="group grid hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors border-b border-gray-100 dark:border-gray-800" style={{ gridTemplateColumns: "80px 1px 1fr" }}>
    <div className="font-['Bebas_Neue'] text-[22px] text-orange opacity-40 group-hover:opacity-100 transition-opacity flex items-center justify-end pr-6">
      {m.year}
    </div>
    <div className="flex flex-col items-center relative">
      <div className="w-2 h-2 rounded-full border border-gray-400 bg-white dark:bg-gray-950 group-hover:bg-black dark:group-hover:bg-white mt-5 z-10" />
      {!isLast && <div className="flex-1 w-px bg-gray-200 dark:bg-gray-800" />}
    </div>
    <div className="px-6 py-5">
      <div className="text-[15px] text-gray-900 dark:text-orange-600 leading-snug mb-1 font-medium">{m.title}</div>
      <div className="font-['JetBrains_Mono'] text-[10px] tracking-wider text-blue-400 uppercase">{m.meta}</div>
    </div>
  </div>
);

export default function InvestmentOverview() {
  const { headline, subhead, stats, milestones } = investmentOverview;

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white dark:bg-transparent">
      <div className="grid md:grid-cols-2 border-b border-gray-200 dark:border-gray-800">
        <div className="p-10 border-r border-gray-200 dark:border-gray-800 flex flex-col justify-between min-h-[300px]">
          <div className="flex items-center gap-3 opacity-60">
            <div className="w-6 h-px bg-gray-400" />
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] uppercase">Overview · 2024–2026</span>
          </div>
          <div className="mt-8">
            <h1 className="font-['Bebas_Neue'] leading-[0.9] tracking-tight text-gray-900  dark:text-black" style={{ fontSize: "clamp(52px, 7vw, 90px)" }}>
              {headline}
            </h1>
            <p className="font-['Crimson_Pro'] text-lg italic text-gray-500 mt-4 max-w-xs leading-tight">{subhead}</p>
          </div>
        </div>

        <div className="p-10 flex flex-col justify-center gap-2">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} isLast={i === stats.length - 1} />
          ))}
        </div>
      </div>

      <div className="flex flex-col">
        {milestones.map((m, i) => (
          <MilestoneRow key={i} m={m} isLast={i === milestones.length - 1} />
        ))}
      </div>

      <footer className="flex flex-col sm:flex-row items-center justify-between px-8 py-6 gap-4">
        <span className="font-['JetBrains_Mono'] text-[9px] tracking-widest uppercase text-gray-400">Sources: FEBI Survey 2026 / Roadmap 2025</span>
        <a href="#" className="font-['Crimson_Pro'] italic text-[14px] text-gray-900  dark:text-black border-b border-gray-300 hover:border-black">Deep dive →</a>
      </footer>
    </section>
  );
}
