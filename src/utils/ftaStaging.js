// Staging rules of Annex 2-A of the EU–India trade agreement as negotiated (text of January 2026).
// Section C covers the EU schedule, Section D India's. "Year 1" runs from entry into force (EIF)
// to 31 December; every later cut applies on 1 January (Section A, paragraphs 3 and 4).

export const ANNEX_URL = "https://circabc.europa.eu/rest/download/8d8b5028-64d0-4ff3-af74-b87990dd3afa";
export const STEEL_URL = "https://circabc.europa.eu/rest/download/7f4ce059-0d24-49c5-8f15-47449874702b";
export const SOURCES = {
  eu: "https://circabc.europa.eu/rest/download/3831571b-6b61-4c42-a6e2-1b0a4832d651",
  in: "https://circabc.europa.eu/rest/download/f9c6daae-92d3-4dc7-879b-3a42771c2889",
};
export const HORIZON = 11;

// Section A, paragraph 5: ad valorem to one decimal (0.05 rounds up), specific duties to 0.01.
const roundAv = (x) => Math.round(x * 10 + 1e-9) / 10;
const roundSp = (x) => Math.round(x * 100 + 1e-9) / 100;
const trim = (x) => String(Number(x.toFixed(2)));
export const pct = (x) => `${trim(x)}%`;

// Only a plain ad valorem rate or a single specific duty can be computed exactly.
// Compound duties ("8.3 + 28.4 EUR/100 kg", "… MAX …") are shown as a share of the base rate.
export function parseBase(base) {
  const s = (base || "").trim();
  if (/^\d+(\.\d+)?$/.test(s)) return { kind: "av", value: parseFloat(s) };
  let m = s.match(/^(\d+(?:\.\d+)?) (EUR\/[^+]*?)$/);
  if (m && !/MIN|MAX/.test(m[2])) return { kind: "sp", value: parseFloat(m[1]), fmt: (v) => `${trim(v)} ${m[2]}` };
  m = s.match(/^(?:Rs\.?|Re\.?)\s*([\d,]+(?:\.\d+)?)\/?-?\s*(per .+)$/i);
  if (m) return { kind: "sp", value: parseFloat(m[1].replace(/,/g, "")), fmt: (v) => `Rs ${trim(v)} ${m[2]}` };
  return { kind: "other", text: s };
}

export function displayBase(base) {
  const b = parseBase(base);
  return b.kind === "av" ? pct(b.value) : base;
}

function rateAt(b, share) {
  if (share === 0) return "0%";
  if (share === 1) return b.kind === "av" ? pct(b.value) : b.kind === "sp" ? b.fmt(b.value) : "Base rate";
  if (b.kind === "av") return pct(roundAv(b.value * share));
  if (b.kind === "sp") return b.fmt(roundSp(b.value * share));
  return `${trim(share * 100)}% of the base rate`;
}

const yearsFromShares = (b, shares) => shares.map((s, i) => ({ year: i + 1, rate: s === null ? "No commitment" : rateAt(b, s) }));
const yearsFromRates = (rates) => rates.map((r, i) => ({ year: i + 1, rate: typeof r === "number" ? pct(r) : r }));
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));

// n+1 equal stages from EIF; duty-free from 1 January of year n+1.
const equalStages = (n) => range(n + 1, (k) => (n + 1 - k) / (n + 1));

const t = (head, rows) => ({ head, rows });
const yearCol = (n, last) => range(n, (k) => (k === n && last ? `Year ${k} onwards` : `Year ${k}`));

const EU_QUOTAS = {
  "Swine Meat": { para: "6", share: 0, text: "Duty-free within an annual quota of 1,000 tonnes." },
  "Sheep Meat": { para: "7", share: 0.5, text: "50% of the base rate within an annual quota of 3,500 tonnes." },
  "Goat Meat": { para: "8", share: 0.5, text: "50% of the base rate within an annual quota of 500 tonnes." },
  "Turkey Meat": { para: "9", share: 0.5, text: "50% of the base rate within an annual quota of 500 tonnes." },
  Ghee: { para: "10", share: 0.5, text: "50% of the base rate within an annual quota of 1,000 tonnes." },
  Sweetcorn: { para: "11", text: "The ad valorem part of the duty is removed within an annual quota of 1,800 tonnes; the specific part stays." },
  "Cucumbers & Gherkins 1": { para: "12", share: 0, text: "Duty-free within an annual quota of 25,000 tonnes." },
  "Dried Onions": {
    para: "13",
    text: "In-quota rate of 9.3% for 15,000 tonnes in year 1, falling each year to 7.68% for 25,000 tonnes from year 11.",
    table: t(["Year", "Quota (tonnes)", "In-quota rate"], yearCol(11, true).map((y, i) => [
      y, (15000 + 1000 * i).toLocaleString("en-GB"), pct([9.3, 9.14, 8.98, 8.81, 8.65, 8.49, 8.33, 8.17, 8, 7.84, 7.68][i]),
    ])),
  },
  "Table Grapes": {
    para: "14",
    share: 0,
    text: "Duty-free within an annual quota of 85,000 tonnes, for grapes imported between 1 January and 20 July or in December. From 21 July to 30 November the MFN rate applies.",
  },
  "Maize Starch": {
    para: "15",
    text: "In-quota rate of 159.96 EUR per 1,000 kg in year 1, falling each year to 99.60 EUR from year 11, for 600 tonnes a year.",
    table: t(["Year", "Quota (tonnes)", "In-quota rate"], yearCol(11, true).map((y, i) => [
      y, "600", `${[159.96, 153.93, 147.89, 141.85, 135.82, 129.78, 123.75, 117.71, 111.67, 105.64, 99.6][i].toFixed(2)} EUR/1,000 kg`,
    ])),
  },
  "Other Starches": { para: "16", share: 0.6, text: "60% of the base rate within an annual quota of 500 tonnes." },
  "PAPS- HSC": { para: "17", share: 0, text: "Duty-free within an annual quota of 200 tonnes, for goods with a sugar content of at least 70% of net weight." },
  "Cucumbers & Gherkins 2": { para: "18", share: 0, text: "Duty-free within an annual quota of 35,000 tonnes." },
  "Molasses Rum": { para: "19", share: 0, text: "Duty-free within an annual quota of 4,000 hectolitres, for rum produced from molasses." },
  "Starch Residues": { para: "20", share: 0.5, text: "50% of the base rate within an annual quota of 500 tonnes." },
  "Pet Food": { para: "21", share: 0.5, text: "50% of the base rate within an annual quota of 500 tonnes." },
  "Preparations of Chapter 23": { para: "22", share: 0, text: "Duty-free within an annual quota of 500 tonnes." },
  "ICE passenger vehicles": {
    para: "23(b)(i)",
    fixedStart: 8,
    text: "Petrol, diesel and non-plug-in hybrid cars. Up to EUR 50,000 CIF: in-quota duty of 8% in year 1, falling to 0% from year 5, within a quota of 250,000 cars rising to 400,000 from year 10; MFN outside the quota. Above EUR 50,000 CIF: no quota, 8% falling to 0% from year 5.",
    table: t(["Year", "Quota, up to EUR 50,000", "In-quota duty", "Above EUR 50,000"], yearCol(10, true).map((y, i) => [
      y, [250000, 268750, 287500, 306250, 325000, 340000, 355000, 370000, 385000, 400000][i].toLocaleString("en-GB"),
      pct(Math.max(0, 8 - 2 * i)), pct(Math.max(0, 8 - 2 * i)),
    ])),
  },
  "BEV passenger vehicles": {
    para: "23(b)(ii)",
    fixedStart: 8,
    text: "Battery-electric, plug-in hybrid and other cars. No preference in years 1 to 4. From year 5, quotas in three price bands with an in-quota duty of 8% falling to 0% from year 9; MFN outside the quotas.",
    table: t(["Year", "Up to EUR 40,000", "EUR 40,000–60,000", "Above EUR 60,000", "In-quota duty"], [
      ["Years 1–4", "No quota", "No quota", "No quota", "MFN"],
      ...range(10, (k) => [
        k === 10 ? "Year 14 onwards" : `Year ${k + 4}`,
        [27500, 35750, 44000, 52250, 60500, 68750, 82813, 96875, 110938, 125000][k - 1].toLocaleString("en-GB"),
        [16250, 21250, 26250, 31250, 36250, 41250, 49688, 58125, 66563, 75000][k - 1].toLocaleString("en-GB"),
        [6250, 8000, 9750, 11500, 13250, 15000, 17500, 20000, 22500, 25000][k - 1].toLocaleString("en-GB"),
        pct(Math.max(0, 8 - 2 * (k - 1))),
      ]),
    ]),
  },
  Steel: { para: "24", text: "Subject to the steel tariff-rate quotas in Annex 2-B.", link: STEEL_URL },
};

const wineRows = (a, b) => yearCol(8, true).map((y, i) => [y, "No concession", pct(a[i]), pct(b[i])]);

const IN_QUOTAS = {
  "Pork Meat": {
    para: "3",
    text: "In-quota duty of 31.82% in year 1, falling to 20% from year 11, for 2,000 tonnes a year. No preference outside the quota.",
    rates: [31.82, 30.64, 29.45, 28.27, 27.09, 25.91, 24.73, 23.55, 22.36, 21.18, 20],
    quota: () => "2,000",
  },
  Apples: {
    para: "4",
    text: "Apples with a CIF price of at least INR 80 per kg: 20% within a quota of 50,000 tonnes in year 1, rising by 5,000 tonnes a year to 100,000 tonnes from year 11. Below INR 80 per kg the rate is 50%.",
    rates: Array(11).fill(20),
    quota: (i) => (50000 + 5000 * i).toLocaleString("en-GB"),
  },
  Kiwifruit: {
    para: "5",
    text: "In-quota duty of 16.5% in year 1, falling to 10% from year 6, for 12,000 tonnes rising by 300 tonnes a year to 15,000 tonnes from year 11. No preference outside the quota.",
    rates: [16.5, 15.2, 13.9, 12.6, 11.3, 10, 10, 10, 10, 10, 10],
    quota: (i) => (12000 + 300 * i).toLocaleString("en-GB"),
  },
  Pears: {
    para: "6",
    text: "In-quota duty of 29.17% in year 1, falling to 10% from year 6, for 2,250 tonnes a year. No preference outside the quota.",
    rates: [29.17, 25.33, 21.5, 17.67, 13.83, 10],
    quota: () => "2,250",
  },
  Peaches: { para: "7", text: "In-quota duty of 26.4% for 20 tonnes a year from entry into force. No preference outside the quota.", rates: [26.4], quota: () => "20" },
  Cars: {
    para: "10–11",
    text: "Quotas by CIF price band. Fully built petrol, diesel and non-plug-in hybrid cars: no concession below EUR 15,000; above it, an in-quota duty of 30–35% in year 1 falling to 10% from year 5, within 100,000 cars rising to 160,000 from year 10. Outside the quota the duty falls to 35% (30% above EUR 50,000) from year 10. Kits (CKD): 13.75% falling to 8.25% within 75,000 units. Battery-electric and plug-in hybrid cars: nothing until year 5, then 30% falling to 10% from year 10 within quotas of 20,000 rising to 90,000 (none below EUR 20,000).",
  },
  "ICE Trucks": {
    para: "12",
    text: "Fully built (CBU) and kit (CKD) trucks share a quota of 5,000 units in year 1, rising to 10,000 from year 10. In quota: CBU 37% and CKD 15% in year 1, both 8.8% from year 5. Outside the quota, CBU falls from 41.6% to 20% from year 10. Semi-knocked-down (SKD): no quota, 26.8% falling to 20% from year 10.",
    table: t(["Year", "CBU in quota", "CKD in quota", "CBU out of quota", "Quota (units)"], yearCol(10, true).map((y, i) => [
      y,
      pct([37, 29.9, 22.9, 15.8, 8.8][Math.min(i, 4)]),
      pct([15, 13.4, 11.9, 10.3, 8.8][Math.min(i, 4)]),
      pct([41.6, 39.2, 36.8, 34.4, 32, 29.6, 27.2, 24.8, 22.4, 20][i]),
      [5000, 5500, 6000, 6500, 7000, 7600, 8200, 8800, 9400, 10000][i].toLocaleString("en-GB"),
    ])),
  },
};

const ref = (dir, para) => `Annex 2-A, Section ${dir === "eu" ? "C" : "D"}, paragraph ${para}`;
const freeFrom = (y) => (y === 1 ? "Duty-free at entry into force" : `Duty-free from year ${y}`);

function phased(dir, b, n, para, extra = "") {
  const shares = equalStages(n);
  return {
    kind: "phase",
    label: freeFrom(n + 1),
    explain: `Cut in ${n + 1} equal annual steps starting at entry into force; duty-free from 1 January of year ${n + 1}.${extra}`,
    ref: ref(dir, para),
    years: yearsFromShares(b, shares),
    first: rateAt(b, shares[0]),
    final: { rate: "0%", year: n + 1 },
  };
}

function euStaging(stage, b) {
  let m;
  if (stage === "A") {
    return { kind: "free", label: freeFrom(1), explain: "The duty is removed entirely when the agreement enters into force.", ref: ref("eu", "3(a)"), years: yearsFromShares(b, [0]), first: "0%", final: { rate: "0%", year: 1 } };
  }
  if ((m = stage.match(/^(GSP-)?B(3|5|7)$/))) {
    const n = Number(m[2]);
    const para = { 3: m[1] ? "3(e)" : "3(b)", 5: m[1] ? "3(f)" : "3(c)", 7: m[1] ? "3(g)" : "3(d)" }[n];
    return phased("eu", b, n, para, m[1] ? " If the EU's GSP rate for India on the day before entry into force is lower, that GSP rate applies until the end of year 7 (paragraph 2)." : "");
  }
  if (stage === "X") {
    return { kind: "none", label: "Excluded", explain: "No reduction. The EU's most-favoured-nation rate continues to apply.", ref: ref("eu", "4"), years: null, first: "MFN rate", final: { rate: "MFN rate", year: null } };
  }
  if (stage === "TR GSP") {
    return { kind: "cut", label: "Cut to the GSP rate", explain: "Reduced at entry into force to the GSP rate the EU applied on 1 January 2025.", ref: ref("eu", "5(a)"), years: null, first: "GSP rate of 1 January 2025", final: { rate: "GSP rate of 1 January 2025", year: 1 } };
  }
  if (stage === "TR EP") {
    return { kind: "cut", label: "Ad valorem part removed", explain: "The ad valorem part of the duty is removed at entry into force. The specific duty charged when the import price is below the entry price is kept.", ref: ref("eu", "5(b)"), years: null, first: "Entry-price duty only", final: { rate: "Entry-price duty only", year: 1 } };
  }
  if (stage === "TR EA" || stage === "TR EA-HSC") {
    return {
      kind: "cut",
      label: "Ad valorem part removed",
      explain: `The ad valorem part of the duty is removed at entry into force; the specific part is kept.${stage === "TR EA-HSC" ? " Goods with 70% or more sugar by weight fall under the PAPS-HSC quota instead." : ""}`,
      ref: ref("eu", stage === "TR EA" ? "5(c)" : "5(d)"),
      years: null,
      first: "Specific part only",
      final: { rate: "Specific part only", year: 1 },
    };
  }
  if (stage === "TR of 30 %") {
    return { kind: "cut", label: "Cut by 30%", explain: "Reduced to 70% of the base rate at entry into force.", ref: ref("eu", "5(g)"), years: yearsFromShares(b, [0.7]), first: rateAt(b, 0.7), final: { rate: rateAt(b, 0.7), year: 1 } };
  }
  if ((m = stage.match(/^TRQ-EU (.+)$/)) && EU_QUOTAS[m[1]]) {
    const q = EU_QUOTAS[m[1]];
    const inQuota = q.share !== undefined ? rateAt(b, q.share) : null;
    return {
      kind: "quota",
      label: inQuota ? `${inQuota} in quota` : "Tariff-rate quota",
      explain: `${q.text}${m[1] === "Steel" ? "" : " Outside the quota the MFN rate applies."}${
        q.fixedStart && b.kind === "av" && b.value < q.fixedStart ? ` The table sets fixed rates; on this line the MFN rate of ${pct(b.value)} is lower than the opening in-quota rate, so MFN stays the cheaper option until the table rate falls below it.` : ""
      }`,
      ref: ref("eu", q.para),
      link: q.link,
      years: null,
      quota: q.table || null,
      first: inQuota || "See quota terms",
      final: { rate: inQuota || "See quota terms", year: null },
    };
  }
  return null;
}

function inStaging(stage, b) {
  let m;
  if (stage === "EIF") {
    return { kind: "free", label: freeFrom(1), explain: "The duty is removed entirely when the agreement enters into force.", ref: ref("in", "2(a)"), years: yearsFromShares(b, [0]), first: "0%", final: { rate: "0%", year: 1 } };
  }
  if ((m = stage.match(/^E(5|7|10)$/))) {
    const n = Number(m[1]);
    return phased("in", b, n, { 5: "2(b)", 7: "2(c)", 10: "2(d)" }[n]);
  }
  if (stage.startsWith("TEP 10")) {
    const shares = [...Array(5).fill(null), ...range(6, (k) => (6 - k) / 6)];
    return {
      kind: "phase",
      label: freeFrom(11),
      explain: "No commitment for the first five years. From 1 January of year 6 the duty is cut in six equal steps and is duty-free from 1 January of year 11.",
      ref: ref("in", "2(e)"),
      years: yearsFromShares(b, shares),
      first: "No commitment",
      final: { rate: "0%", year: 11 },
    };
  }
  if ((m = stage.match(/^AB (10|7)$/))) {
    const n = Number(m[1]);
    const step = 35 / n;
    const rates = range(n + 1, (k) => roundAv(75 - step * (k - 1)));
    return {
      kind: "cut",
      label: `40% from year ${n + 1}`,
      explain: `Reduced to 75% at entry into force, then in ${n === 10 ? "10" : "seven"} equal annual steps to 40% from 1 January of year ${n + 1}.`,
      ref: ref("in", n === 10 ? "2(f)" : "2(g)"),
      years: yearsFromRates(rates),
      first: "75%",
      final: { rate: "40%", year: n + 1 },
    };
  }
  if ((m = stage.match(/^TR of (20|50) %$/))) {
    const share = 1 - Number(m[1]) / 100;
    return { kind: "cut", label: `Cut by ${m[1]}%`, explain: `Reduced to ${share * 100}% of the base rate at entry into force.`, ref: ref("in", m[1] === "20" ? "2(h)" : "2(i)"), years: yearsFromShares(b, [share]), first: rateAt(b, share), final: { rate: rateAt(b, share), year: 1 } };
  }
  if ((m = stage.match(/^R10 to ([\d.]+) % \(commencing from 6th Year\)$/))) {
    const z = parseFloat(m[1]);
    const years =
      b.kind === "av"
        ? [...Array(5).fill("No commitment"), ...range(6, (k) => pct(roundAv(b.value - ((b.value - z) * k) / 6)))].map((rate, i) => ({ year: i + 1, rate }))
        : null;
    return {
      kind: "cut",
      label: `${pct(z)} from year 11`,
      explain: `No commitment for the first five years. From 1 January of year 6 the duty is cut in six equal steps to ${pct(z)} from 1 January of year 11.`,
      ref: ref("in", "2(k)"),
      years,
      first: "No commitment",
      final: { rate: pct(z), year: 11 },
    };
  }
  if ((m = stage.match(/^R(\d+) to ([\d.]+) %$/))) {
    const steps = Number(m[1]) + 1;
    const z = parseFloat(m[2]);
    const years =
      b.kind === "av" && b.value > z
        ? yearsFromRates(range(steps, (k) => (k === steps ? z : roundAv(b.value - ((b.value - z) * k) / steps))))
        : null;
    return {
      kind: "cut",
      label: steps === 1 ? `${pct(z)} at entry into force` : `${pct(z)} from year ${steps}`,
      explain:
        steps === 1
          ? `Reduced to ${pct(z)} at entry into force.`
          : `Cut in ${steps} equal annual steps starting at entry into force, to ${pct(z)} from 1 January of year ${steps}.`,
      ref: ref("in", "2(j)"),
      years,
      first: years ? years[0].rate : pct(z),
      final: { rate: pct(z), year: steps },
    };
  }
  if (stage === "Wine") {
    const a = [75, 69, 62, 56, 49, 43, 36, 30];
    const c = [75, 67, 59, 51, 44, 36, 28, 20];
    return {
      kind: "cut",
      label: "20–30% from year 8",
      explain: "Depends on the CIF value per 750 ml. Below EUR 2.50: no concession. EUR 2.50 to under EUR 10: 75% in year 1, falling to 30% from year 8. EUR 10 or more: 75% falling to 20% from year 8.",
      ref: ref("in", "8"),
      years: null,
      quota: t(["Year", "Below EUR 2.50", "EUR 2.50–10", "EUR 10 or more"], wineRows(a, c)),
      tableTitle: "Rates by CIF value per 750 ml",
      first: "75% (from EUR 2.50 per 750 ml)",
      final: { rate: "30% or 20%", year: 8 },
    };
  }
  if (stage === "Other than Wine") {
    return {
      kind: "cut",
      label: "50% from year 11",
      explain: "Depends on the CIF value per 750 ml. Below USD 5: no concession. USD 5 or more: 100% in year 1, falling by 5 points a year to 50% from year 11.",
      ref: ref("in", "9"),
      years: yearsFromRates(range(11, (k) => 105 - 5 * k)),
      first: "100% (from USD 5 per 750 ml)",
      final: { rate: "50%", year: 11 },
    };
  }
  if ((m = stage.match(/^TRQ – (.+)$/)) && IN_QUOTAS[m[1]]) {
    const q = IN_QUOTAS[m[1]];
    const table = q.table || (q.rates && t(["Year", "Quota (tonnes)", "In-quota duty"], yearCol(q.rates.length, true).map((y, i) => [y, q.quota(i), pct(q.rates[i])])));
    const last = q.rates?.[q.rates.length - 1];
    return {
      kind: "quota",
      label: q.rates ? `${pct(last)} in quota` : "Tariff-rate quota",
      explain: q.text,
      ref: ref("in", q.para),
      years: null,
      quota: table || null,
      first: q.rates ? pct(q.rates[0]) : "See quota terms",
      final: { rate: q.rates ? pct(last) : "See quota terms", year: q.rates ? q.rates.length : null },
    };
  }
  if (stage === "EL") {
    return { kind: "none", label: "Excluded", explain: "Excluded from any commitment. India's applied rate continues to apply.", ref: ref("in", "2(o)"), years: null, first: "Applied rate", final: { rate: "Applied rate", year: null } };
  }
  return null;
}

const UNKNOWN = { kind: "other", label: "See the Annex", explain: "This staging category is explained in Annex 2-A.", ref: "Annex 2-A", years: null, first: "—", final: { rate: "—", year: null } };

export function stagingFor(dir, stage, base) {
  const b = parseBase(base);
  const result = (dir === "eu" ? euStaging(stage, b) : inStaging(stage, b)) || UNKNOWN;
  if (b.kind === "av" && b.value === 0 && (result.kind === "free" || result.kind === "phase")) {
    return { ...result, kind: "free", label: "Already duty-free", explain: "The base rate is already 0%; the agreement keeps this line at zero.", years: yearsFromShares(b, [0]), first: "0%", final: { rate: "0%", year: 1 } };
  }
  return result;
}

// Rates for years 1..HORIZON, for the CSV export. The last listed year carries forward.
export function yearRates(result) {
  if (!result.years) return Array(HORIZON).fill(result.final.rate);
  return range(HORIZON, (k) => result.years[Math.min(k, result.years.length) - 1].rate);
}
