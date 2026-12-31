// Indian company registers, reached through API Setu (MeitY's government API gateway):
//   GSTN  GST taxpayer register, looked up by GSTIN
//   DGFT  importer-exporter register, looked up by IEC
// Needs APISETU_CLIENT_ID and APISETU_API_KEY (from the API Setu partner portal); without them every
// lookup answers 'not_connected'. DGFT only grants access against its own permission letter, so it also
// needs APISETU_DGFT_ENABLED=1 once that subscription is approved. APISETU_BASE_URL can point at a relay with a fixed Indian IP if the
// API key is restricted to whitelisted addresses.
// Answers are passed straight to the caller and never stored. Only business-level fields are kept:
// PAN, contact details, directors' names and map coordinates are dropped here.

const DEFAULT_BASE = 'https://apisetu.gov.in';
const TIMEOUT_MS = 9000;
const GSTIN_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export const GSTIN_RE = /^\d{2}[A-Z0-9]{13}$/;
export const IEC_RE = /^[A-Z0-9]{10}$/;

// The 15th character of a GSTIN is a check digit over the first 14 (base-36, weights 1 and 2).
export function gstinChecksumOk(gstin) {
  if (!GSTIN_RE.test(gstin)) return false;
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const product = GSTIN_CHARS.indexOf(gstin[i]) * (i % 2 ? 2 : 1);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return GSTIN_CHARS[(36 - (sum % 36)) % 36] === gstin[14];
}

export function apisetuConfig(env = process.env) {
  const clientId = env.APISETU_CLIENT_ID?.trim();
  const apiKey = env.APISETU_API_KEY?.trim();
  if (!clientId || !apiKey) return null;
  const baseUrl = (env.APISETU_BASE_URL?.trim() || DEFAULT_BASE).replace(/\/+$/, '');
  return { clientId, apiKey, baseUrl };
}

export const indiaRegistersConnected = (env = process.env) => Boolean(apisetuConfig(env));

// "01/07/2017", "23062008" or "Jul 17, 1991 6:30:00 PM" to "2017-07-01".
export function isoDate(value) {
  const s = String(value ?? '').trim();
  const dmy = s.match(/^(\d{2})\/?(\d{2})\/?(\d{4})$/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  const parsed = s ? new Date(s) : null;
  if (!parsed || Number.isNaN(parsed.getTime())) return null;
  const pad = (n) => String(n).padStart(2, '0');
  return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
}

const clean = (v) => (typeof v === 'string' && v.trim() ? v.trim() : null);
const place = (...parts) => parts.map(clean).filter(Boolean).join(', ') || null;

// One register request. Returns { status } for anything other than a usable 200 answer.
async function ask(register, path, { env, fetchImpl }) {
  const config = apisetuConfig(env);
  if (!config) return { status: 'not_connected' };

  try {
    const response = await fetchImpl(`${config.baseUrl}${path}`, {
      headers: {
        Accept: 'application/json',
        'X-APISETU-CLIENTID': config.clientId,
        'X-APISETU-APIKEY': config.apiKey,
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // A well-formed number the register rejects is not a registered number.
    if (response.status === 404 || response.status === 400) return { status: 'not_found' };
    // A refusal is our set-up (key, pending subscription, IP whitelist), not the register being down,
    // so the page offers the official search instead of "try again shortly".
    if (response.status === 401 || response.status === 403) {
      const body = await response.json().catch(() => null);
      const reason = [body?.error, body?.errorDescription ?? body?.message].filter(Boolean).join(': ').slice(0, 200);
      console.error(`API Setu refused the ${register} request (${response.status}${reason ? `, ${reason}` : ''}): check the API key, the subscription and the IP whitelist.`);
      return { status: 'not_connected' };
    }
    if (!response.ok) return { status: 'unavailable' };
    const json = await response.json();
    if (/record_not_found/i.test(json?.error ?? '')) return { status: 'not_found' };
    return { json };
  } catch (error) {
    console.error(`${register} check failed:`, error.message);
    return { status: 'unavailable' };
  }
}

export async function checkGstn(gstin, { env = process.env, fetchImpl = fetch } = {}) {
  const { json, status } = await ask('GSTN', `/gstn/v2/taxpayers/${encodeURIComponent(gstin)}`, { env, fetchImpl });
  if (!json) return { status };
  const legalName = clean(json.legalNameOfBusiness);
  if (!legalName) return { status: 'unavailable' };

  const address = json.principalPlaceOfBusinessFields?.principalPlaceOfBusinessAddress ?? {};
  const activities = [...new Set([json.natureOfBusinessActivity].flat(2).map(clean).filter(Boolean))].slice(0, 5);
  const registerStatus = clean(json.gstnStatus);
  return {
    status: /^active$/i.test(registerStatus ?? '') ? 'active' : 'inactive',
    registerStatus,
    legalName,
    tradeName: clean(json.tradeName),
    constitution: clean(json.constitutionOfBusiness),
    taxpayerType: clean(json.taxpayerType ?? json.taxPayerType),
    registeredOn: isoDate(json.dateOfRegistration),
    cancelledOn: isoDate(json.dateOfCancellation),
    place: place(address.districtName || address.city || address.location, address.stateName),
    activities,
    checkedAt: new Date().toISOString(),
  };
}

export async function checkDgft(iec, { env = process.env, fetchImpl = fetch } = {}) {
  if (!/^(1|true|yes)$/i.test(env.APISETU_DGFT_ENABLED?.trim() ?? '')) return { status: 'not_connected' };
  const { json, status } = await ask('DGFT', `/dgft/v3/iec/${encodeURIComponent(iec)}`, { env, fetchImpl });
  if (!json) return { status };
  const legalName = clean(json.entityName);
  if (!legalName) return { status: 'unavailable' };

  // DGFT reports 0 for an IEC in normal standing; other codes (blacklisted, suspended, cancelled and
  // their reversals) are passed on as a number rather than guessed at.
  const code = json.iecStatus === '' || json.iecStatus == null ? null : Number(json.iecStatus);
  if (code !== 0) console.warn(`DGFT returned IEC status code ${json.iecStatus}`);
  return {
    status: code === 0 ? 'active' : 'flagged',
    statusCode: Number.isFinite(code) ? code : null,
    legalName,
    issuedOn: isoDate(json.iecIssueDate),
    place: place(json.city, json.state),
    checkedAt: new Date().toISOString(),
  };
}
