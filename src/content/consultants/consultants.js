/**
 * Consultant directory data.
 *
 * To add or edit a consultant, change the `CONSULTANTS` array at the bottom.
 * Everything else (directory filters, services x regions matrix, profile page,
 * search index) is derived from it.
 *
 * Rules for this file:
 *  - Only publish facts the consultant has confirmed.
 *  - Testimonials need the client's written consent (`consent: true`).
 *  - Leave `isPlaceholder: true` until the consultant has approved their profile.
 *    Placeholder profiles show a banner and are excluded from search engines.
 */

export const SERVICES = [
  {
    id: "market-entry",
    label: "Market-entry strategy",
    blurb: "Sizing, positioning and a sequenced route into the other market.",
  },
  {
    id: "regulatory",
    label: "Regulation & standards",
    blurb: "CE, BIS, REACH, CBAM and sector rules, translated into a checklist.",
  },
  {
    id: "partner-search",
    label: "Partner & distributor search",
    blurb: "Vetted introductions to distributors, JV partners and suppliers.",
  },
  {
    id: "funding",
    label: "EU funding & tenders",
    blurb: "Horizon, Global Gateway and procurement opportunities, bid support.",
  },
  {
    id: "talent",
    label: "Talent & mobility",
    blurb: "Blue Card, Schengen and employer-of-record routes for teams.",
  },
  {
    id: "investment",
    label: "Investment & structuring",
    blurb: "Entity set-up, tax treaty positioning and investor introductions.",
  },
];

export const EU_REGIONS = [
  { id: "benelux", label: "Benelux", note: "NL · BE · LU" },
  { id: "dach", label: "DACH", note: "DE · AT · CH" },
  { id: "nordics", label: "Nordics", note: "SE · DK · FI" },
  { id: "france-iberia", label: "France & Iberia", note: "FR · ES · PT" },
  { id: "italy-med", label: "Italy & Med", note: "IT · GR · MT" },
  { id: "cee", label: "Central & Eastern", note: "PL · CZ · RO" },
];

export const INDIA_REGIONS = [
  { id: "north", label: "North", note: "Delhi NCR · Punjab" },
  { id: "west", label: "West", note: "Mumbai · Pune · Gujarat" },
  { id: "south", label: "South", note: "Bengaluru · Chennai · Hyderabad" },
  { id: "east", label: "East", note: "Kolkata · Odisha" },
];

export const ALL_REGIONS = [...EU_REGIONS, ...INDIA_REGIONS];

export const SECTORS = [
  "Agri-food",
  "Automotive",
  "Chemicals",
  "Clean energy",
  "Digital & software",
  "Healthcare & pharma",
  "Machinery & industrial",
  "Maritime & logistics",
  "Water & environment",
];

export const KIND_LABEL = { "honorary-council": "Honorary council" };

export const regionLabel = (id) => ALL_REGIONS.find((r) => r.id === id)?.label ?? id;
export const serviceLabel = (id) => SERVICES.find((s) => s.id === id)?.label ?? id;

/*
 * verification.identity   : "verified" | "pending"   (DigiLocker / EBSI, when connected)
 * verification.company    : { vatId, lei } - checked live via /api/company-check
 */
export const CONSULTANTS = [
  {
    slug: "dutch-partner-consultant",
    isPlaceholder: true,
    name: "Name to be confirmed",
    initials: "NL",
    headline: "Netherlands-based adviser on the Europe–India corridor",
    base: { city: "Netherlands", country: "NL", countryName: "Netherlands" },
    languages: ["English", "Dutch"],
    since: null,
    bio: [
      "This is a sample profile showing how a consultant appears on EU-India Connect. The details below are placeholders and will be replaced with the consultant's own, confirmed information.",
      "A finished profile states who the consultant has worked with, in which corridor, and what they are actually trusted to do, so that a buyer can decide in two minutes whether to make contact.",
    ],
    sectors: ["Machinery & industrial", "Clean energy", "Agri-food"],
    regions: ["benelux", "dach"],
    indiaRegions: ["west", "south"],
    // Which service is offered, in which regions (EU side / India side).
    serviceMap: [
      { service: "market-entry", regions: ["benelux", "dach", "west", "south"] },
      { service: "partner-search", regions: ["benelux", "west", "south"] },
      { service: "regulatory", regions: ["benelux", "dach"] },
    ],
    experience: [
      {
        period: "Period to be added",
        role: "Role to be added",
        org: "Organisation to be added",
        summary: "A two-line description of the engagement and its outcome.",
        tags: ["Market entry"],
      },
    ],
    // Empty until a client gives written consent. See the file header.
    testimonials: [],
    verification: {
      identity: "pending",
      company: { vatId: null, lei: null },
    },
    links: { linkedin: null, website: null },
  },
  // Private draft for review with Shanina. Only included by the local dev server
  // (`npm run dev`), never in production builds, until she approves it.
  ...(import.meta.env?.DEV ? [{
    slug: "shanina-van-gent",
    isPlaceholder: true,
    isDraft: true,
    name: "Shanina Mercedia van Gent",
    initials: "SG",
    headline: "Headline to be confirmed with Shanina",
    base: { city: "Base to be confirmed", country: "EU", countryName: "Base to be confirmed" },
    languages: ["Languages to be confirmed"],
    since: null,
    bio: [
      "Bio to be confirmed with Shanina: two or three short paragraphs in her own words on her background, the corridor she works in and the kind of companies she helps.",
    ],
    sectors: [],
    regions: [],
    indiaRegions: [],
    serviceMap: [],
    experience: [
      {
        period: "Period to be confirmed",
        role: "Role to be confirmed",
        org: "Organisation to be confirmed",
        summary: "A two-line description of a relevant engagement and its outcome, in her words.",
        tags: [],
      },
    ],
    testimonials: [],
    verification: {
      identity: "pending",
      company: { vatId: null, lei: null },
    },
    links: { linkedin: null, website: null },
  }] : []),
];

export const getConsultant = (slug) => CONSULTANTS.find((c) => c.slug === slug) ?? null;

/** Every region a consultant touches, EU and India combined. */
export const consultantRegions = (c) => [...(c.regions ?? []), ...(c.indiaRegions ?? [])];

export function filterConsultants({ service, region, sector, q } = {}, consultants = CONSULTANTS) {
  const needle = (q ?? "").trim().toLowerCase();
  return consultants.filter((c) => {
    if (service && !c.serviceMap.some((m) => m.service === service)) return false;
    if (region && !consultantRegions(c).includes(region)) return false;
    if (sector && !c.sectors.includes(sector)) return false;
    if (needle) {
      const hay = [
        c.name,
        c.headline,
        c.base.city,
        c.base.countryName,
        ...c.sectors,
        ...c.serviceMap.map((m) => serviceLabel(m.service)),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });
}

/**
 * Coverage matrix: how many consultants offer `service` in `region`.
 * Powers the services x regions grid on the directory page.
 */
export function coverageMatrix(consultants = CONSULTANTS) {
  const cell = {};
  for (const s of SERVICES) {
    cell[s.id] = {};
    for (const r of ALL_REGIONS) cell[s.id][r.id] = 0;
  }
  for (const c of consultants) {
    for (const m of c.serviceMap) {
      for (const r of m.regions) {
        if (cell[m.service] && r in cell[m.service]) cell[m.service][r] += 1;
      }
    }
  }
  return cell;
}
