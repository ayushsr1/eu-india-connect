import React from "react";
import { Helmet } from "react-helmet-async";

import StrategicHero from "../../components/sections/framework-and-policy/strategic-agenda/StrategicHero";
import GeopoliticalStrategicGrid from "../../components/sections/framework-and-policy/strategic-agenda/GeopoliticalStrategicGrid";
import ImplementationFramework from "../../components/sections/framework-and-policy/strategic-agenda/ImplementationFramework";
import Multilateralism from "../../components/sections/framework-and-policy/strategic-agenda/Multilateralism";
import ProsperityAndSustainability from "../../components/sections/framework-and-policy/strategic-agenda/ProsperityAndSustainability";
import TechAndInnovation from "../../components/sections/framework-and-policy/strategic-agenda/TechAndInnovation";
import SecurityAndConnectivity from "../../components/sections/framework-and-policy/strategic-agenda/SecurityAndConnectivity";
import MigrationAndMobility from "../../components/sections/framework-and-policy/strategic-agenda/MigrationAndMobility";

export default function StrategicAgenda() {
  return (
    <>
      <Helmet>
        <title>EU–India Strategic Agenda | Connectivity, Innovation & Growth</title>
        <meta
          name="description"
          content="Explore the EU–India Strategic Agenda covering prosperity, technology innovation, connectivity, and long-term policy cooperation."
        />
        <link
          rel="canonical"
          href="https://euindiaconnect.com/framework-and-policy/strategic-agenda"
        />
        <meta property="og:title" content="EU–India Strategic Agenda" />
        <meta
          property="og:description"
          content="Insights into EU–India cooperation on innovation, connectivity, and strategic growth."
        />
      </Helmet>

      <main className="bg-surface dark:bg-slate-950 min-h-screen">
        <StrategicHero />
        <GeopoliticalStrategicGrid />
        <Multilateralism />
        <ProsperityAndSustainability />
        <TechAndInnovation />
        <SecurityAndConnectivity />
        <MigrationAndMobility />
        <ImplementationFramework />
      </main>
    </>
  );
}