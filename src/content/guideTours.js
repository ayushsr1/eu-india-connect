// Routes for the welcome guide. Each stop names a page from the main menu
// (src/content/navigation.js) and an element on that page marked with
// data-guide="…". On desktop the guide first points at the menu tab and the
// link, so visitors learn where the page lives; on small screens it takes
// them there directly.
export const PERSONAS = {
  corporate: {
    label: "A company",
    hint: "Exporting, importing, investing or looking for partners in the other market",
    title: "We’ll show you the way.",
    intro:
      "Customs codes, VAT registers, EU calls and Indian procedures are complicated enough. You should not also have to find your way around our website. Four stops:",
    stops: [
      {
        path: "/tools/company-lookup",
        target: "company-check",
        title: "Check a partner before you sign",
        body: "Enter an EU company’s VAT number or its LEI. We ask the EU VAT register (VIES) and the global LEI register (GLEIF) live and show their answer as given.",
      },
      {
        path: "/tools/fta-duty-lookup",
        target: "fta-search",
        title: "See the duty on your product",
        body: "Type a product or an HS code. You see today’s base rate and how the negotiated EU–India agreement cuts it, year by year. The text is negotiated and not yet in force.",
      },
      {
        path: "/misc/eu-funding-and-tenders",
        target: "calls-search",
        title: "Find EU funding and contracts",
        body: "Open calls from the European Commission’s Funding & Tenders Portal, soonest deadline first. Search by keyword, for example hydrogen or textiles.",
      },
      {
        path: "/consultants",
        target: "adviser-filters",
        title: "Get help on the ground",
        body: "Consultants and advisers who work in both markets. Filter by service, region and sector; each profile says what we have checked about them.",
      },
    ],
  },
  professional: {
    label: "An adviser or specialist",
    hint: "Consultants, lawyers, customs and trade specialists working with clients",
    title: "What you will use with clients.",
    intro: "Four stops, from where clients find you to the checks you can put in a client file:",
    stops: [
      {
        path: "/consultants",
        target: "get-listed",
        title: "Where clients find you",
        body: "Clients filter advisers by service, region and sector. Your profile shows your services, your track record and what we have verified. Listed advisers can also publish columns.",
      },
      {
        path: "/tools/company-lookup",
        target: "company-check",
        title: "Checks for the client file",
        body: "Check VAT numbers and LEIs against the official registers. Members can save a signed record of each result, which anyone can verify later.",
      },
      {
        path: "/tools/fta-duty-lookup",
        target: "fta-search",
        title: "Duty rates for your advice",
        body: "Every line of both tariff schedules of the negotiated agreement, with the rate in each year and the quota terms. Members can download any search as a spreadsheet.",
      },
      {
        path: "/columns",
        target: "page-head",
        title: "Read and write analysis",
        body: "Signed columns by advisers and honorary council members, reviewed by our editors before publication.",
      },
    ],
  },
  academic: {
    label: "Policy or research",
    hint: "Universities, think tanks, ministries, embassies and international organisations",
    title: "Where the policy and the numbers are.",
    intro: "Four stops, from the agreement itself to the figures and the analysis around it:",
    stops: [
      {
        path: "/fta-2026",
        target: "page-head",
        title: "The agreement, from the source",
        body: "What the EU–India agreement concluded in January 2026 contains, with the official releases, tariff schedules and downloads.",
      },
      {
        path: "/framework-and-policy/policy-briefs",
        target: "page-head",
        title: "Commitments and progress",
        body: "The commitments the two sides have made, and how far each one has got.",
      },
      {
        path: "/explore-trade-data",
        target: "trade-indicators",
        title: "The numbers behind it",
        body: "Eurostat figures on EU–India goods trade: imports, exports and the balance, year by year. Members get the full tables and CSV downloads.",
      },
      {
        path: "/columns",
        target: "page-head",
        title: "Signed analysis",
        body: "Columns by advisers and honorary council members who work on EU–India questions, reviewed by our editors.",
      },
    ],
  },
};

export const PERSONA_ORDER = ["corporate", "professional", "academic"];
