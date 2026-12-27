// The header has two menus, "Explore" (grouped by what visitors came to do) and "Topics" (the
// briefings, see TOPICS below), and three plain links.
export const HEADER_LINKS = [
  { label: "Services", path: "/services" },
  { label: "News", path: "/news" },
  { label: "Consultants", path: "/consultants" },
];

export const EXPLORE = [
  {
    title: "Find opportunities",
    links: [
      { name: "EU funding and tenders", path: "/misc/eu-funding-and-tenders", desc: "Open calls, soonest deadline first" },
      { name: "The EU–India trade deal", path: "/fta-2026", desc: "What the agreement changes, in plain language" },
      { name: "Trade data", path: "/explore-trade-data", desc: "What each side buys from the other" },
      { name: "Career corridor", path: "/talent-and-innovation/premium-career-corridor", desc: "Routes for Indian talent into Europe" },
    ],
  },
  {
    title: "Avoid costly mistakes",
    links: [
      { name: "Check a company", path: "/tools/company-lookup", desc: "Is it really registered? Ask the official registers" },
      { name: "Import duties", path: "/tools/fta-duty-lookup", desc: "Your rate under the agreement, today and when the cuts finish" },
      { name: "HS code finder", path: "/misc/hs-codes", desc: "Find the customs code for your product" },
      { name: "Check a new contact", path: "/tools/id-request", desc: "Ask a company or person you have not met to prove who they are" },
      { name: "Document date check", path: "/tools/document-timestamp", desc: "Was this file on EBSI's ledger, unchanged, on a given date?" },
    ],
  },
  {
    title: "Get help",
    links: [
      { name: "All services", path: "/services", desc: "Consultants, EBSI checks, translation, markets and more" },
      { name: "Consultants and advisers", path: "/consultants", desc: "Specialists who work between the EU and India" },
      { name: "Business chambers", path: "/chambers", desc: "European chambers and trade offices in India" },
      { name: "Membership", path: "/membership-plans", desc: "Unlimited checks and full downloads" },
      { name: "Contact us", path: "/contact-us", desc: "Write to the team" },
    ],
  },
];

// The full site map. The sitemap page reads from here, so a link renamed here is renamed there.
// Every top-level item has a short intro, then two or three groups of links.
export const MENUS = [
  {
    id: "topics",
    label: "Topics",
    intro: "Briefings on trade, talent and the five pillars of the EU–India partnership.",
    groups: [
      {
        title: "Trade & Economy",
        links: [
          { name: "Overview", path: "/trade-and-economy/eu-india-trade", desc: "The trade relationship and where the deal stands" },
          { name: "Investment", path: "/trade-and-economy/investment-flows", desc: "Who invests where, and in which sectors" },
          { name: "Market Access", path: "/trade-and-economy/market-access", desc: "Tariffs, standards and barriers to entry" },
        ],
      },
      {
        title: "Talent & Innovation",
        links: [
          { name: "Talent & Mobility", path: "/talent-and-innovation/talent-and-mobility", desc: "Visas, the Blue Card and skills recognition" },
          { name: "Premium Career Corridor", path: "/talent-and-innovation/premium-career-corridor", desc: "Senior and technical roles across both markets" },
          { name: "Industrial Tech", path: "/talent-and-innovation/industrial-tech-innovation", desc: "Joint R&D, manufacturing and start-ups" },
        ],
      },
      {
        title: "Strategic Pillars",
        links: [
          { name: "Prosperity & Sustainability", path: "/pillars/sustainability", desc: "Green steel, offshore wind and clean energy" },
          { name: "Technology & Innovation", path: "/pillars/tech", desc: "AI, 6G, quantum and secure digital networks" },
          { name: "Security & Defence", path: "/pillars/security", desc: "Cyber, maritime and critical minerals" },
          { name: "Connectivity & Global", path: "/pillars/global", desc: "Trade corridors and supply chains" },
          { name: "Enabling Factors", path: "/pillars/people", desc: "Migration, visas and academic exchange" },
        ],
      },
    ],
  },
  {
    id: "analysis",
    label: "Analysis",
    intro: "Daily news, signed columns and the policy behind the partnership.",
    groups: [
      {
        title: "Latest",
        links: [
          { name: "News", path: "/news", desc: "Recent news from official sources and established publishers" },
          { name: "Columns", path: "/columns", desc: "Signed analysis by advisers and honorary council members" },
          { name: "Policy briefs", path: "/framework-and-policy/policy-briefs", desc: "Regulation, investment and trade commitments" },
        ],
      },
      {
        title: "Policy",
        links: [
          { name: "FTA 2026", path: "/fta-2026", desc: "Official releases, tariff schedules and downloads" },
          { name: "Strategic agenda", path: "/framework-and-policy/strategic-agenda", desc: "The partnership's policy frameworks and goals" },
          { name: "Partnership timeline", path: "/framework-and-policy/partnership-timeline", desc: "From diplomatic ties in 1962 to the 2026 agreement" },
        ],
      },
    ],
  },
  {
    id: "data",
    label: "Data & tools",
    intro: "Official statistics, codes and registers, searchable in one place.",
    groups: [
      {
        title: "Data",
        links: [
          { name: "Trade data", path: "/explore-trade-data", desc: "Bilateral trade statistics and commodity profiles" },
          { name: "HS code finder", path: "/misc/hs-codes", desc: "EU CN8 and India HS6 codes, with a converter" },
          { name: "EU datasets", path: "/misc/eu-datasets", desc: "EU–India trade datasets from data.europa.eu" },
        ],
      },
      {
        title: "Tools",
        links: [
          { name: "FTA duty lookup", path: "/tools/fta-duty-lookup", desc: "Any product's duty under the negotiated agreement, year by year" },
          { name: "Company lookup", path: "/tools/company-lookup", desc: "Check a VAT number in VIES or an LEI in GLEIF" },
          { name: "Funding & tenders", path: "/misc/eu-funding-and-tenders", desc: "European Commission calls and tenders" },
          { name: "Translate", path: "/translate", desc: "Translation through the Commission's eTranslation" },
          { name: "Live stock markets", path: "/tools/markets", desc: "Quotes and charts for listed companies in Europe and India" },
          { name: "Check a new company or contact", path: "/tools/id-request", desc: "Ask them to prove their company identity, authority to sign or licence, from their EU wallet" },
          { name: "EBSI credential check", path: "/tools/credential-check", desc: "Check a digital credential on the European Blockchain Services Infrastructure" },
          { name: "EBSI identifier lookup", path: "/tools/did-resolver", desc: "Whether an identifier is a trusted issuer, and who accredited it" },
          { name: "Document date check", path: "/tools/document-timestamp", desc: "Whether a file was timestamped on EBSI, and when" },
          { name: "EBSI credential types", path: "/tools/ebsi-credentials", desc: "Every kind of credential registered on EBSI, by what it proves" },
          { name: "Verify an attestation", path: "/verify", desc: "Check that an attestation is genuine and not revoked" },
        ],
      },
    ],
  },
  {
    id: "network",
    label: "Network",
    intro: "Consultants, advisers and chambers who work across the EU and India.",
    groups: [
      {
        title: "People",
        links: [
          { name: "Consultants and advisers", path: "/consultants", desc: "Filter by service, region and sector" },
          { name: "Business chambers", path: "/chambers", desc: "European chambers, trade offices and councils in India" },
        ],
      },
      {
        title: "Membership",
        links: [
          { name: "Membership plans", path: "/membership-plans", desc: "What membership includes and costs" },
          { name: "Member portal", path: "/member-space", desc: "Your requests, attestations and dashboards (sign-in)" },
        ],
      },
    ],
  },
  {
    id: "about",
    label: "About",
    intro: "An independent platform on EU–India trade and the strategic partnership.",
    groups: [
      {
        title: "Organisation",
        links: [
          { name: "About us", path: "/about-us", desc: "Who we are and how we work" },
          { name: "Contact", path: "/contact-us", desc: "Write to the team" },
        ],
      },
      {
        title: "Policies",
        links: [
          { name: "Community rules", path: "/rules" },
          { name: "Legal", path: "/legal" },
          { name: "Privacy policy", path: "/privacy-policy" },
          { name: "Sitemap", path: "/sitemap" },
        ],
      },
    ],
  },
];

// The briefings, for the header's "Topics" menu and the homepage: the topic groups above, then
// analysis and policy.
export const TOPICS = [
  ...MENUS.find((m) => m.id === "topics").groups,
  {
    title: "Analysis & Policy",
    links: [
      { name: "Columns", path: "/columns", desc: "Signed analysis by consultants and council members" },
      { name: "Policy briefs", path: "/framework-and-policy/policy-briefs", desc: "Regulation, investment and trade commitments" },
      { name: "Strategic agenda", path: "/framework-and-policy/strategic-agenda", desc: "The partnership's frameworks and goals" },
      { name: "Partnership timeline", path: "/framework-and-policy/partnership-timeline", desc: "From 1962 to the 2026 agreement" },
    ],
  },
];

export const isExternal = (path) => /^https?:\/\//.test(path);

export const findMenuLink = (path) => {
  for (const menu of MENUS) {
    for (const group of menu.groups) {
      const link = group.links.find((l) => l.path === path);
      if (link) return { menu, link };
    }
  }
  return null;
};
