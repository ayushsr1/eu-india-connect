import HeroCarousel from "../pages/home/home-hero/HomeHeroCarousel";
import AudienceSelector from "../pages/home/AudienceSelector";
import ImpactSnapshot from "../pages/home/ImpactSnapshot";
import InteractiveDashboard from "../pages/home/InteractiveDashboard";

export default function Home() {
  return (
    // 1. Remove all padding from this main wrapper
    <div className="flex flex-col w-full">
      
      {/* 2. Hero Section: MUST be outside the container */}
      <section className="w-full border-none p-0 m-0">
        <HeroCarousel />
      </section>

      {/* 3. Content Sections: This is where the container starts */}
      <div className="container mx-auto px-4 md:px-6 lg:px-8 mt-16 md:mt-24 space-y-24 mb-24">
        <section id="audience">
          <AudienceSelector />
        </section>
        
        <section id="dashboard">
          <InteractiveDashboard />
        </section>

        <section id="impact">
          <ImpactSnapshot />
        </section>

        {/* ... rest of your sections */}
      </div>
    </div>
  );
}