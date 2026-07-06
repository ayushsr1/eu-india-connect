"use client";
import React from "react";
import { Helmet } from "react-helmet-async";

import MarketAccessHero from "../../components/sections/trade-and-economy/market-access/MarketAccessHero";
import StrategicPartnership from "../../components/sections/trade-and-economy/market-access/StrategicPartnership";
import MarketAccessHub from "../../components/sections/trade-and-economy/market-access/MarketAccessHub";
import InnovationAndTech from "../../components/sections/trade-and-economy/market-access/InnovationAndTech";
import EducationAndMobility from "../../components/sections/trade-and-economy/market-access/EducationAndMobility";
import InvestmentAndExport from "../../components/sections/trade-and-economy/market-access/InvestmentAndExport";

export default function MarketAccess() {
  return (
    <>
      <Helmet>
        <title>Market Access & Agreements | EU-India Connect</title>
        <meta
          name="description"
          content="Comprehensive breakdown of EU-India market access, covering goods, services, mobility, innovation, and strategic partnerships."
        />
        <link rel="canonical" href="https://euindiaconnect.com/trade-and-economy/market-access" />
      </Helmet>

      <main className="bg-white min-h-screen">
        <MarketAccessHero />
        <StrategicPartnership />
        <MarketAccessHub />
        <InnovationAndTech />
        <EducationAndMobility />
        <InvestmentAndExport />
      </main>
    </>
  );
}