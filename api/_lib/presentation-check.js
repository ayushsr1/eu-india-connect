// Checks a presentation a wallet posted: the holder's signature, that it was made for us (audience,
// nonce), and the credential inside it (issuer signature, dates, and the issuer's standing).
// Three formats are accepted:
//   jwt-vc      EBSI's VCDM 1.1 JWT presentation (jwt_vp / jwt_vc_json)
//   jwt-vcdm2   EBSI's VCDM 2.0 presentation (vp+jwt, credentials enveloped as vc+jwt)
//   sd-jwt      an SD-JWT credential with key binding (dc+sd-jwt / vc+sd-jwt), as EU wallets send
// The outcome is one of:
//   verified  everything checks out
//   failed    the presentation is the holder's own, but a credential inside did not pass
//   refused   the presentation itself is not valid (unsigned, wrong audience, holder mismatch…)
//   unchecked the issuer's registry could not be reached; the answer can be checked again later

import { verifyPresentationJwt as verifyVcdm11 } from '@europeum-ebsi/verifiable-presentation/vcdm11.js';
import { verifyPresentationJwt as verifyVcdm20 } from '@europeum-ebsi/verifiable-presentation/vcdm20.js';
import { ebsiConfig } from './ebsi-config.js';
import { isSdJwt, parseSdJwt, SdJwtError, verifySdJwt } from './sd-jwt.js';

const CREDENTIAL_FAILED = 'VC JWT validation failed.';
const INVALID = new Set(['ValidationError', 'JsonSchemaValidationError']);
const ENVELOPE = 'data:application/vc+jwt,';

function payloadOf(jwt) {
  try {
    return JSON.parse(Buffer.from(String(jwt).split('.')[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function headerOf(jwt) {
  try {
    return JSON.parse(Buffer.from(String(jwt).split('.')[0], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

// A wallet may post vp_token as one string, a list, or (DCQL) an object keyed by query id whose
// values are strings or lists, sometimes JSON-encoded inside a form field. All presentations, in order.
export function presentationsIn(vpToken) {
  let value = vpToken;
  if (typeof value === 'string') {
    const text = value.trim();
    if (!/^[[{"]/.test(text)) return text ? [text] : [];
    try {
      value = JSON.parse(text);
    } catch {
      return [];
    }
  }
  if (typeof value === 'string') return presentationsIn(value);
  if (Array.isArray(value)) return value.flatMap(presentationsIn);
  if (value && typeof value === 'object') return Object.values(value).flatMap(presentationsIn);
  return [];
}

export function formatOf(token) {
  if (isSdJwt(token)) return 'sd-jwt';
  if (String(token ?? '').split('.').length !== 3) return null;
  const header = headerOf(token);
  const payload = payloadOf(token);
  if (!header || !payload) return null;
  if (header.typ === 'vp+jwt' || (!payload.vp && payload.type && payload['@context'])) return 'jwt-vcdm2';
  return 'jwt-vc';
}

// The nonce the holder signed: in the JWT for JWT presentations, in the key-binding JWT for SD-JWT.
export function nonceOf(token) {
  const format = formatOf(token);
  if (format === 'sd-jwt') {
    try {
      return parseSdJwt(token).kbPayload?.nonce ?? null;
    } catch {
      return null;
    }
  }
  return format ? payloadOf(token)?.nonce ?? null : null;
}

export function holderOf(token) {
  if (formatOf(token) === 'sd-jwt') {
    try {
      return parseSdJwt(token).payload.sub ?? null;
    } catch {
      return null;
    }
  }
  const payload = payloadOf(token);
  return payload?.iss || payload?.sub || payload?.vp?.holder || payload?.holder || null;
}

const credentialJwt = (vc) => (typeof vc === 'string' ? vc : typeof vc?.id === 'string' && vc.id.startsWith(ENVELOPE) ? vc.id.slice(ENVELOPE.length) : null);

// The credentials inside a JWT presentation, as decoded payloads.
function credentialsIn(token) {
  const payload = payloadOf(token) ?? {};
  const list = payload.vp?.verifiableCredential ?? payload.verifiableCredential ?? [];
  return (Array.isArray(list) ? list : [list]).map(credentialJwt).filter(Boolean).map(payloadOf).filter(Boolean);
}

function issuerOf(vc) {
  const issuer = vc.iss || vc.vc?.issuer || vc.issuer;
  return typeof issuer === 'string' ? issuer : issuer?.id ?? null;
}

function schemaIdsOf(vc) {
  const schema = vc.vc?.credentialSchema ?? vc.credentialSchema;
  return (Array.isArray(schema) ? schema : [schema]).map((s) => s?.id).filter((id) => typeof id === 'string');
}

// Whether a credential is the one asked for. EBSI schema ids appear bare, at the end of a registry
// URL (…/schemas/<id>) or of an EBSI URI (…:<id>); SD-JWT credentials name their type in `vct`,
// which may also be one of the `alsoTypes` EU wallets use for the same credential.
export function matchesSchema(ids, schemaId, alsoTypes = []) {
  if (!schemaId) return null;
  return ids.some((id) => typeof id === 'string' && (id === schemaId || id.endsWith(`/${schemaId}`) || id.endsWith(`:${schemaId}`) || alsoTypes.includes(id)));
}

export function classify(error) {
  if (error instanceof SdJwtError) return { outcome: error.kind, reason: error.message };
  const message = error instanceof Error ? error.message : String(error ?? '');
  if (message.startsWith(CREDENTIAL_FAILED)) {
    return { outcome: 'failed', reason: message.slice(CREDENTIAL_FAILED.length).trim() || 'A credential did not pass.' };
  }
  if (INVALID.has(error?.name)) return { outcome: 'refused', reason: message };
  return { outcome: 'unchecked', reason: 'EBSI could not be reached to check it.' };
}

// `audience` is the value a JWT presentation must name; SD-JWT key binding may name any of `audiences`.
export async function checkPresentation(token, audience, { audiences = [audience], nonce, schemaId, vcts = [], sdJwt = verifySdJwt } = {}) {
  const format = formatOf(token);
  try {
    if (format === 'sd-jwt') {
      const result = await sdJwt(token, { audience: audiences, nonce });
      const match = matchesSchema([result.vct].filter(Boolean), schemaId, vcts);
      return {
        outcome: 'verified',
        format,
        issuers: [result.issuer].filter(Boolean),
        issuerKey: result.issuerKey,
        type: result.vct,
        disclosed: result.disclosed,
        ...(match === null ? {} : { matchesRequest: match }),
      };
    }
    const named = [payloadOf(token)?.aud].flat().find((aud) => audiences.includes(aud)) ?? audience;
    if (format === 'jwt-vcdm2') await verifyVcdm20(token, named, ebsiConfig, { proofPurpose: 'authentication' });
    else await verifyVcdm11(token, named, ebsiConfig, { proofPurpose: 'authentication' });
    const credentials = credentialsIn(token);
    const match = matchesSchema(credentials.flatMap(schemaIdsOf), schemaId);
    return {
      outcome: 'verified',
      format: format ?? 'jwt-vc',
      issuers: [...new Set(credentials.map(issuerOf).filter(Boolean))],
      ...(match === null ? {} : { matchesRequest: match }),
    };
  } catch (error) {
    // SD-JWT checks are local apart from fetching the issuer's keys, which raise SdJwtError; anything
    // else means the token is malformed, and must not count as an answer that "could not be checked".
    if (format === 'sd-jwt' && !(error instanceof SdJwtError)) return { outcome: 'refused', reason: 'This is not a valid SD-JWT presentation.', format };
    return { ...classify(error), ...(format ? { format } : {}) };
  }
}
