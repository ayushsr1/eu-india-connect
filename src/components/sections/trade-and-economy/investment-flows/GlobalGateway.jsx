import { useState, useRef, useEffect } from "react";
import { globalGateway } from "../../../../content/trade-and-economy/investment-flows/globalGateway";
import { Rocket, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GlobalGateway() {
  const [activeTab, setActiveTab] = useState(0);
  const active = globalGateway.corridors[activeTab];
  
  const tabsRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [userHasScrolled, setUserHasScrolled] = useState(false);

  const checkScroll = () => {
    if (tabsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = tabsRef.current;
      setCanScrollLeft(scrollLeft > 2);
      setCanScrollRight(scrollWidth - scrollLeft - clientWidth > 2);
      
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll > 0) {
        setScrollProgress((scrollLeft / maxScroll) * 100);
      } else {
        setScrollProgress(0);
      }

      if (scrollLeft > 10) {
        setUserHasScrolled(true);
      }
    }
  };

  useEffect(() => {
    checkScroll();
    // Run again after a tiny delay in case layout finishes rendering
    const timer = setTimeout(checkScroll, 100);
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  useEffect(() => {
    if (tabsRef.current) {
      const tabContainer = tabsRef.current;
      const activeTabEl = tabContainer.children[activeTab];
      if (activeTabEl) {
        const containerWidth = tabContainer.clientWidth;
        const tabWidth = activeTabEl.clientWidth;
        const tabLeft = activeTabEl.offsetLeft;
        const scrollTarget = tabLeft - (containerWidth / 2) + (tabWidth / 2);
        tabContainer.scrollTo({
          left: scrollTarget,
          behavior: 'smooth'
        });
      }
    }
    const timer = setTimeout(checkScroll, 300);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleScrollClick = (direction) => {
    if (tabsRef.current) {
      const offset = direction === "left" ? -200 : 200;
      tabsRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full h-full">
      {/* Global Gateway Interactive Corridors */}
      <div>
         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-10">
          <div className="flex items-center gap-3">
            <Rocket className="text-secondary" size={32} />
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Global Gateway Initiatives
            </h2>
          </div>
          {canScrollRight && !userHasScrolled && (
            <div className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/50 px-3 py-1.5 rounded-full animate-pulse flex items-center gap-1.5 xl:hidden select-none shadow-sm">
              <span>Swipe to explore corridors</span>
              <span className="text-sm">➔</span>
            </div>
          )}
        </div>
        
        <div className="bg-white dark:bg-slate-900 border border-border rounded-2xl shadow-lg overflow-hidden">
          {/* Tabs Container */}
          <div className="relative border-b border-border bg-slate-50/50 dark:bg-slate-800/20">
            {/* Left Fade Overlay */}
            <div className={`absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent pointer-events-none z-10 transition-opacity duration-300 ${
              canScrollLeft ? "opacity-100" : "opacity-0"
            }`} />

            {/* Right Fade Overlay */}
            <div className={`absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent pointer-events-none z-10 transition-opacity duration-300 ${
              canScrollRight ? "opacity-100" : "opacity-0"
            }`} />

            {/* Left Chevron Button */}
            <button
              onClick={() => handleScrollClick("left")}
              aria-label="Scroll tabs left"
              className={`absolute left-0 top-0 bottom-0 z-20 flex items-center justify-center w-12 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-300 ${
                canScrollLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="p-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow">
                <ChevronLeft size={16} />
              </div>
            </button>

            {/* Right Chevron Button */}
            <button
              onClick={() => handleScrollClick("right")}
              aria-label="Scroll tabs right"
              className={`absolute right-0 top-0 bottom-0 z-20 flex items-center justify-center w-12 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-300 ${
                canScrollRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="p-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow">
                <ChevronRight size={16} />
              </div>
            </button>

            {/* Tabs List */}
            <div
              ref={tabsRef}
              onScroll={checkScroll}
              className="flex overflow-x-auto scrollbar-hide py-0.5"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              {globalGateway.corridors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`whitespace-nowrap px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === i 
                      ? "border-primary text-primary bg-white dark:bg-slate-900 z-10" 
                      : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {c.tab}
                </button>
              ))}
            </div>

            {/* Scroll Progress Bar (Mobile/Tablet only) - Thicker for better visibility */}
            <div className="h-[4px] w-full bg-slate-200/60 dark:bg-slate-800/40 lg:hidden absolute bottom-0 left-0 right-0 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-150 rounded-r-full"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-4 xs:p-6 sm:p-8 md:p-12 grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div className="min-w-0">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">{active.title}</h3>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 font-medium leading-relaxed">
                {active.desc}
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {active.pills.map((p, i) => (
                  <span key={i} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 py-1.5 sm:px-4 sm:py-2 bg-secondary/10 text-secondary rounded-lg">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 xs:gap-4 sm:gap-6 w-full">
              {active.metrics.map((m, i) => (
                <div key={i} className="bg-surface dark:bg-slate-950 p-4 xs:p-5 sm:p-6 rounded-2xl border border-border hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 min-w-0 flex flex-col justify-center">
                  <div className="font-extrabold text-2xl xs:text-3xl sm:text-4xl text-primary mb-1.5 break-words leading-none">{m.n}</div>
                  <div className="text-[10px] xs:text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 leading-snug break-words">{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}