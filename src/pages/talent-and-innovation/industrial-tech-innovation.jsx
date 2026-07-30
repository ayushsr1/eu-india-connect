import SEO from "../../components/common/SEO";
import IndustrialTechHero from "../../components/sections/talent-and-innovation/industrial-tech-innovation/IndustrialTechHero";
import StrategicDomains from "../../components/sections/talent-and-innovation/industrial-tech-innovation/StrategicDomains";
import BilateralRDShowcase from "../../components/sections/talent-and-innovation/industrial-tech-innovation/BilateralRDShowcase";
import TechProtection from "../../components/sections/talent-and-innovation/industrial-tech-innovation/TechProtection";

export default function IndustrialTechInnovation() {
  return (
    <>
      <SEO
        title="EU-India Industrial Tech Innovation & Joint R&D Hub"
        description="Accelerate Industry 4.0 partnerships. Track EU-India joint research initiatives, manufacturing technology corridors, and tech startup venture scaling"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

      <main className="w-full bg-surface dark:bg-slate-950">
        <IndustrialTechHero />
        <StrategicDomains />
        <BilateralRDShowcase />
        <TechProtection />
      </main>
    </>
  );
}wwwwwwwwwwwwwwwwwwwwwww