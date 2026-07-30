import React from "react";
import SEO from "../../components/common/SEO";

import StrategicHero from "../../components/sections/framework-and-policy/strategic-agenda/StrategicHero";
import GeopoliticalStrategicGrid from "../../components/sections/framework-and-policy/strategic-agenda/GeopoliticalStrategicGrid";
import Multilateralism from "../../components/sections/framework-and-policy/strategic-agenda/Multilateralism";
import ProsperityAndSustainability from "../../components/sections/framework-and-policy/strategic-agenda/ProsperityAndSustainability";
import TechAndInnovation from "../../components/sections/framework-and-policy/strategic-agenda/TechAndInnovation";
import SecurityAndConnectivity from "../../components/sections/framework-and-policy/strategic-agenda/SecurityAndConnectivity";
import MigrationAndMobility from "../../components/sections/framework-and-policy/strategic-agenda/MigrationAndMobility";

export default function StrategicAgenda() {
  return (
    <>
      <SEO
        title="EU-India Strategic Agenda, Policy Frameworks & Roadmap"
        description="Analyze the bilateral EU-India Strategic Partnership, multi-sector policy frameworks, geopolitical alignments, and long-term economic cooperation goals"
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

      <main className="bg-surface dark:bg-slate-950 min-h-screen">
        <StrategicHero />
        <GeopoliticalStrategicGrid />
        <Multilateralism />
        <ProsperityAndSustainability />
        <TechAndInnovation />
        <SecurityAndConnectivity />
        <MigrationAndMobility />
      </main>
    </>
  );
}