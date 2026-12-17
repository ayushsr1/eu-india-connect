/* LIVE BRIEFING: who the homepage news is framed for. Facts must come from a source the site already cites. */
import { goodsTradeSeries } from "../trade-and-economy/eu-india-trade/goodsTradeSeries";

const first = goodsTradeSeries[0];
const last = goodsTradeSeries[goodsTradeSeries.length - 1];
const bn = (millions) => `€${(millions / 1000).toFixed(millions >= 100000 ? 0 : 1)}bn`;

export const AUDIENCES = [
  {
    id: "india-business",
    flag: "🇮🇳",
    label: "Indian business",
    hook: "Sell into 27 EU markets",
    pitch:
      "The EU–India trade agreement is signed. The Indian firms that check their duty rates, vet their EU buyers and file for EU calls first are the ones Europe’s buyers meet first.",
    facts: [
      { value: bn(last.imports), label: `What the EU already buys from India each year (${last.year})`, source: "Eurostat" },
      { value: "27", label: "EU markets opened by one agreement", source: "EU–India FTA" },
      { value: `${(last.total / first.total).toFixed(1)}×`, label: `Growth in EU–India goods trade since ${first.year}`, source: "Eurostat" },
    ],
    actions: [
      { label: "Look up your EU duty rate", to: "/tools/fta-duty-lookup" },
      { label: "Check an EU buyer is registered", to: "/tools/company-lookup" },
      { label: "Open EU funding calls", to: "/misc/eu-funding-and-tenders" },
    ],
    keywords:
      /\b(export|exports|exporters?|duty|duty-free|tariffs?|fta|free trade|market access|msmes?|smes?|textiles?|apparel|garments?|jewell?ery|gems?|pharma|leather|agri|marine|seafood|steel|scrap|customs|cbam|goods)\b/,
  },
  {
    id: "india-talent",
    flag: "🇮🇳",
    label: "Indian talent",
    hook: "Work, study and build in Europe",
    pitch:
      "Europe is short of engineers, researchers and skilled workers, and Indians already lead its main work-permit route. Know the legal pathways before you apply.",
    facts: [
      { value: "No. 1", label: "Nationality receiving EU Blue Cards", source: "EU Blue Card statistics" },
      { value: "1m", label: "Schengen visas issued to Indian citizens in 2024", source: "European Commission" },
      { value: "2bn", label: "People across the EU and India combined", source: "EU–India strategic agenda" },
    ],
    actions: [
      { label: "See the career corridor", to: "/talent-and-innovation/premium-career-corridor" },
      { label: "Legal pathways to the EU", to: "/talent-and-innovation/talent-and-mobility" },
      { label: "Translate your documents", to: "/translate" },
    ],
    keywords:
      /\b(talent|visas?|blue card|mobility|students?|skilled|skills|professionals?|workers?|jobs|migration|erasmus|universit(y|ies)|research(ers)?|young|careers?)\b/,
  },
  {
    id: "eu-company",
    flag: "🇪🇺",
    label: "European company",
    hook: "Build for India’s scale",
    pitch:
      "A market of 1.4 billion people, cost-competitive engineering talent and tariff cuts now written into a signed agreement. The window to set up before your competitors is now.",
    facts: [
      { value: "$136bn", label: "EU–India bilateral trade in 2024–25", source: "Government of India" },
      { value: bn(last.exports), label: `EU goods exports to India in ${last.year}`, source: "Eurostat" },
      { value: "$24tn", label: "Combined EU–India market", source: "EU–India strategic agenda" },
    ],
    actions: [
      { label: "Where EU investment in India goes", to: "/trade-and-economy/investment-flows" },
      { label: "Tariffs, customs and standards", to: "/trade-and-economy/market-access" },
      { label: "Find an adviser in India", to: "/consultants" },
    ],
    keywords:
      /\b(invest|investment|investors?|market|manufactur\w*|make in india|cars?|auto\w*|luxury|wine|spirits|machinery|procurement|companies|firms|expansion|plants?|factor(y|ies)|production|supply chains?|protection)\b/,
  },
];

export const DEFAULT_AUDIENCE = AUDIENCES[0].id;
