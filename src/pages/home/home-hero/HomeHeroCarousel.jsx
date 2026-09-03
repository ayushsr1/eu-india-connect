import { useState, useEffect } from "react";
import { heroSlides } from "../../../content/home/home";
import { Link } from "react-router-dom";

export default function HomeHeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const next = () => setCurrent((prev) => (prev + 1) % heroSlides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) {
      next();
    } else if (isRightSwipe) {
      prev();
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  const benefits = [
    { stat: "€4BN", title: "Duties saved yearly", desc: "Annual cost savings for EU exports" },
    { stat: "107.6%", title: "Estimated increase", desc: "Goods exports to India by 2032" },
    { stat: "800K", title: "European Jobs", desc: "Supported by EU-India trade" },
    { stat: "6000+", title: "Beneficiaries", desc: "Erasmus+ students & professionals" },
  ];

  return (
    <header
      className="relative h-[80vh] lg:h-[75vh] min-h-[600px] w-full overflow-hidden bg-slate-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slides */}
      {heroSlides.map((slide, idx) => (
        <figure
          key={idx}
          className={`absolute inset-0 w-full h-full m-0 transition-all duration-1000 ease-out ${
            idx === current ? "opacity-100 scale-100" : "opacity-0 scale-110"
          }`}
        >
          {/* Main Image Layer */}
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-no-repeat animate-fade-in"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              backgroundPosition: idx === 0 ? 'center 30%' : 'center center'
            }} 
          />
          
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
        </figure>
      ))}

      {/* Content Layer */}
      <div className="relative z-10 h-full w-full">
        <div className="section-container h-full flex items-center pt-24 pb-12 md:pt-0 md:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-5 lg:space-y-8 animate-fade-in">
              <div className="inline-block px-4 py-1.5 bg-orange-500/10 text-orange-400 border border-orange-500/20 text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
                {heroSlides[current]?.label || "Exclusive Analysis 2026"}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tighter drop-shadow-2xl">
                {heroSlides[current]?.title.split(' ').map((word, i) => (
                  <span key={i} className={i % 2 === 1 ? "aura-text" : ""}>{word} </span>
                ))}
              </h1>
              <p className="text-lg md:text-xl text-slate-50 max-w-xl leading-relaxed font-medium border-l-4 border-primary pl-4 md:pl-8">
                {heroSlides[current]?.fact}
              </p>

              <div className="pt-2">
                <Link
                  to={heroSlides[current]?.link || "/"}
                  className="aura-btn px-8 py-3.5 md:px-12 md:py-5 text-xs md:text-sm tracking-[0.2em] inline-block"
                >
                  {heroSlides[current]?.ctaText || "Explore Analysis"} →
                </Link>
              </div>

              {/* Mobile-only Contextual Stat Highlight (One Fact) */}
              {benefits[current] && (
                <div className="lg:hidden mt-4 flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl w-full max-w-sm shadow-2xl transition-all duration-500">
                  <div className="text-3xl font-black text-secondary flex-shrink-0">
                    {benefits[current].stat}
                  </div>
                  <div>
                    <div className="font-extrabold text-blue-400 text-sm uppercase tracking-tight">
                      {benefits[current].title}
                    </div>
                    <div className="text-xs text-slate-400 line-clamp-1 mt-1">
                      {benefits[current].desc}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel (Desktop Only) */}
            <aside className="hidden lg:block lg:col-span-5 lg:col-start-8">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
                <div className="text-secondary text-[10px] font-black tracking-[0.2em] mb-10 uppercase">
                  Strategic Impact Metrics
                </div>
                <div className="space-y-6">
                  {benefits.map((b, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrent(i)} 
                      className={`w-full flex gap-6 items-center p-5 rounded-[1.5rem] text-left transition-all duration-300 ${
                        current === i 
                        ? "bg-white/10 ring-1 ring-white/20 shadow-xl translate-x-2" 
                        : "hover:bg-white/5 opacity-50 hover:opacity-100"
                      }`}
                    >
                      <div className={`text-3xl font-black ${current === i ? "text-secondary" : "text-white"}`}>
                        {b.stat}
                      </div>
                      <div>
                        <div className={`font-black text-sm sm:text-base uppercase tracking-tight transition-colors ${current === i ? "text-blue-800 drop-shadow-sm" : "text-blue-800 hover:text-blue-800"}`}>
                          {b.title}
                        </div>
                        <div className="text-sm text-blue-50 font-normal mt-1">{b.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Navigation Controls - Screen Edges (Visible on all screens with responsive sizing) */}
      <div className="flex absolute inset-y-0 left-2 md:left-6 z-20 items-center">
        <button 
          onClick={prev} 
          aria-label="Previous slide"
          className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-slate-900/40 md:bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-aura-gradient hover:border-transparent transition-all flex items-center justify-center group shadow-2xl active:scale-90 md:active:scale-100"
        >
          <span className="group-hover:-translate-x-1 transition-transform text-lg md:text-2xl">←</span>
        </button>
      </div>

      <div className="flex absolute inset-y-0 right-2 md:right-6 z-20 items-center">
        <button 
          onClick={next} 
          aria-label="Next slide"
          className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-slate-900/40 md:bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-aura-gradient hover:border-transparent transition-all flex items-center justify-center group shadow-2xl active:scale-90 md:active:scale-100"
        >
          <span className="group-hover:translate-x-1 transition-transform text-lg md:text-2xl">→</span>
        </button>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-secondary" : "w-3.5 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </header>
  );
}