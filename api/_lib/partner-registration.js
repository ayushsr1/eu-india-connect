// Free partner registration: the options and checks shared by the form and the API.
// IDs match the enumerations of the Strapi Profile model and its components.

export const PARTNER_COUNTRIES = [
  ["AT", "Austria"], ["BE", "Belgium"], ["BG", "Bulgaria"], ["HR", "Croatia"], ["CY", "Cyprus"],
  ["CZ", "Czechia"], ["DK", "Denmark"], ["EE", "Estonia"], ["FI", "Finland"], ["FR", "France"],
  ["DE", "Germany"], ["GR", "Greece"], ["HU", "Hungary"], ["IE", "Ireland"], ["IT", "Italy"],
  ["LV", "Latvia"], ["LT", "Lithuania"], ["LU", "Luxembourg"], ["MT", "Malta"], ["NL", "Netherlands"],
  ["PL", "Poland"], ["PT", "Portugal"], ["RO", "Romania"], ["SK", "Slovakia"], ["SI", "Slovenia"],
  ["ES", "Spain"], ["SE", "Sweden"],
  ["IS", "Iceland"], ["LI", "Liechtenstein"], ["NO", "Norway"], ["CH", "Switzerland"], ["GB", "United Kingdom"],
  ["IN", "India"],
];

export const PARTNER_SECTORS = [
  ["agri-food", "Agri-food"],
  ["automotive", "Automotive"],
  ["chemicals", "Chemicals"],
  ["clean-energy", "Clean energy"],
  ["digital-software", "Digital & software"],
  ["healthcare-pharma", "Healthcare & pharma"],
  ["machinery-industrial", "Machinery & industrial"],
  ["maritime-logistics", "Maritime & logistics"],
  ["water-environment", "Water & environment"],
];

export const PARTNER_SERVICES = [
  ["market-entry", "Market-entry strategy"],
  ["regulatory", "Regulation & standards"],
  ["partner-search", "Partner & distributor search"],
  ["funding", "EU funding & tenders"],
  ["talent", "Talent & mobility"],
  ["investment", "Investment & structuring"],
];
const SERVICE_IDS = PARTNER_SERVICES.map(([id]) => id);
export const serviceLabel = (id) => PARTNER_SERVICES.find(([s]) => s === id)?.[1] ?? id;

// Website region ID → boolean field on the Strapi "Service offer" component.
export const REGION_FLAGS = {
  benelux: "benelux",
  dach: "dach",
  nordics: "nordics",
  "france-iberia": "franceIberia",
  "italy-med": "italyMed",
  cee: "cee",
  north: "indiaNorth",
  west: "indiaWest",
  south: "indiaSouth",
  east: "indiaEast",
};

export const LIMITS = {
  bioMin: 300,
  bioMax: 3000,
  maxSectors: 5,
  maxExperience: 5,
  sinceMin: 1950,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LINKEDIN = /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/(in|company)\/[^\s]+$/i;
const PHONE = /^\+?[0-9 ()-]{6,40}$/;
const VAT = /^[A-Z]{2}[A-Z0-9]{2,18}$/;
const LEI = /^[A-Z0-9]{20}$/;

const text = (value) => (typeof value === "string" ? value.trim() : "");

function webAddress(value) {
  const url = text(value);
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) && url.length <= 200 ? url : null;
  } catch {
    return null;
  }
}

/**
 * Checks a registration as submitted by the form. Returns `errors` keyed by form field
 * and, when there are none, `profile` in the shape the Strapi registration route expects.
 */
export function validatePartnerRegistration(input = {}, { now = new Date() } = {}) {
  const errors = {};
  const need = (field, ok, message) => {
    if (!ok) errors[field] = message;
  };

  const name = text(input.name);
  const headline = text(input.headline);
  const city = text(input.city);
  const countryCode = text(input.countryCode).toUpperCase();
  const country = PARTNER_COUNTRIES.find(([code]) => code === countryCode);
  const languages = text(input.languages);
  const since = Number(input.since);
  const bio = text(input.bio);
  const thisYear = now.getFullYear();

  need("name", name.length >= 2 && name.length <= 120, "Enter your full name (2 to 120 characters).");
  need("headline", headline.length >= 10 && headline.length <= 140, "Describe what you do in 10 to 140 characters.");
  need("city", city.length >= 2 && city.length <= 80, "Enter the city you work from.");
  need("countryCode", Boolean(country), "Choose the country you work from.");
  need("languages", languages.length >= 2 && languages.length <= 160, "List the languages you work in.");
  need(
    "since",
    Number.isInteger(since) && since >= LIMITS.sinceMin && since <= thisYear,
    `Enter the year you started working on Europe–India business (${LIMITS.sinceMin} to ${thisYear}).`
  );
  need(
    "bio",
    bio.length >= LIMITS.bioMin && bio.length <= LIMITS.bioMax,
    `Write ${LIMITS.bioMin} to ${LIMITS.bioMax} characters about your work (now ${bio.length}).`
  );

  const sectorIds = PARTNER_SECTORS.map(([id]) => id);
  const sectors = Array.isArray(input.sectors) ? [...new Set(input.sectors)] : [];
  need(
    "sectors",
    sectors.length >= 1 && sectors.length <= LIMITS.maxSectors && sectors.every((s) => sectorIds.includes(s)),
    `Choose 1 to ${LIMITS.maxSectors} sectors.`
  );

  const services = Array.isArray(input.services) ? input.services : [];
  const serviceIds = services.map((s) => s?.service);
  const servicesOk =
    services.length >= 1 &&
    services.length <= SERVICE_IDS.length &&
    new Set(serviceIds).size === serviceIds.length &&
    services.every(
      (s) =>
        SERVICE_IDS.includes(s?.service) &&
        Array.isArray(s.regions) &&
        s.regions.length > 0 &&
        s.regions.every((r) => r in REGION_FLAGS)
    );
  need("services", servicesOk, "Choose at least one service, and at least one region for each service you choose.");

  const experience = Array.isArray(input.experience) ? input.experience : [];
  const experienceOk =
    experience.length >= 1 &&
    experience.length <= LIMITS.maxExperience &&
    experience.every((x) => {
      const period = text(x?.period);
      const role = text(x?.role);
      const organisation = text(x?.organisation);
      const summary = text(x?.summary);
      return (
        period.length >= 2 && period.length <= 40 &&
        role.length >= 2 && role.length <= 120 &&
        organisation.length >= 2 && organisation.length <= 120 &&
        summary.length <= 400
      );
    });
  need(
    "experience",
    experienceOk,
    `Add 1 to ${LIMITS.maxExperience} roles, each with a period, a role and an organisation (summary up to 400 characters).`
  );

  const linkedin = text(input.linkedin);
  const website = webAddress(input.website);
  need("linkedin", !linkedin || (LINKEDIN.test(linkedin) && linkedin.length <= 200), "Use your full LinkedIn address, e.g. https://www.linkedin.com/in/your-name.");
  need("website", website !== null, "Use a full web address starting with https://.");
  if (!linkedin && !website && !errors.linkedin && !errors.website) {
    errors.linkedin = "Add your LinkedIn profile or your website, so we can check who you are.";
  }

  const vatId = text(input.vatId).toUpperCase().replace(/[\s.-]/g, "");
  const lei = text(input.lei).toUpperCase().replace(/\s/g, "");
  need("vatId", !vatId || (VAT.test(vatId) && vatId.length <= 20), "Enter the VAT number with its country prefix, e.g. DE123456789.");
  need("lei", !lei || LEI.test(lei), "An LEI has exactly 20 letters and digits.");

  const contactEmail = text(input.contactEmail).toLowerCase();
  const contactPhone = text(input.contactPhone);
  need("contactEmail", EMAIL.test(contactEmail) && contactEmail.length <= 254, "Enter an email address we can reach you at.");
  need("contactPhone", !contactPhone || PHONE.test(contactPhone), "Use digits, spaces and an optional leading +.");

  need("consentAccuracy", input.consentAccuracy === true, "Confirm that the information is accurate.");
  need("consentPublish", input.consentPublish === true, "Agree to the review and publication terms.");

  if (Object.keys(errors).length) return { errors };

  return {
    errors: null,
    profile: {
      name,
      headline,
      city,
      countryCode,
      countryName: country[1],
      languages,
      since,
      bio,
      sectors: sectors.map((sector) => ({ sector })),
      services: services.map((s) => ({
        service: s.service,
        ...Object.fromEntries(Object.values(REGION_FLAGS).map((flag) => [flag, false])),
        ...Object.fromEntries(s.regions.map((r) => [REGION_FLAGS[r], true])),
      })),
      experience: experience.map((x) => ({
        period: text(x.period),
        role: text(x.role),
        organisation: text(x.organisation),
        summary: text(x.summary) || undefined,
      })),
      linkedin: linkedin || undefined,
      website: website || undefined,
      vatId: vatId || undefined,
      lei: lei || undefined,
      contactEmail,
      contactPhone: contactPhone || undefined,
    },
  };
}
