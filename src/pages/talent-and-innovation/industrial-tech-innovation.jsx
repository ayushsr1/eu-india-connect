import { Helmet } from "react-helmet-async";
import IndustrialTechHero from "../../components/sections/talent-and-innovation/industrial-tech-innovation/IndustrialTechHero";
import StrategicDomains from "../../components/sections/talent-and-innovation/industrial-tech-innovation/StrategicDomains";
import BilateralRDShowcase from "../../components/sections/talent-and-innovation/industrial-tech-innovation/BilateralRDShowcase";
import TechProtection from "../../components/sections/talent-and-innovation/industrial-tech-innovation/TechProtection";

export default function IndustrialTechInnovation() {
  return (
    <>
      <Helmet>
        <title>Industrial Tech & Innovation | EU-India Connect</title>
        <meta
          name="description"
          content="Analysis of EU-India collaboration in science, industrial technology, and innovation, featuring MSCA, Horizon Europe, and joint research initiatives."
        />
        <meta property="og:title" content="EU-India Industrial Tech & Innovation" />
        <meta
          property="og:description"
          content="Cooperative frameworks in science and technology between the EU and India."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/industrial-tech-innovation" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/industrial-tech-innovation" />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">
        <IndustrialTechHero />
        <StrategicDomains />
        <BilateralRDShowcase />
        <TechProtection />
      </main>
    </>
  );
}