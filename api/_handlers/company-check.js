// Verifies a company against two free public registers:
//   - EU VIES (VAT validity, name, address)
//   - GLEIF (legal entity identifier: legal name, jurisdiction, registration status)
// Called server-side because VIES does not allow browser (CORS) access.
// Non-members get FREE_ALLOWANCE['company-check'] lookups a month; members are not metered.

import { readAllowance, spendAllowance, publicAllowance } from '../_lib/membership.js';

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

  if (!vat && !lei) return { error: 'Provide a VAT number (with country) and/or an LEI' };
  if (vat && (!COUNTRY_RE.test(country) || !VAT_RE.test(vat))) {
    return { error: 'A valid two-letter country code and VAT number are required' };
  }
  if (lei && !LEI_RE.test(lei)) return { error: 'An LEI is 20 letters and digits' };
  return { country: vat ? country : null, vat: vat || null, lei: lei || null };
}

export async function lookupCompany({ country, vat, lei }) {
  const [vies, gleif] = await Promise.all([
    vat ? checkVies(country, vat) : null,
    lei ? checkGleif(lei) : null,
  ]);
  return { vies, gleif };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Express provides req.query; Vite's dev middleware does not, so fall back to the URL.
  const query = req.query ?? Object.fromEntries(new URL(req.url ?? '/', 'http://localhost').searchParams);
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

  const { vies, gleif } = await lookupCompany(parsed);

  // A check only counts when the registers answered.
  const outage = [vies, gleif].some((r) => r?.status === 'unavailable');
  const after = outage ? allowance : await spendAllowance(allowance);
  return res.status(200).json({ vies, gleif, allowance: publicAllowance(after) });
}
