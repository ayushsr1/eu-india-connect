// Verifies a company against public registers:
//   - EU VIES (VAT validity, name, address)
//   - GLEIF (legal entity identifier: legal name, jurisdiction, registration status)
//   - India's GSTN (GSTIN) and DGFT (importer-exporter code), through API Setu; see india-registers.js
// Called server-side because VIES does not allow browser (CORS) access and API Setu needs our key.
// Non-members get FREE_ALLOWANCE['company-check'] lookups a month; members are not metered.

import { readAllowance, spendAllowance, publicAllowance } from '../_lib/membership.js';
import { GSTIN_RE, IEC_RE, gstinChecksumOk, checkGstn, checkDgft, indiaRegistersConnected } from '../_lib/india-registers.js';

const VIES_BASE = 'https://ec.europa.eu/taxation_customs/vies/rest-api/ms';
const GLEIF_BASE = 'https://api.gleif.org/api/v1/lei-records';
const TIMEOUT_MS = 9000;

const COUNTRY_RE = /^[A-Z]{2}$/;
const VAT_RE = /^[A-Z0-9]{2,14}$/;
const LEI_RE = /^[A-Z0-9]{20}$/;

export async function checkVies(country, vat) {
  // VIES expects the number without the country prefix.
  const number = vat.startsWith(country) ? vat.slice(2) : vat;
  const url = `${VIES_BASE}/${encodeURIComponent(country)}/vat/${encodeURIComponent(number)}`;

  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) return { status: 'unavailable' };

    const json = await response.json();
    if (json.isValid === true) {
      return {
        status: 'valid',
        name: json.name && json.name !== '---' ? json.name : null,
        address: json.address && json.address !== '---' ? json.address.replace(/\s*\n\s*/g, ', ') : null,
        checkedAt: json.requestDate ?? new Date().toISOString(),
      };
    }

    // Member-state outages come back as errors, not as "invalid".
    if (/UNAVAILABLE|TIMEOUT|BUSY|ERROR/i.test(json.userError ?? '')) return { status: 'unavailable' };
    return { status: 'invalid', checkedAt: json.requestDate ?? new Date().toISOString() };
  } catch (error) {
    console.error('VIES check failed:', error.message);
    return { status: 'unavailable' };
  }
}

export async function checkGleif(lei) {
  try {
    const response = await fetch(`${GLEIF_BASE}/${encodeURIComponent(lei)}`, {
      headers: { Accept: 'application/vnd.api+json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.status === 404) return { status: 'not_found' };
    if (!response.ok) return { status: 'unavailable' };

    const { data } = await response.json();
    const entity = data?.attributes?.entity;
    const registration = data?.attributes?.registration;
    return {
      status: entity?.status === 'ACTIVE' && registration?.status === 'ISSUED' ? 'active' : 'inactive',
      legalName: entity?.legalName?.name ?? null,
      jurisdiction: entity?.jurisdiction ?? null,
      country: entity?.legalAddress?.country ?? null,
      registrationStatus: registration?.status ?? null,
      lastUpdate: registration?.lastUpdateDate ?? null,
    };
  } catch (error) {
    console.error('GLEIF check failed:', error.message);
    return { status: 'unavailable' };
  }
}

export function parseCompanyQuery(query = {}) {
  const country = String(query.country ?? '').trim().toUpperCase();
  const vat = String(query.vat ?? '').replace(/[\s.-]/g, '').toUpperCase();
  const lei = String(query.lei ?? '').trim().toUpperCase();
  const gstin = String(query.gstin ?? '').replace(/\s/g, '').toUpperCase();
  const iec = String(query.iec ?? '').replace(/\s/g, '').toUpperCase();

  if (!vat && !lei && !gstin && !iec) return { error: 'Provide a VAT number (with country), an LEI, a GSTIN or an IEC' };
  if (vat && (!COUNTRY_RE.test(country) || !VAT_RE.test(vat))) {
    return { error: 'A valid two-letter country code and VAT number are required' };
  }
  if (lei && !LEI_RE.test(lei)) return { error: 'An LEI is 20 letters and digits' };
  if (gstin && !GSTIN_RE.test(gstin)) return { error: 'A GSTIN is 15 characters, starting with two digits' };
  if (gstin && !gstinChecksumOk(gstin)) return { error: 'This GSTIN fails its check digit. Check it for a typo.' };
  if (iec && !IEC_RE.test(iec)) return { error: 'An IEC is 10 letters and digits' };
  return { country: vat ? country : null, vat: vat || null, lei: lei || null, gstin: gstin || null, iec: iec || null };
}

export async function lookupCompany({ country, vat, lei, gstin = null, iec = null }) {
  const [vies, gleif, gstn, dgft] = await Promise.all([
    vat ? checkVies(country, vat) : null,
    lei ? checkGleif(lei) : null,
    gstin ? checkGstn(gstin) : null,
    iec ? checkDgft(iec) : null,
  ]);
  return { vies, gleif, gstn, dgft };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Express provides req.query; Vite's dev middleware does not, so fall back to the URL.
  const query = req.query ?? Object.fromEntries(new URL(req.url ?? '/', 'http://localhost').searchParams);

  // Which registers this deployment can ask, so the page only offers what works.
  if (query.registers !== undefined) {
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).json({ india: indiaRegistersConnected() });
  }

  const parsed = parseCompanyQuery(query);
  if (parsed.error) return res.status(400).json({ error: parsed.error });

  // The answer carries the caller's own allowance, so it must never be shared by a cache.
  res.setHeader('Cache-Control', 'private, no-store');

  const allowance = await readAllowance(req, 'company-check');
  if (allowance.metered && allowance.remaining <= 0) {
    return res.status(402).json({
      error: `You have used your ${allowance.limit} free checks this month.`,
      allowance: publicAllowance(allowance),
    });
  }

  const registers = await lookupCompany(parsed);

  // A check only counts when the registers answered.
  const outage = Object.values(registers).some((r) => r?.status === 'unavailable' || r?.status === 'not_connected');
  const after = outage ? allowance : await spendAllowance(allowance);
  return res.status(200).json({ ...registers, allowance: publicAllowance(after) });
}
