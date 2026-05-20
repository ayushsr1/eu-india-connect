"use client";
import React from "react";
import { Helmet } from "react-helmet-async";

import MarketAccessHero from "../../components/sections/trade-and-economy/market-access/MarketAccessHero";
import StrategicPartnership from "../../components/sections/trade-and-economy/market-access/StrategicPartnership";
import GoodsMarketAccess from "../../components/sections/trade-and-economy/market-access/GoodsMarketAccess";
import ServicesMarketAccess from "../../components/sections/trade-and-economy/market-access/ServicesMarketAccess";
import TradeAgreements from "../../components/sections/trade-and-economy/market-access/TradeAgreements";
import InnovationAndTech from "../../components/sections/trade-and-economy/market-access/InnovationAndTech";
import EducationAndMobility from "../../components/sections/trade-and-economy/market-access/EducationAndMobility";
import InvestmentAndExport from "../../components/sections/trade-and-economy/market-access/InvestmentAndExport";

export default function MarketAccess() {
  return (
    <>
      <Helmet>
        <title>Market Access & Agreements | EU-India Forum</title>
        <meta
          name="description"
          content="Comprehensive breakdown of EU-India market access, covering goods, services, mobility, innovation, and strategic partnerships."
        />
      </Helmet>

      <main className="bg-white min-h-screen">
        <MarketAccessHero />
        <StrategicPartnership />
        <GoodsMarketAccess />
        <ServicesMarketAccess />
        <TradeAgreements />
        <InnovationAndTech />
        <EducationAndMobility />
        <InvestmentAndExport />
      </main>
    </>
  );
}