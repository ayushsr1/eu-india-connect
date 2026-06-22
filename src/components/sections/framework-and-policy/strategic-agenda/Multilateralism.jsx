import { Scale, Globe2, HeartHandshake } from "lucide-react";

export default function Multilateralism() {
  return (
    <section className="py-16 bg-white dark:bg-slate-950 text-slate-900 dark:text-white relative overflow-hidden border-b border-slate-200 dark:border-slate-850">
      <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5 dark:opacity-10" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Safeguarding the <span className="text-orange-605 dark:text-orange-400">Rules-Based Order</span>
            </h2>
            <p className="text-slate-600 dark:text-blue-200 font-medium">
              The foundational values underpinning the entire strategic agenda.
            </p>
          </div>
          
          <div className="lg:w-2/3 grid sm:grid-cols-3 gap-6">
            <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <Globe2 className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-4" />
              <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">UN Charter</h4>
              <p className="text-sm text-slate-600 dark:text-blue-200 leading-relaxed font-semibold">Joint capacity and responsibility to safeguard multilateralism with the UN Charter at its core.</p>
            </div>
            <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <Scale className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-4" />
              <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">WTO Integration</h4>
              <p className="text-sm text-slate-600 dark:text-blue-200 leading-relaxed font-semibold">Commitment to the multilateral trading system to ensure fair and equitable global economic growth.</p>
            </div>
            <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
              <HeartHandshake className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-4" />
              <h4 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">Democratic Values</h4>
              <p className="text-sm text-slate-600 dark:text-blue-200 leading-relaxed font-semibold">Intrinsic promotion of international law and human rights, including the rights of women and children.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
