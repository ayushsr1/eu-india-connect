import { useState, useEffect } from "react";
import { heroSlides } from "../../../content/home/home";
import { Link } from "react-router-dom";

export default function HomeHeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 🔥 Mapping: benefit → slide index
  const benefitToSlideMap = [0, 1, 2]; // adjust if needed

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const next = () => setCurrent((prev) => (prev + 1) % heroSlides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

// The benefits panel — corrected numbers, no emoji, think tank voice

const benefits = [
  {
    icon: "📈",
    stat: "€4BN",
    title: "Duties saved yearly",
    desc: "Annual cost savings for EU exports to India under the FTA",
    slide: 0,
    // Source: EU FTA Press Release Jan 27 2026
  },
  {
    icon: "🚀",
    stat: "99.5%",
    title: "India's trade value covered",
    desc: "Share of India's export value gaining preferential EU market access under the FTA",
    slide: 1,
    // Source: FTA Factsheet 2026 — India side
  },
  {
    icon: "🔬",
    stat: "€15BN",
    title: "Global Gateway invested",
    desc: "Team Europe investment in India 2021–2025 across digital, energy, and connectivity",
    slide: 2,
    // Source: EU Factsheet Jan 2026
  },
];
  return (
    <div
      className="relative h-[65vh] lg:h-[75vh] min-h-[520px] w-full overflow-hidden -mt-1"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
            idx === current ? "opacity-100 scale-[1.02]" : "opacity-0 scale-100"
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent/20" />
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">

          {/* Left Content */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-2xl">
              {heroSlides[current]?.title || ""}
            </h1>

            <p className="text-xl sm:text-2xl text-orange-200 mb-8 max-w-xl">
              {heroSlides[current]?.fact || "The world's largest democratic economic axis"}
            </p>

            <Link
              to={heroSlides[current]?.link || "/"}
              className="inline-flex items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white text-lg font-semibold px-8 py-4 rounded-xl transition hover:scale-105 shadow-lg"
            >
              {heroSlides[current]?.ctaText || "Explore the Deal"} →
            </Link>
          </div>

          {/* Right Panel */}
          <div className="lg:col-span-5">
            <div className="bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl text-white">
              <div className="text-orange-300 text-xs font-semibold tracking-wider mb-4">
                KEY 2026 IMPACT
              </div>

              {benefits.map((b, i) => {
                const mappedSlide = benefitToSlideMap[i];
                const isActive = current === mappedSlide;

                return (
                  <div
                    key={i}
                    onClick={() => setCurrent(mappedSlide)} // 🔥 bidirectional sync
                    className={`flex gap-4 items-start p-3 rounded-xl cursor-pointer transition-all ${
                      isActive
                        ? "bg-white/10 border-l-4 border-orange-400"
                        : "hover:bg-white/5"
                    }`}
                  >
                    <div className="text-4xl flex-shrink-0">{b.icon}</div>

                    <div>
                      <div className="text-3xl font-bold">{b.stat}</div>
                      <div className="font-medium text-lg">{b.title}</div>
                      <div className="text-sm text-gray-300 mt-1">{b.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition backdrop-blur"
      >
        ←
      </button>

      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl transition backdrop-blur"
      >
        →
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="flex gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${
                i === current
                  ? "w-10 bg-orange-400"
                  : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          className="text-white/80 text-sm hover:text-white flex items-center gap-2"
        >
          {isPaused ? "▶ Resume" : "⏸ Pause"}
        </button>
      </div>
    </div>
  );
}