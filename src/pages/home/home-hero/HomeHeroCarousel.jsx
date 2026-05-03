import { useState, useEffect } from "react";
import { heroSlides } from "../../../content/home/home";
import { Link } from "react-router-dom";

export default function HomeHeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const next = () => setCurrent((prev) => (prev + 1) % heroSlides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const benefits = [
    { stat: "€4BN", title: "Duties saved yearly", desc: "Annual cost savings for EU exports" },
    { stat: "107.6%", title: "Estimated increase in EU annual goods", desc: " exports to India by 2032" },
    { stat: "800K", title: "European Jobs Supported", desc: "By EU exports to India" },
    { stat: "6000+", title: "Beneficiaries", desc: "Indian students and professionals supported through Erasmus+ programs" },
  ];

  return (
    /* REMOVED -mt-1 and added w-full to ensure it sticks to Navbar */
    <header
      className="relative h-[75vh] lg:h-[70vh] min-h-[550px] lg:min-h-[500px] w-full overflow-hidden bg-surface"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides - Full Width Background */}
      {heroSlides.map((slide, idx) => (
        <figure
          key={idx}
          className={`absolute inset-0 w-full h-full m-0 transition-all duration-1000 ${
            idx === current ? "opacity-100 scale-105" : "opacity-0 scale-100"
          }`}
        >
          {/* Blurred Background Layer (fills empty spaces gracefully if image has transparency or varying aspect ratio) */}
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat blur-xl opacity-60 scale-110"
            style={{ backgroundImage: `url(${slide.image})` }} 
          />
          
          {/* Main Image Layer (preserves image properly) */}
          <div 
            className="absolute inset-0 w-full h-full bg-contain lg:bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }} 
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent" />
        </figure>
      ))}

      {/* Content Layer - Centered inside the full-width bar */}
      <div className="relative z-10 h-full w-full">
        <div className="mx-auto h-full flex items-center px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            
            {/* Left Content */}
            <div className="lg:col-span-5 lg:col-start-2 space-y-6">
              <h1 className="text-4xl md:text-7xl font-bold text-white leading-[1.1] drop-shadow-lg">
                {heroSlides[current]?.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 max-w-xl leading-relaxed border-l-4 border-orange-500 pl-6">
                {heroSlides[current]?.fact}
              </p>
              <Link
                to={heroSlides[current]?.link || "/"}
                className="inline-flex items-center gap-3 bg-gradient-to-r from-primary to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white text-lg font-bold px-10 py-4 rounded-gov transition-all shadow-xl"
              >
                {heroSlides[current]?.ctaText || "Explore Analysis"} →
              </Link>
              
              {/* Mobile-only Contextual Stat Highlight */}
              <div className="lg:hidden mt-6 flex items-center gap-4 bg-black/40 backdrop-blur-md border border-white/20 p-4 rounded-2xl w-full max-w-sm shadow-2xl transition-all duration-500">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-orange-400">{benefits[current]?.stat}</div>
                <div>
                  <div className="font-bold text-sm text-white">{benefits[current]?.title}</div>
                  <div className="text-xs text-gray-300 line-clamp-1">{benefits[current]?.desc}</div>
                </div>
              </div>
            </div>

            {/* Right Panel (Desktop Only) */}
            <aside className="hidden lg:block lg:col-span-4 lg:col-start-7">
              <div className="bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl text-white">
                <div className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400 text-xs font-bold tracking-[0.2em] mb-8 uppercase">2026 Strategic Impact</div>
                <div className="space-y-4">
                  {benefits.map((b, i) => (
                    <div key={i} onClick={() => setCurrent(i)} className={`flex gap-5 items-center p-4 rounded-xl cursor-pointer transition-all ${current === i ? "bg-white/10 ring-2 ring-orange-500/30" : "hover:bg-white/5"}`}>
                      <div className={`text-3xl font-black ${current === i ? "text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-orange-400" : "text-gray-400"}`}>{b.stat}</div>
                      <div>
                        <div className="font-bold text-md">{b.title}</div>
                        <div className="text-sm text-gray-400 mt-0.5">{b.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* NAVIGATION BUTTONS (The "Arrows") */}
      <nav aria-label="Carousel Navigation Arrows" className="absolute inset-y-0 left-0 right-0 z-20 flex justify-between items-center px-4 pointer-events-none">
        <button 
          onClick={prev} 
          aria-label="Previous slide"
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-primary hover:to-orange-500 hover:border-transparent text-white backdrop-blur-md transition-all flex items-center justify-center border border-white/20 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform text-xl">←</span>
        </button>
        <button 
          onClick={next} 
          aria-label="Next slide"
          className="pointer-events-auto w-12 h-12 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-primary hover:to-orange-500 hover:border-transparent text-white backdrop-blur-md transition-all flex items-center justify-center border border-white/20 group"
        >
          <span className="group-hover:translate-x-1 transition-transform text-xl">→</span>
        </button>
      </nav>

      {/* Modern Indicators */}
      <nav aria-label="Carousel Slide Indicators" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
         <div className="flex gap-3">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? "w-12 bg-gradient-to-r from-primary to-orange-500" : "w-4 bg-white/30"}`}
            />
          ))}
        </div>
      </nav>
    </header>
  );
}