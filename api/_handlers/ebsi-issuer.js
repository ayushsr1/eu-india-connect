// GET /api/ebsi/issuer?did=…  Where an issuer stands on EBSI's Trusted Issuers Registry, in plain terms:
// whether it is listed, in which role, who accredited it, which credentials it may issue, and until when.
// Reads the public pilot registry (no token needed) and keeps answers for a few minutes.

import { getMem, setMem } from '../_lib/cache.js';
import schemas from '../_ebsi/services/schemas.json' with { type: 'json' };

const TIR = 'https://api-pilot.ebsi.eu/trusted-issuers-registry/v5/issuers';
const TIMEOUT_MS = 8000;
const MAX_ATTRIBUTES = 10;
const DID_EBSI = /^did:ebsi:z[1-9A-HJ-NP-Za-km-z]{15,60}$/;
const DID_KEY = /^did:key:z[1-9A-HJ-NP-Za-km-z]{20,200}$/;
const GENERIC = new Set(['VerifiableCredential', 'VerifiableAttestation', 'VerifiableAuthorisation', 'VerifiableAccreditation']);
const ROLES = new Set(['RootTAO', 'TAO', 'TI', 'Revoked']);

const NAME_BY_SCHEMA = new Map(Object.values(schemas).map((s) => [s.schema_id, s.name]));

function payloadOf(jwt) {
  try {
    return JSON.parse(Buffer.from(String(jwt).split('.')[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

// "PowerOfAttorney" → "Power of attorney"; keeps acronyms ("LPID", "CT") as they are.
export function humanise(type) {
  const words = String(type)
    .replace(/^Verifiable(?=[A-Z])/, '')
    .split(/(?<=[a-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/)
    .map((w, i) => (w === w.toUpperCase() || i === 0 ? w : w.toLowerCase()));
  return words.join(' ');
}

function credentialName({ schemaId, types }) {
  const id = String(schemaId ?? '').split('/').pop();
  if (NAME_BY_SCHEMA.has(id)) return NAME_BY_SCHEMA.get(id);
  const specific = (types ?? []).filter((t) => !GENERIC.has(t)).pop();
  return specific ? humanise(specific) : null;
}

// One registry attribute (one accreditation) → { role, accreditedBy, root, mayIssue, validUntil }.
export function readAttribute(did, attribute) {
  const vc = payloadOf(attribute?.body)?.vc ?? {};
  const role = ROLES.has(attribute?.issuerType) ? attribute.issuerType : 'Unknown';
  const mayIssue = [...new Set((vc.credentialSubject?.accreditedFor ?? []).map(credentialName).filter(Boolean))];
  return {
    role,
    accreditedBy: attribute?.tao && attribute.tao !== did ? attribute.tao : null,
    root: attribute?.rootTao && attribute.rootTao !== did ? attribute.rootTao : null,
    mayIssue,
    validUntil: vc.expirationDate || vc.validUntil || null,
  };
}

async function getJson(url, fetchJson) {
  const response = await fetchJson(url);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`EBSI answered ${response.status}`);
  return response.json();
}

const defaultFetch = (url) => fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), headers: { Accept: 'application/json' } });

export async function issuerStanding(input, { fetchJson = defaultFetch } = {}) {
  const did = String(input ?? '').trim();
  if (DID_KEY.test(did)) return { did, listed: false, kind: 'key' };
  if (!DID_EBSI.test(did)) return null;

  const issuer = await getJson(`${TIR}/${did}`, fetchJson);
  if (!issuer) return { did, listed: false, kind: 'ebsi' };

  const list = issuer.hasAttributes ? await getJson(`${TIR}/${did}/attributes?page[size]=${MAX_ATTRIBUTES}`, fetchJson) : null;
  const attributes = await Promise.all(
    (list?.items ?? []).slice(0, MAX_ATTRIBUTES).map(async (item) => {
      const detail = await getJson(item.href ?? `${TIR}/${did}/attributes/${item.id}`, fetchJson);
      return detail?.attribute ? readAttribute(did, detail.attribute) : null;
    }),
  );
  return { did, listed: true, kind: 'ebsi', accreditations: attributes.filter(Boolean) };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Use GET.' });
  const did = String(req.query?.did ?? '').trim();
  const key = `ebsi-issuer:${did}`;
  const cached = getMem(key);
  if (cached) return res.json(cached);
  try {
    const standing = await issuerStanding(did);
    if (!standing) return res.status(400).json({ error: 'Enter a did:ebsi or did:key identifier.' });
    setMem(key, standing);
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.json(standing);
  } catch (error) {
    console.error('EBSI issuer lookup failed:', error.message);
    return res.status(502).json({ error: 'EBSI could not be reached. Try again in a minute.' });
  }
}
