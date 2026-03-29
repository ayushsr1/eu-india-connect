import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import FTA2026 from "./pages/home/fta-2026";
import PartnershipsTimeline from "./pages/home/partnershipTimeline";
import TradeDataInsights from "./pages/home/tradeData";
import BusinessChambersNetwork from "./pages/home/chambers";

// Economic Integration
import EUIndiaTrade from "./pages/trade-and-economy/eu-india-trade";
import InvestmentFlows from "./pages/trade-and-economy/investment-flows";
import MarketAccess from "./pages/trade-and-economy/market-access";

// framework-and-policy
import PartnershipTimeline  from "./pages/framework-and-policy/partnership-timeline";
import PolicyBriefs  from "./pages/framework-and-policy/policy-briefs";
import StrategicAgenda from "./pages/framework-and-policy/strategic-agenda";

// Talent Mobility
import GlobalMobility  from "./pages/talent-and-innovation/global-mobility";
import PeopleToPeople from "./pages/talent-and-innovation/people-to-people";
import ResearchAndInnovation from "./pages/talent-and-innovation/research-and-innovation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/fta-2026" element={<FTA2026 />} />     
          <Route path="/partnershipTimeline" element={<PartnershipsTimeline />} />  
          <Route path="/tradeData" element={<TradeDataInsights />} />     
          <Route path="/chambers" element={<BusinessChambersNetwork />} />
          
          {/* Economic Integration */}
          <Route path="/trade-and-economy/eu-india-trade" element={<EUIndiaTrade />} />
          <Route path="/trade-and-economy/investment-flows" element={<InvestmentFlows />} />
          <Route path="/trade-and-economy/market-access" element={<MarketAccess />} />
 
          {/* framework-and-policy */}
          <Route path="/framework-and-policy/partnership-timeline" element={<PartnershipTimeline />} />
          <Route path="/framework-and-policy/policy-briefs" element={<PolicyBriefs />} />
          <Route path="/framework-and-policy/strategic-agenda" element={<StrategicAgenda />} />
 
          {/* Talent Mobility */}
          <Route path="/talent-and-innovation/global-mobility" element={<GlobalMobility />} />
          <Route path="/talent-and-innovation/research-and-innovation" element={<ResearchAndInnovation />} />
          <Route path="/talent-and-innovation/people-to-people" element={<PeopleToPeople />} />

          {/* About Us */}
          <Route path="/About-Us" element={<AboutUs />} />
          {/* Contact */}
          <Route path="/Contact-Us" element={<ContactUs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
