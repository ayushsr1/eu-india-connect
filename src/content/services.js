import { FREE_CHECKS, FREE_ID_REQUESTS } from "../utils/membership";

// The core services, in one place. The homepage, the Services page, the header menu and
// the site search all read from here, so each service is described once.
// `free` says what anyone gets without paying; `more` says what membership adds, if anything.
export const SERVICES = [
  {
    id: "advisers",
    name: "Vetted advisers and partners",
    pitch: "Consultants and partners who work between the EU and India. Our editors review every profile before it is published.",
    free: "Browse every profile and ask for an introduction, usually answered within two working days.",
    more: null,
    path: "/consultants",
    cta: "Find an adviser",
    second: { label: "Join as a partner", path: "/consultants/register" },
  },
  {
    id: "funding",
    name: "EU funding and tenders",
    pitch: "Every open and forthcoming call from the European Commission, soonest deadline first.",
    free: "All calls up to 90 days ahead, with search. Sign in for email alerts.",
    more: null,
    path: "/misc/eu-funding-and-tenders",
    cta: "See open calls",
  },
  {
    id: "ebsi",
    name: "Partner verification with EBSI",
    pitch: "Ask a supplier, agent or new hire to prove who they are from their EU digital wallet, and see who vouches for it on EBSI, the trust network run by EU member states.",
    free: `Check any credential and look up any EBSI identifier. With an account, send ${FREE_ID_REQUESTS} requests a month.`,
    more: "Unlimited requests.",
    path: "/tools/id-request",
    cta: "Verify a partner",
    second: { label: "Check a credential you have", path: "/tools/credential-check" },
  },
  {
    id: "translate",
    name: "EU translation",
    pitch: "Translate text into 21 European languages with eTranslation, the European Commission's own service.",
    free: "Paste text, choose languages, copy the result.",
    more: null,
    path: "/translate",
    cta: "Translate now",
  },
  {
    id: "markets",
    name: "Live stock markets",
    pitch: "Quotes and charts for listed companies in Europe and India, side by side.",
    free: "Search any listed company and see its price history, top peers and key figures. Prices can be delayed.",
    more: null,
    path: "/tools/markets",
    cta: "Open markets",
  },
  {
    id: "company",
    name: "Company check",
    pitch: "Confirm a European company is real before you pay it, from the official EU VAT and LEI registers.",
    free: `${FREE_CHECKS} checks a month.`,
    more: "Unlimited checks, and a signed record of each result.",
    path: "/tools/company-lookup",
    cta: "Check a company",
  },
  {
    id: "duties",
    name: "Import duties under the trade deal",
    pitch: "Your duty rate for any product, today and where it ends up when the cuts are complete.",
    free: "Base rate, year-one rate and the end point for every line of both schedules.",
    more: "The rate for every year in between, quota tables and CSV download.",
    path: "/tools/fta-duty-lookup",
    cta: "Look up a duty",
  },
];

// Who the site is for. Said plainly, with the same words everywhere.
export const AUDIENCES = [
  "Companies and exporters",
  "EU institutions and agencies",
  "Indian government bodies and agencies",
  "Chambers and trade bodies",
  "Researchers and policy teams",
];

export const INDEPENDENCE_NOTE =
  "EU–India Connect is an independent platform. It is not an official service of the European Union or the Government of India. Official sources are named wherever data comes from them.";
