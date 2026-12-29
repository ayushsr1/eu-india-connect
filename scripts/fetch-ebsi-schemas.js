// Snapshot of EBSI's Trusted Schemas Registry for the credential types page
// (src/pages/tools/EbsiCredentialTypes.jsx). Run by hand, then commit the result:
//   node scripts/fetch-ebsi-schemas.js
// Behind a proxy that Node's fetch cannot use, set EBSI_CURL=1 to fetch with curl.

import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const TSR = "https://api-pilot.ebsi.eu/trusted-schemas-registry/v3/schemas";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../src/content/ebsiSchemas.json");
const REQUESTABLE = JSON.parse(fs.readFileSync(path.join(path.dirname(OUT), "../../api/_ebsi/services/schemas.json"), "utf8"));
const run = promisify(execFile);

async function getJson(url) {
  if (process.env.EBSI_CURL) {
    const { stdout } = await run("curl", ["-sgf", "--max-time", "30", url], { maxBuffer: 20 * 1024 * 1024 });
    return JSON.parse(stdout);
  }
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function listIds() {
  const ids = [];
  for (let page = 1; ; page += 1) {
    const data = await getJson(`${TSR}?page[size]=50&page[after]=${page}`);
    ids.push(...data.items.map((i) => i.schemaId));
    if (ids.length >= data.total || data.items.length === 0) return ids;
  }
}

// Every part of a schema that can describe the credential: the schema itself and its allOf/anyOf/oneOf.
function parts(schema) {
  const out = [schema];
  for (const key of ["allOf", "anyOf", "oneOf"]) {
    for (const s of schema?.[key] ?? []) if (s && typeof s === "object") out.push(...parts(s));
  }
  return out;
}

function typesOf(schema) {
  for (const p of parts(schema)) {
    const t = p.properties?.type;
    const value = t?.default ?? t?.const ?? t?.contains?.const ?? t?.items?.enum;
    const list = (Array.isArray(value) ? value : value ? [value] : []).filter((v) => typeof v === "string");
    const specific = list.filter((v) => !["VerifiableCredential", "VerifiableAttestation"].includes(v));
    if (specific.length) return list;
  }
  return [];
}

function fieldsOf(schema) {
  const names = new Set();
  for (const p of parts(schema)) {
    const subject = p.properties?.credentialSubject;
    for (const s of parts(subject ?? {})) Object.keys(s.properties ?? {}).forEach((k) => names.add(k));
  }
  names.delete("id");
  return [...names];
}

const clean = (s) => (typeof s === "string" ? s.replace(/\s+/g, " ").trim() : "");

// Business-first groups, tested in order. Anything about EBSI's own plumbing goes last.
const CATEGORIES = [
  ["trust", /verifiable (attestation|presentation)$|type extension|policy$|accredi[td]ation|authorisation|trust model|trusted nodes|status ?list|bitstring|key attestation|conformance|timestamp token/i],
  ["company", /legal (entity|person)|lpid|organi[sz]ation id|power-of-attorney|customs|importer|vat|business card|invoice|trade mark|kvk|btw|woonplaats|rsin|momentum|license grant|approved concept/i],
  ["work", /doctor|engineer|professional|medical|competence|pm2|hr\.ds|employment|work certificate|pda1|portable document a1/i],
  ["education", /academic|educat|europass|diploma|student|alliance|edufiable|nova ims|egas moniz|microcredential|enrolment|transcript|secondary|vocational/i],
  ["person", /pid|person identification|natural person|pda1|ehic|health insurance/i],
];
const categoryOf = (title) => CATEGORIES.find(([, re]) => re.test(title))?.[0] ?? "other";

// One entry per credential type: the schema versions registered under the same title, newest last.
function group(rows) {
  const byTitle = new Map();
  for (const row of rows) {
    const list = byTitle.get(row.title) ?? [];
    list.push(row);
    byTitle.set(row.title, list);
  }
  return [...byTitle.values()].map((versions) => {
    const latest = versions.at(-1);
    const richest = versions.reduce((a, b) => (b.fields.length >= a.fields.length ? b : a));
    return {
      title: latest.title,
      description: latest.description || richest.description,
      category: categoryOf(latest.title),
      fields: richest.fields.slice(0, 40),
      types: latest.types.length ? latest.types : richest.types,
      schemaId: latest.id,
      versions: versions.length,
      requestable: versions.find((v) => v.requestable)?.requestable ?? null,
    };
  });
}

async function main() {
  const ids = await listIds();
  console.log(`${ids.length} schemas`);
  const byId = Object.fromEntries(Object.entries(REQUESTABLE).map(([key, s]) => [s.schema_id, key]));
  const rows = [];
  let next = 0;
  async function worker() {
    while (next < ids.length) {
      const i = next++;
      const id = ids[i];
      try {
        const schema = await getJson(`${TSR}/${id}`);
        rows[i] = {
          id,
          title: clean(schema.title),
          description: clean(schema.description),
          types: typesOf(schema),
          fields: fieldsOf(schema),
          requestable: byId[id] ?? null,
        };
      } catch (err) {
        console.warn(`skip ${id}: ${err.message}`);
      }
      if ((i + 1) % 25 === 0) console.log(`${i + 1}/${ids.length}`);
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  const schemas = group(rows.filter((r) => r && r.title));
  fs.writeFileSync(OUT, `${JSON.stringify({ fetchedAt: new Date().toISOString().slice(0, 10), source: TSR, total: ids.length, schemas }, null, 1)}\n`);
  console.log(`wrote ${schemas.length} credential types to ${path.relative(process.cwd(), OUT)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
