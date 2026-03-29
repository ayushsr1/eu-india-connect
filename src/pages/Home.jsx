import HeroCarousel from "../pages/home/home-hero/HomeHeroCarousel";
//  import Articles from "../HomeArticles";
//  import FeaturedAnalysis from "../FeaturedAnalysis";
//  import SignalsGrid from "../SignalsGrid";
import AudienceSelector from "../pages/home/AudienceSelector";
import ImpactSnapshot from "../pages/home/ImpactSnapshot";
import InteractiveDashboard from "../pages/home/InteractiveDashboard";

export default function () {
  return (
    <div className="space-y-2 md:space-y-4">
      <HeroCarousel />
      <AudienceSelector />
      <InteractiveDashboard/>
      <ImpactSnapshot />
      {/* <FeaturedAnalysis />
      <SignalsGrid /> */}
      {/* <Articles /> */}

    </div>
  );
}

