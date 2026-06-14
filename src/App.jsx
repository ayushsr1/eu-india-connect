import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/about-us";
import ContactUs from "./pages/contact-us";
import PrivacyPolicy from "./pages/privacy-policy";
import Legal from "./pages/legal";
import Rules from "./pages/rules";
import Sitemap from "./pages/sitemap";
import FTA2026 from "./pages/home/Fta-2026";
import TradeDataInsights from "./pages/home/TradeData";
import BusinessChambersNetwork from "./pages/home/Chambers";
import PillarDashboard from "./pages/pillars/PillarDashboard";


// Economic Integration
import EUIndiaTrade from "./pages/trade-and-economy/eu-india-trade";
import InvestmentFlows from "./pages/trade-and-economy/investment-flows";
import MarketAccess from "./pages/trade-and-economy/market-access";
import ExploreTradeData from "./pages/trade-and-economy/explore-trade-data";

// framework-and-policy
import PartnershipTimeline from "./pages/framework-and-policy/partnership-timeline";
import PolicyBriefs from "./pages/framework-and-policy/policy-briefs";
import StrategicAgenda from "./pages/framework-and-policy/strategic-agenda";

// Talent Mobility
import TalentMobility from "./pages/talent-and-innovation/talent-and-mobility";
import PremiumCareerCorridor from "./pages/talent-and-innovation/premium-career-corridor";
import IndustrialTechInnovation from "./pages/talent-and-innovation/industrial-tech-innovation";

function EnforceLowercase() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== location.pathname.toLowerCase()) {
      navigate(location.pathname.toLowerCase() + location.search + location.hash, { replace: true });
    }
  }, [location, navigate]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <EnforceLowercase />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/fta-2026" element={<FTA2026 />} />
          <Route path="/tradeData" element={<TradeDataInsights />} />
          <Route path="/chambers" element={<BusinessChambersNetwork />} />

          {/* Economic Integration */}
          <Route path="/trade-and-economy/eu-india-trade" element={<EUIndiaTrade />} />
          <Route path="/trade-and-economy/investment-flows" element={<InvestmentFlows />} />
          <Route path="/trade-and-economy/market-access" element={<MarketAccess />} />
          <Route path="/explore-trade-data" element={<ExploreTradeData />} />

          {/* framework-and-policy */}
          <Route path="/framework-and-policy/strategic-agenda" element={<StrategicAgenda />} />
          <Route path="/framework-and-policy/policy-briefs" element={<PolicyBriefs />} />
          <Route path="/framework-and-policy/partnership-timeline" element={<PartnershipTimeline />} />

          {/* Talent Mobility */}
          <Route path="/talent-and-innovation/talent-and-mobility" element={<TalentMobility />} />
          <Route path="/talent-and-innovation/industrial-tech-innovation" element={<IndustrialTechInnovation />} />
          <Route path="/talent-and-innovation/premium-career-corridor" element={<PremiumCareerCorridor />} />

          {/* Strategic Pillars */}
          <Route path="/pillars/:pillarId" element={<PillarDashboard />} />

          {/* About Us */}
          <Route path="/about-us" element={<AboutUs />} />
          {/* Contact */}
          <Route path="/contact-us" element={<ContactUs />} />

          {/* Legal & Meta */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
