import carousel1 from "../../assets/images/carousel_1.webp";
import carousel2 from "../../assets/images/carousel_2.webp";
import carousel3 from "../../assets/images/carousel_3.webp";
import carousel4 from "../../assets/images/carousel_4.webp";

/* LEAD: featured items, shown as the homepage carousel */

export const heroSlides = [
  {
    image: carousel1,
    label: "Trade agreement",
    title: "The EU and India conclude their free trade agreement",
    fact: "Negotiations concluded on 27 January 2026. Both sides call it the largest trade deal either has made.",
    ctaText: "Read the briefing",
    link: "/fta-2026",
  },
  {
    image: carousel2,
    label: "Trade",
    title: "Bilateral trade has doubled in a decade",
    fact: "$136 billion in bilateral trade in 2024–25. The EU is one of India's largest trading partners.",
    ctaText: "Explore the trade data",
    link: "/explore-trade-data",
  },
  {
    image: carousel3,
    label: "Strategy",
    title: "A rules-based partnership between two large democracies",
    fact: "Together a quarter of the world's population and GDP: 2 billion people and a $24 trillion market.",
    ctaText: "Read the strategic agenda",
    link: "/framework-and-policy/strategic-agenda",
  },
  {
    image: carousel4,
    label: "Talent and mobility",
    title: "Indian professionals lead EU Blue Card grants",
    fact: "1 million Schengen visas were issued to Indian citizens in 2024, and Indians receive more EU Blue Cards than any other nationality.",
    ctaText: "Read about the career corridor",
    link: "/talent-and-innovation/premium-career-corridor",
  },
];

/* LATEST WORK. Add `date` (YYYY-MM-DD) and `authors` (array of names) when a piece has them. */

export const featuredWork = [
  {
    programme: "Trade and economy",
    format: "Briefing",
    title: "What the EU–India free trade agreement contains",
    summary: "Official releases, tariff schedules, sustainability commitments and the documents behind the 2026 agreement.",
    link: "/fta-2026",
  },
  {
    programme: "Trade and economy",
    format: "Briefing",
    title: "Market access: tariffs, customs and standards",
    summary: "Import tariffs, compliance standards and regulatory barriers facing European companies entering India.",
    link: "/trade-and-economy/market-access",
  },
  {
    programme: "Trade and economy",
    format: "Analysis",
    title: "Where European investment in India goes",
    summary: "EU investment stock in India, the member states behind it and the sectors growing under the agreement.",
    link: "/trade-and-economy/investment-flows",
  },
  {
    programme: "Framework and policy",
    format: "Analysis",
    title: "The EU–India strategic agenda",
    summary: "The policy frameworks, geopolitical alignment and long-term cooperation goals of the partnership.",
    link: "/framework-and-policy/strategic-agenda",
  },
  {
    programme: "Framework and policy",
    format: "Policy briefs",
    title: "Commitments, climate finance and digital trade rules",
    summary: "Briefs on regulatory frameworks, EIB climate investment, digital commerce and bilateral commitments.",
    link: "/framework-and-policy/policy-briefs",
  },
  {
    programme: "Talent and innovation",
    format: "Briefing",
    title: "Legal pathways for professionals moving between India and Europe",
    summary: "The mobility framework, skills benchmarking, Blue Card rules and how talent moves in both directions.",
    link: "/talent-and-innovation/talent-and-mobility",
  },
];

export const programmes = [
  { name: "Trade and economy", link: "/trade-and-economy/eu-india-trade" },
  { name: "Framework and policy", link: "/framework-and-policy/strategic-agenda" },
  { name: "Talent and innovation", link: "/talent-and-innovation/industrial-tech-innovation" },
  { name: "Prosperity and sustainability", link: "/pillars/sustainability" },
  { name: "Technology", link: "/pillars/tech" },
  { name: "Security and defence", link: "/pillars/security" },
  { name: "Connectivity", link: "/pillars/global" },
  { name: "Partnership timeline", link: "/framework-and-policy/partnership-timeline" },
];

/* DATA AND TOOLS */

export const dataTools = [
  {
    title: "Trade data explorer",
    summary: "EU–India goods trade since 2014, with imports, exports and balance by year.",
    link: "/explore-trade-data",
  },
  {
    title: "HS code finder 2026",
    summary: "Search 15,000+ EU CN codes and convert CN8 to India's HS6.",
    link: "/misc/hs-codes",
  },
  {
    title: "EU funding and tenders",
    summary: "Live search of European Commission funding calls and tenders.",
    link: "/misc/eu-funding-and-tenders",
  },
  {
    title: "Company register lookup",
    summary: "Look up a European VAT number in VIES or an LEI in GLEIF, and save a signed record anyone can verify.",
    link: "/tools/company-lookup",
  },
  {
    title: "Official EU datasets",
    summary: "Eurostat and EU open-data sources on trade, investment and the economy.",
    link: "/misc/eu-datasets",
  },
  {
    title: "Business chambers",
    summary: "European chambers of commerce, trade offices and business councils active in India.",
    link: "/chambers",
  },
];

/* EVENTS. Sections render only when there are entries.
   { title, date: "YYYY-MM-DD", place, format: "Roundtable" | "Webinar" | ..., link } */
export const events = [];

/* PARTNERS. { name, logo (imported image), link } */
export const partners = [];
