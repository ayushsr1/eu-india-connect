import { Helmet } from "react-helmet-async";
import ResearchHero from "../../components/sections/talent-and-innovation/research-and-innovation/ResearchHero";
import StrategicDomains from "../../components/sections/talent-and-innovation/research-and-innovation/StrategicDomains";
import TechProtection from "../../components/sections/talent-and-innovation/research-and-innovation/TechProtection";

export default function ResearchInnovation() {
  return (
    <>
      <Helmet>
        <title>Research & Innovation Cooperation | EU-India Connect</title>
        <meta
          name="description"
          content="Analysis of EU-India collaboration in science, technology, and innovation, featuring MSCA, Horizon Europe, and joint research initiatives."
        />
        <meta property="og:title" content="EU-India Research & Innovation" />
        <meta
          property="og:description"
          content="Cooperative frameworks in science and technology between the EU and India."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://euindiaconnect.com/talent-and-innovation/research-and-innovation" />
        <link rel="canonical" href="https://euindiaconnect.com/talent-and-innovation/research-and-innovation" />
      </Helmet>

      <main className="w-full bg-surface dark:bg-slate-950">
        <ResearchHero />
        <StrategicDomains />
        <TechProtection />
      </main>
    </>
  );
}