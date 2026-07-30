"use client";
import React from "react";

import SEO from "../../components/common/SEO";
import MarketAccessHero from "../../components/sections/trade-and-economy/market-access/MarketAccessHero";
import StrategicPartnership from "../../components/sections/trade-and-economy/market-access/StrategicPartnership";
import MarketAccessHub from "../../components/sections/trade-and-economy/market-access/MarketAccessHub";
import InnovationAndTech from "../../components/sections/trade-and-economy/market-access/InnovationAndTech";
import EducationAndMobility from "../../components/sections/trade-and-economy/market-access/EducationAndMobility";
import InvestmentAndExport from "../../components/sections/trade-and-economy/market-access/InvestmentAndExport";

export default function MarketAccess() {
  return (
    <>
      <SEO
        title="EU-India Market Access, Trade Barriers & Regulations"
        description="Navigate import tariffs, compliance standards, and regulatory barriers in India. Access cross-border market entry frameworks for EU enterprise."
        canonical="https://euindiaconnect.com/"
        image="https://euindiaconnect.com/images/social/og-image.webp"
      >
        <link rel="preload" as="image" href="https://euindiaconnect.com/images/social/og-image.webp" fetchpriority="high" />
      </SEO>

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