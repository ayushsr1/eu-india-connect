import { CONSULTANTS } from "./consultants/consultants";

// One place that lists what the site contains. Used by the search palette.
// Keep entries factual: a title, where it lives, and words people might type.
const PAGES = [
  { title: "EU–India trade overview", path: "/trade-and-economy/eu-india-trade", group: "Trade", keywords: "tariffs exports imports goods services supply chains" },
  { title: "Investment flows", path: "/trade-and-economy/investment-flows", group: "Trade", keywords: "fdi capital invest global gateway" },
  { title: "Market access", path: "/trade-and-economy/market-access", group: "Trade", keywords: "sme customs standards entry" },
  { title: "Explore trade data", path: "/explore-trade-data", group: "Trade", keywords: "statistics eurostat figures charts" },
  { title: "EU–India FTA 2026", path: "/fta-2026", group: "Trade", keywords: "free trade agreement deal concluded" },
  { title: "Business chambers network", path: "/chambers", group: "Network", keywords: "chamber commerce associations" },
  { title: "Strategic agenda", path: "/framework-and-policy/strategic-agenda", group: "Policy", keywords: "geopolitics security connectivity" },
  { title: "Policy briefs", path: "/framework-and-policy/policy-briefs", group: "Policy", keywords: "commitments progress matrix" },
  { title: "Partnership timeline", path: "/framework-and-policy/partnership-timeline", group: "Policy", keywords: "history milestones" },
  { title: "Talent & mobility", path: "/talent-and-innovation/talent-and-mobility", group: "Talent", keywords: "visa schengen blue card students researchers msca erasmus" },
  { title: "Premium career corridor", path: "/talent-and-innovation/premium-career-corridor", group: "Talent", keywords: "jobs careers professionals" },
  { title: "Industrial tech & innovation", path: "/talent-and-innovation/industrial-tech-innovation", group: "Talent", keywords: "r&d technology protection ip" },
  { title: "EU funding & tenders", path: "/misc/eu-funding-and-tenders", group: "Tools", keywords: "grants horizon calls procurement" },
  { title: "HS code finder", path: "/misc/hs-codes", group: "Tools", keywords: "tariff classification customs" },
  { title: "FTA duty lookup", path: "/tools/fta-duty-lookup", group: "Tools", keywords: "tariff schedule duty rate staging quota free trade agreement customs" },
  { title: "EU datasets", path: "/misc/eu-datasets", group: "Tools", keywords: "open data" },
  { title: "Translation tool", path: "/translate", group: "Tools", keywords: "etranslation languages" },
  { title: "Services", path: "/services", group: "Tools", keywords: "free services advisers partners ebsi translation markets company check one stop" },
  { title: "Live stock markets", path: "/tools/markets", group: "Tools", keywords: "stocks shares prices quotes nse bse dax listed companies equity" },
  { title: "Check a new company or contact", path: "/tools/id-request", group: "Tools", keywords: "verify supplier buyer agent unknown company person organisation lpid legal person power of attorney signatory customs representative professional licence wallet eudi business wallet ebsi request credential kyb kyc due diligence identity" },
  { title: "Document date check", path: "/tools/document-timestamp", group: "Tools", keywords: "ebsi timestamp proof of existence document file hash sha-256 date notarise ledger blockchain" },
  { title: "EBSI credential types", path: "/tools/ebsi-credentials", group: "Tools", keywords: "ebsi trusted schemas registry credential types what can be verified diploma licence power of attorney" },
  { title: "EBSI credential check", path: "/tools/credential-check", group: "Tools", keywords: "ebsi verifiable credential presentation jwt blockchain verify" },
  { title: "EBSI identifier lookup", path: "/tools/did-resolver", group: "Tools", keywords: "ebsi did resolve identifier did:ebsi did:key trusted issuer accreditation accredited registry" },
  { title: "List your practice", path: "/consultants/register", group: "Network", keywords: "register partner adviser consultant join free profile become a partner" },
  { title: "Consultants", path: "/consultants", group: "Network", keywords: "advisers advisors experts services regions directory" },
  { title: "News", path: "/news", group: "Analysis", keywords: "news latest updates daily eu india fta" },
  { title: "Columns", path: "/columns", group: "Analysis", keywords: "columns opinion analysis interview writing advisers council" },
  { title: "Membership plans", path: "/membership-plans", group: "Account", keywords: "join member pricing" },
  { title: "About us", path: "/about-us", group: "About", keywords: "team mission dialektika" },
  { title: "Contact us", path: "/contact-us", group: "About", keywords: "email message reach" },
];

export function buildSiteIndex() {
  const people = CONSULTANTS.map((c) => ({
    title: c.isPlaceholder ? `${c.headline} (sample profile)` : c.name,
    path: `/consultants/${c.slug}`,
    group: "Consultants",
    keywords: [c.base.countryName, ...c.sectors].join(" ").toLowerCase(),
  }));
  return [...PAGES, ...people];
}

export function searchSite(query, limit = 8) {
  const q = query.trim().toLowerCase();
  const index = buildSiteIndex();
  if (!q) return index.slice(0, limit);

  const terms = q.split(/\s+/);
  return index
    .map((item) => {
      const title = item.title.toLowerCase();
      const hay = `${title} ${item.keywords.toLowerCase()} ${item.group.toLowerCase()}`;
      if (!terms.every((t) => hay.includes(t))) return null;
      const score = (title.startsWith(q) ? 3 : 0) + (title.includes(q) ? 2 : 0) + terms.length;
      return { item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
}
