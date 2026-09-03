import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const SITEMAP_LINKS = [
  {
    category: "Main",
    links: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about-us" },
      { name: "Contact Us", path: "/contact-us" },
    ]
  },
  {
    category: "Trade & Economy",
    links: [
      { name: "EU-India Trade", path: "/trade-and-economy/eu-india-trade" },
      { name: "Investment Flows", path: "/trade-and-economy/investment-flows" },
      { name: "Market Access", path: "/trade-and-economy/market-access" },
      { name: "Explore Trade Data", path: "/explore-trade-data" },
      { name: "Trade Data Insights", path: "/tradedata" },
      { name: "FTA 2026 Roadmap", path: "/fta-2026" },
      { name: "Business Chambers Network", path: "/chambers" },
    ]
  },
  {
    category: "Framework & Policy",
    links: [
      { name: "Strategic Agenda", path: "/framework-and-policy/strategic-agenda" },
      { name: "Policy Briefs", path: "/framework-and-policy/policy-briefs" },
      { name: "Partnership Timeline", path: "/framework-and-policy/partnership-timeline" },
    ]
  },
  {
    category: "Talent & Innovation",
    links: [
      { name: "Talent & Mobility", path: "/talent-and-innovation/talent-and-mobility" },
      { name: "Industrial Tech & Innovation", path: "/talent-and-innovation/industrial-tech-innovation" },
      { name: "Premium Career Corridor", path: "/talent-and-innovation/premium-career-corridor" },
      { name: "EU Funding & Tenders", path: "/eu-funding-and-tenders" },
    ]
  },
  {
    category: "Strategic Pillars",
    links: [
      { name: "Prosperity and Sustainability", path: "/pillars/sustainability" },
      { name: "Technology and Innovation", path: "/pillars/tech" },
      { name: "Security and Defence", path: "/pillars/security" },
      { name: "Connectivity and Global issues", path: "/pillars/global" },
      { name: "Enabling Factors", path: "/pillars/people" },
    ]
  },
  {
    category: "Legal & Meta",
    links: [
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Legal", path: "/legal" },
      { name: "Rules", path: "/rules" },
      { name: "Sitemap", path: "/sitemap" },
    ]
  }
];

export default function Sitemap() {
  return (
    <>
      <Helmet>
        <title>Sitemap | EU-India Connect</title>
        <meta name="description" content="Sitemap and directory for EU-India Connect." />
        <link rel="canonical" href="https://euindiaconnect.com/sitemap" />
      </Helmet>

      <div className="flex flex-col w-full overflow-hidden">
        <section className="section bg-surface border-b border-border">
          <div className="section-container">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Sitemap
            </h1>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              A complete overview of all pages available on EU-India Connect.
            </p>
          </div>
        </section>

        <section className="section bg-white">
          <div className="section-container max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {SITEMAP_LINKS.map((section, idx) => (
                <div key={idx} className="space-y-4">
                  <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">
                    {section.category}
                  </h2>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIdx) => (
                      <li key={linkIdx}>
                        <Link 
                          to={link.path}
                          className="text-lg text-slate-600 font-medium hover:text-blue-600 transition-colors flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500/50"></span>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
