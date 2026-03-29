import { Link } from "react-router-dom";
import { heroMeta, pillars } from "../../../../content/framework-and-policy/strategic-agenda/heroStrategicAgenda";
import { ArrowRight, Shield, Leaf, Rocket, Globe2, Users } from "lucide-react";

const PILLAR_ICONS = [Shield, Leaf, Rocket, Globe2, Users];

export default function HeroStrategicAgenda() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header with Orange Accent */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {heroMeta.kicker}
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-4">
            {heroMeta.title}
            <span className="block text-orange-500 mt-1">
              {heroMeta.titleGhost}
            </span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto italic">
            {heroMeta.description}
          </p>
        </div>

        {/* Date Block - Centered under header */}
        <div className="flex justify-center mb-16">
          <div className="bg-orange-50 px-6 py-3 rounded-xl text-center">
            <div className="font-bold text-xl text-orange-600">
              {heroMeta.date}
            </div>
            <div className="font-mono text-[9px] tracking-wider uppercase text-gray-500">
              {heroMeta.dateSub}
            </div>
          </div>
        </div>

        {/* Five Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-12">
          {pillars.map((pillar, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <Link
                key={i}
                to={pillar.href}
                className="group bg-gray-50 rounded-xl p-6 hover:bg-orange-50 hover:border-orange-200 transition-all duration-300 border border-transparent hover:border cursor-pointer"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-orange-100 flex items-center justify-center mb-4 transition-all duration-300 shadow-sm">
                  {Icon && <Icon className="w-6 h-6 text-gray-600 group-hover:text-orange-600 transition-colors" />}
                </div>

                {/* Number */}
                <div className="font-mono text-[10px] text-orange-400 mb-2">
                  {pillar.num}
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-orange-600 transition-colors">
                  {pillar.title}
                </h3>

                {/* Sub */}
                <p className="font-mono text-[9px] tracking-wide text-gray-400 mb-4">
                  {pillar.sub}
                </p>

                {/* Arrow on hover */}
                <div className="flex items-center gap-1 text-xs text-orange-500 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">
                  Explore <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-100">
          <span className="font-mono text-[9px] tracking-widest uppercase text-gray-400">
            {heroMeta.footerNote}
          </span>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors"
          >
            {heroMeta.footerCta}
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

      </div>
    </section>
  );
}