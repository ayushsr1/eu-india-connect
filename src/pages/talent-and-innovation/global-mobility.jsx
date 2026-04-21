import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { globalMobility } from "../../content/talent-and-innovation/global-mobility/globalMobility";
import { ChevronDown, Users, Briefcase, GraduationCap, Globe2, ArrowRight } from "lucide-react";

// ─── Intersection Observer Hook ─────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ─── Staggered Reveal Wrapper ───────────────────────────────────────
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Counter Animation ──────────────────────────────────────────────
function AnimatedStat({ value, label, sub, color = "#f97316", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(20px)",
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      <div className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700">
        {value}
      </div>
      <div className="text-[10px] font-mono uppercase tracking-wider text-gray-600 mt-1">
        {label}
      </div>
      <div className="text-[9px] font-mono text-gray-500 mt-0.5">{sub}</div>
    </div>
  );
}

// ─── Corridor Card ──────────────────────────────────────────────────
function CorridorCard({ corridor, index, isOpen, onToggle }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className="group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s`,
      }}
    >
      <button
        onClick={onToggle}
        className={`w-full text-left border rounded-xl transition-all duration-500 overflow-hidden bg-white ${
          isOpen ? "border-orange-300 shadow-lg" : "border-gray-200 hover:border-orange-200"
        }`}
      >
        <div className="flex items-center justify-between p-6 md:p-8">
          <div className="flex items-center gap-4 md:gap-6 flex-1">
            <span className="text-3xl">{corridor.icon}</span>
            <div>
              <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-1">
                {corridor.title}
              </h3>
              <p className="text-xs text-gray-500 max-w-lg hidden md:block">
                {corridor.summary.slice(0, 120)}...
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex gap-6">
              {corridor.stats.slice(0, 2).map((stat, i) => (
                <div key={i} className="text-right">
                  <div className="text-lg font-bold text-blue-700">
                    {stat.val}
                  </div>
                  <div className="text-[8px] font-mono uppercase text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <ChevronDown
              className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>

        {/* Expanded Content */}
        <div
          className={`overflow-hidden transition-all duration-700 ${
            isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-6 md:px-8 pb-8 border-t border-gray-100">
            <p className="text-sm text-gray-700 leading-relaxed mt-6 mb-8 max-w-2xl">
              {corridor.summary}
            </p>

            <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b border-gray-100">
              {corridor.stats.map((stat, i) => (
                <AnimatedStat
                  key={i}
                  value={stat.val}
                  label={stat.label}
                  sub={stat.sub}
                  delay={i * 0.1}
                />
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-4 h-px bg-orange-400" />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-orange-600">
                    Current Mechanisms
                  </span>
                </div>
                <ul className="space-y-3">
                  {corridor.mechanisms.map((m, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-4 h-px bg-orange-300" />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-orange-500">
                    On the Horizon
                  </span>
                </div>
                <ul className="space-y-3">
                  {corridor.futureMoves.map((f, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-300 mt-1.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

// ─── Visa Landscape Card ────────────────────────────────────────────
function VisaCard({ point, index }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className="group bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-orange-200 hover:shadow-md transition-all duration-300"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(25px)",
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`,
      }}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 flex-shrink-0">
          <span className="text-lg">{point.icon === "visa" ? "🛂" : point.icon === "card" ? "💳" : point.icon === "digital" ? "📱" : "💼"}</span>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-gray-800 mb-1">
            {point.label}
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed">{point.detail}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Policy Layer ───────────────────────────────────────────────────
function PolicyLayer({ layer, index, total }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.12}s`,
      }}
    >
      <div className="flex gap-6 md:gap-10">
        <div className="flex flex-col items-center flex-shrink-0">
          <div
            className={`w-3 h-3 rounded-full border-2 ${
              index === total - 1 ? "bg-orange-500 border-orange-500" : "border-orange-300 bg-white"
            }`}
          />
          {index < total - 1 && (
            <div className="flex-1 w-px my-2 bg-gray-200" />
          )}
        </div>

        <div className="pb-10">
          <div className="text-[10px] font-mono uppercase tracking-wider text-orange-500 mb-3">
            {layer.level}
          </div>
          <ul className="space-y-2">
            {layer.items.map((item, i) => (
              <li key={i} className="text-sm text-gray-600 flex gap-2">
                <span className="text-orange-400 mt-0.5 flex-shrink-0">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function GlobalMobility() {
  const { kicker, title, subtitle, description, heroStats, corridors, visaLandscape, policyArchitecture } = globalMobility;
  const [headerRef, headerInView] = useInView();
  const [openCorridors, setOpenCorridors] = useState(new Set(["research"]));

  const toggleCorridor = (id) => {
    setOpenCorridors((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="py-16 bg-white">
      <Helmet>
        <title>Global Mobility & Talent Corridors | EU-India Connect</title>
        <meta
          name="description"
          content="Explore the EU-India talent corridors, migration partnerships, and professional mobility frameworks facilitating the flow of skilled talent between the two regions."
        />
        <meta property="og:title" content="EU-India Global Mobility & Talent" />
        <meta
          property="og:description"
          content="Navigating professional mobility and migration frameworks between the EU and India."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/global-mobility" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/global-mobility" />
      </Helmet>
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-12"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {title}
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            {subtitle}
          </p>
          <p className="text-gray-600 text-sm max-w-md mx-auto mt-4">
            {description}
          </p>
        </div>

        {/* Hero Stats */}
        <Reveal className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {heroStats.map((stat, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-6 text-center hover:bg-orange-50 transition-all duration-300"
              >
                <div className="text-2xl md:text-3xl font-bold text-blue-700 mb-1">
                  {stat.val}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-600 mb-1">
                  {stat.label}
                </div>
                <div className="text-[9px] text-gray-500">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Corridors */}
        <div className="mb-16">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-6 h-px bg-orange-400" />
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                Talent Corridors
              </span>
            </div>
          </Reveal>

          <div className="space-y-4">
            {corridors.map((corridor, i) => (
              <CorridorCard
                key={corridor.id}
                corridor={corridor}
                index={i}
                isOpen={openCorridors.has(corridor.id)}
                onToggle={() => toggleCorridor(corridor.id)}
              />
            ))}
          </div>
        </div>

        {/* Visa Landscape */}
        <div className="mb-16">
          <Reveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-px bg-orange-400" />
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                Entry Points
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              {visaLandscape.title}
            </h3>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-4">
            {visaLandscape.points.map((point, i) => (
              <VisaCard key={i} point={point} index={i} />
            ))}
          </div>
        </div>

        {/* Policy Architecture */}
        <div className="mb-16">
          <Reveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-px bg-orange-400" />
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                Institutional Framework
              </span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              {policyArchitecture.title}
            </h3>
            <p className="text-sm text-gray-600 mb-8 max-w-md">
              {policyArchitecture.subtitle}
            </p>
          </Reveal>

          <div className="max-w-2xl">
            {policyArchitecture.layers.map((layer, i) => (
              <PolicyLayer
                key={i}
                layer={layer}
                index={i}
                total={policyArchitecture.layers.length}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <Reveal>
          <div className="border-t border-gray-200 pt-12 text-center">
            <p className="text-[10px] font-mono text-gray-500 tracking-wider uppercase mb-4">
              The corridor is open
            </p>
            <p className="max-w-lg mx-auto text-sm text-gray-600 leading-relaxed mb-6">
              From researchers to entrepreneurs, from students to traditional medicine practitioners — the EU-India talent corridor is the most consequential people-to-people infrastructure being built today.
            </p>
            <div className="flex items-center justify-center gap-4">
              <span className="w-8 h-px bg-orange-300" />
              <span className="text-[8px] font-mono text-gray-400 tracking-wider">
                Research · Work · Study · Build
              </span>
              <span className="w-8 h-px bg-blue-300" />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}