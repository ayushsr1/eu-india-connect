import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { peopleToPeople } from "../../content/talent-and-innovation/people-to-people/PeopleToPeople";
import { ChevronDown, Users, GraduationCap, Heart, Globe2, ArrowRight } from "lucide-react";

// ─── Intersection Observer ──────────────────────────────────────────
function useInView(threshold = 0.1) {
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

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(35px)",
        transition: `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Full-Width Dimension Band ──────────────────────────────────────
function DimensionBand({ dim, index }) {
  const [ref, inView] = useInView(0.08);
  const [expanded, setExpanded] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative py-16 border-b border-gray-100"
      style={{
        opacity: inView ? 1 : 0,
        transition: "opacity 1s ease",
      }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className={`grid lg:grid-cols-12 gap-12 lg:gap-16 items-start`}>
          {/* Left Column: Big number + context */}
          <div className={`lg:col-span-5 ${isEven ? "" : "lg:col-start-8"}`}>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-px bg-orange-400" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500">
                {dim.kicker || `Dimension ${String(index + 1).padStart(2, "0")}`}
              </span>
            </div>

            <h2
              className="text-4xl md:text-5xl font-bold leading-tight mb-4"
              style={{ color: dim.accent }}
            >
              {dim.headline}
            </h2>

            <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-sm">
              {dim.subhead}
            </p>

            <div className="space-y-4">
              {dim.stats.map((stat, i) => (
                <div key={i} className="flex items-baseline gap-4 border-l-2 pl-4" style={{ borderColor: `${dim.accent}30` }}>
                  <span className="text-2xl md:text-3xl font-bold text-blue-700">
                    {stat.val}
                  </span>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gray-600">
                      {stat.label}
                    </div>
                    <div className="text-[9px] font-mono text-gray-500">{stat.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Body + mechanisms */}
          <div className={`lg:col-span-6 ${isEven ? "lg:col-start-7" : "lg:col-start-1"}`}>
            <p className="text-gray-700 leading-relaxed mb-8">
              {dim.body}
            </p>

            <div className="mb-8">
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-2 mb-4 group"
              >
                <span className="w-4 h-px bg-orange-400 group-hover:w-6 transition-all" />
                <span className="text-[10px] font-mono uppercase tracking-wider text-orange-600">
                  {expanded ? "Hide Mechanisms" : `${dim.mechanisms.length} Mechanisms`}
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-300 ${
                    expanded ? "rotate-180" : ""
                  }`}
                  style={{ color: dim.accent }}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-700 ${
                  expanded ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <ul className="space-y-2.5 pl-2">
                  {dim.mechanisms.map((m, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {dim.quotes && dim.quotes[0] && (
              <blockquote className="border-l-2 pl-5 py-2" style={{ borderColor: `${dim.accent}40` }}>
                <p className="text-sm text-gray-600 italic mb-1">
                  "{dim.quotes[0].text}"
                </p>
                <cite className="text-[9px] font-mono text-gray-500 not-italic uppercase tracking-wider">
                  — {dim.quotes[0].source}
                </cite>
              </blockquote>
            )}
          </div>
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
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-15px)",
        transition: `all 0.6s ease ${index * 0.1}s`,
      }}
    >
      <div className="flex gap-6">
        <div className="flex flex-col items-center flex-shrink-0">
          <div
            className="w-2.5 h-2.5 rounded-full border-2"
            style={{
              borderColor: layer.color,
              background: index === total - 1 ? `${layer.color}20` : "transparent",
            }}
          />
          {index < total - 1 && (
            <div className="flex-1 w-px my-1.5 bg-gray-200" />
          )}
        </div>

        <div className="pb-8">
          <div className="text-[9px] font-mono uppercase tracking-wider text-orange-500 mb-3">
            {layer.level}
          </div>
          <ul className="space-y-1.5">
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
export default function PeopleToPeople() {
  const {
    kicker, title, subtitle, byline, headline,
    dimensions, policyLayers, bottomLine,
  } = peopleToPeople;

  const [heroRef, heroInView] = useInView();
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      setScrollProgress(Math.max(0, Math.min(1, scrolled / total)));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const accents = dimensions.map((d) => d.accent);

  return (
    <div ref={sectionRef} className="relative bg-white">
      <Helmet>
        <title>People-to-People Ties | EU-India Connect</title>
        <meta
          name="description"
          content="Discover the cultural, educational, and social connections bridging Europe and India, from student exchanges to professional networks."
        />
        <meta property="og:title" content="EU-India People-to-People Relations" />
        <meta
          property="og:description"
          content="Strengthening the human bridge between Europe and India through cultural and educational exchange."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/people-to-people" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/people-to-people" />
      </Helmet>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-50">
        <div
          className="h-full transition-all duration-100"
          style={{
            width: `${scrollProgress * 100}%`,
            background: `linear-gradient(90deg, #f97316, #f59e0b, #3b82f6)`,
          }}
        />
      </div>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative py-20 md:py-32 bg-white"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div
            style={{
              opacity: heroInView ? 1 : 0,
              transform: heroInView ? "translateY(0)" : "translateY(60px)",
              transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
                {kicker}
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
                {title}
              </h1>
              <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                {subtitle}
              </p>
              <p className="text-gray-500 text-sm max-w-md mx-auto mt-4">
                {byline}
              </p>
            </div>
          </div>

          {/* Hero stat */}
          <div className="mt-16 pt-10 border-t border-gray-200">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2">
                  {headline.stat}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-gray-600">
                  {headline.label}
                </div>
                <div className="text-[9px] font-mono text-gray-500 mt-0.5">{headline.context}</div>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-600 leading-relaxed max-w-lg">
                  {headline.detail}
                </p>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="flex justify-center mt-12">
            <div className="flex flex-col items-center gap-2">
              <span className="text-[8px] font-mono uppercase tracking-wider text-gray-400">Scroll</span>
              <div className="w-px h-8 bg-gradient-to-b from-orange-400 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Dimension Bands */}
      {dimensions.map((dim, i) => (
        <DimensionBand key={dim.id} dim={dim} index={i} />
      ))}

      {/* Policy Architecture */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <Reveal>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-px bg-orange-400" />
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                Institutional Framework
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              {policyLayers.title}
            </h2>
            <p className="text-sm text-gray-600 mb-12 max-w-md">
              {policyLayers.subtitle}
            </p>
          </Reveal>

          <div className="max-w-2xl">
            {policyLayers.layers.map((layer, i) => (
              <PolicyLayer
                key={i}
                layer={layer}
                index={i}
                total={policyLayers.layers.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Line */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <Reveal>
            <div className="border-t border-gray-200 pt-16">
              <div className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-7">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                    {bottomLine.headline}
                  </h2>
                  <p className="text-gray-600 leading-relaxed max-w-lg">
                    {bottomLine.body}
                  </p>
                </div>
                <div className="md:col-span-5 flex items-end justify-end">
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-px bg-orange-300" />
                    <span className="text-[8px] font-mono text-gray-500 tracking-wider">
                      Research · Study · Work · Create · Heal
                    </span>
                    <span className="w-8 h-px bg-blue-300" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}