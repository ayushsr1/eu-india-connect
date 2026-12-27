import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import { AuthProvider } from "../src/components/auth/AuthContext";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Legal from "./pages/Legal";
import Rules from "./pages/Rules";
import Sitemap from "./pages/Sitemap";
import Services from "./pages/Services";
import FTA2026 from "./pages/home/Fta2026";
import TradeDataInsights from "./pages/home/TradeData";
import BusinessChambersNetwork from "./pages/home/Chambers";
import PillarDashboard from "./pages/pillars/PillarDashboard";
import ConsultantsDirectory from "./pages/consultants/ConsultantsDirectory";
import ConsultantProfile from "./pages/consultants/ConsultantProfile";
import PartnerRegistration from "./pages/consultants/PartnerRegistration";
import ColumnsIndex from "./pages/columns/ColumnsIndex";
import ColumnArticle from "./pages/columns/ColumnArticle";
import NewsIndex from "./pages/news/NewsIndex";
import CompanyLookup from "./pages/tools/CompanyLookup";
import FtaDutyLookup from "./pages/tools/FtaDutyLookup";
import Verify from "./pages/tools/Verify";
import Attestations from "./components/member-space/Attestations";

// Economic Integration
import EUIndiaTrade from "./pages/trade-and-economy/EUIndiaTrade";
import InvestmentFlows from "./pages/trade-and-economy/InvestmentFlows";
import MarketAccess from "./pages/trade-and-economy/MarketAccess";

import ExploreTradeData from "./pages/trade-and-economy/ExploreTradeData";

// framework-and-policy
import PartnershipTimeline from "./pages/framework-and-policy/PartnershipTimeline";
import PolicyBriefs from "./pages/framework-and-policy/PolicyBriefs";
import StrategicAgenda from "./pages/framework-and-policy/StrategicAgenda";

// Talent Mobility
import TalentMobility from "./pages/talent-and-innovation/TalentMobility";
import PremiumCareerCorridor from "./pages/talent-and-innovation/PremiumCareerCorridor";
import IndustrialTechInnovation from "./pages/talent-and-innovation/IndustrialTechInnovation";

import EUFundingTenders from "./pages/misc/EUFundingTenders";
import EUCultureAndHeritage from "./pages/misc/EUCultureAndHeritage";
import HSCodeFinder from "./pages/misc/HSCodeFinder";
import EUDatasets from "./pages/misc/EUDatasets";
import EurostatTeaser from "./pages/misc/EurostatTeaser";

import Auth from "./pages/home/Auth"
import CredentialVerifier from "./components/member-space/CredentialVerifier";
import ResolveDid from "./components/member-space/ResolveDid";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import MembershipPlans from "./pages/home/MembershipPlans";
import MemberSpace from "./components/member-space/MemberSpace";
import CredentialRequester from "./components/member-space/CredentialRequester";
import VerifySession from "./components/member-space/candidate-screen/VerifySession";
import NotificationWrapper from "./components/member-space/NotificationWrapper";
import MarketDashboard from "./components/member-space/MarketDashboard";
import Translate from "./components/member-space/Translate";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>    
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/fta-2026" element={<FTA2026 />} />
          <Route path="/tradedata" element={<TradeDataInsights />} />
          <Route path="/chambers" element={<BusinessChambersNetwork />} />
          <Route path="/consultants" element={<ConsultantsDirectory />} />
          <Route path="/consultants/register" element={<PartnerRegistration />} />
          <Route path="/consultants/:slug" element={<ConsultantProfile />} />
          <Route path="/columns" element={<ColumnsIndex />} />
          <Route path="/columns/:slug" element={<ColumnArticle />} />
          <Route path="/news" element={<NewsIndex />} />
          <Route path="/tools/company-lookup" element={<CompanyLookup />} />
          <Route path="/tools/fta-duty-lookup" element={<FtaDutyLookup />} />
          <Route path="/tools/credential-check" element={<CredentialVerifier />} />
          <Route path="/tools/did-resolver" element={<ResolveDid />} />
          <Route path="/tools/id-request" element={<CredentialRequester />} />
          <Route path="/tools/markets" element={<MarketDashboard />} />
          <Route path="/services" element={<Services />} />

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

          {/* Misc */}
          <Route path="/misc/european-culture-and-heritage" element={<EUCultureAndHeritage />} />
          <Route path="/misc/hs-codes" element={<HSCodeFinder />} />
          <Route path="/misc/eu-funding-and-tenders" element={<EUFundingTenders />} />
          <Route path="/misc/eu-datasets" element={<EUDatasets />} />
          <Route path="/misc/eu-stats" element={<EurostatTeaser />} />

          <Route path="/auth" element={<Auth />} />
          <Route path="/membership-plans" element={<MembershipPlans />} />
          <Route path="/member-space" element={<ProtectedRoute><NotificationWrapper><MemberSpace /></NotificationWrapper></ProtectedRoute>} />
          {/* Main Verifier Page */}
          <Route 
            path="/member-space/credential-verifier" 
            element={
              <ProtectedRoute>
                <NotificationWrapper>
                  <CredentialVerifier />
                </NotificationWrapper>
              </ProtectedRoute>
            } 
          />

          {/* The person asked opens this without an account; older links used the member-space path. */}
          <Route path="/share-credential/:sessionId" element={<VerifySession />} />
          <Route path="/member-space/candidate-screen/verify-session/:sessionId" element={<VerifySession />} />

          {/* Validation Sub-Page */}
          <Route 
            path="/member-space/request-credential" 
            element={
              <ProtectedRoute>
                <NotificationWrapper>
                  <CredentialRequester />
                </NotificationWrapper>
              </ProtectedRoute>
            } 
          />

          {/* Resolution Sub-Page */}
          <Route 
            path="/member-space/did-resolver" 
            element={
              <ProtectedRoute>
                <NotificationWrapper>
                  <ResolveDid />
                </NotificationWrapper>
              </ProtectedRoute>
            } 
          />

          {/* Market Dashboard (Paid Members) */}
          <Route 
            path="/member-space/market-dashboard" 
            element={
              <ProtectedRoute>
                <NotificationWrapper>
                  <MarketDashboard />
                </NotificationWrapper>
              </ProtectedRoute>
            } 
          />

          <Route path="/member-space/translate" element={<Translate />} />
          <Route path="/member-space/attestations" element={<ProtectedRoute><Attestations /></ProtectedRoute>} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/verify/:id" element={<Verify />} />

          {/* About Us */}
          <Route path="/about-us" element={<AboutUs />} />
          {/* Contact */}
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/translate" element={<Translate />} />

          {/* Legal & Meta */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}