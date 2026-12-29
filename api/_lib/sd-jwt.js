// SD-JWT credentials (IETF SD-JWT, SD-JWT VC), the format EU Digital Identity wallets use for PID and
// other attestations: <issuer JWT>~<disclosure>~…~<key-binding JWT>.
//
// A presentation is accepted when:
//   - the issuer's signature checks out, with a key that belongs to the issuer named in `iss`: from its
//     DID document (did:ebsi, did:key, did:jwk), from an X.509 certificate in the header (x5c) issued
//     to its host, or from its published keys (/.well-known/jwt-vc-issuer, for an https issuer);
//   - every disclosed claim is one the issuer signed (its digest is in the credential);
//   - the key-binding JWT is signed by the holder key bound in the credential (cnf), names this site
//     as audience, carries the request's nonce, and covers exactly these disclosures (sd_hash);
//   - the credential is within its validity dates.
// Errors carry `kind`: 'refused' (not a valid presentation), 'failed' (the credential does not pass)
// or 'unchecked' (the issuer's keys could not be fetched).

import crypto from 'node:crypto';
import { compactVerify, decodeProtectedHeader, importJWK } from 'jose';
import { resolveDid } from '../_ebsi/resolveDid.js';

const ALGORITHMS = ['ES256', 'ES384', 'ES512', 'ES256K', 'EdDSA', 'RS256', 'PS256'];
const HASHES = { 'sha-256': 'sha256', 'sha-384': 'sha384', 'sha-512': 'sha512' };
const SKEW_S = 300;
const FETCH_TIMEOUT_MS = 8000;

export class SdJwtError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = 'SdJwtError';
    this.kind = kind;
  }
}

const refuse = (message) => new SdJwtError('refused', message);
const fail = (message) => new SdJwtError('failed', message);
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const b64json = (part) => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
const digest = (alg, text) => crypto.createHash(alg).update(text, 'ascii').digest('base64url');

// An SD-JWT always has a '~' after the issuer JWT; a plain JWT never does.
export const isSdJwt = (token) => typeof token === 'string' && /^[\w-]+\.[\w-]+\.[\w-]+~/.test(token.trim());

export function parseSdJwt(token) {
  const parts = String(token).trim().split('~');
  const [issuerJwt] = parts;
  const kbJwt = parts.at(-1) || null;
  const disclosures = parts.slice(1, -1).filter(Boolean);
  let parsed;
  try {
    parsed = {
      issuerJwt,
      header: decodeProtectedHeader(issuerJwt),
      payload: b64json(issuerJwt.split('.')[1]),
      disclosures,
      kbJwt,
      kbHeader: kbJwt ? decodeProtectedHeader(kbJwt) : null,
      kbPayload: kbJwt ? b64json(kbJwt.split('.')[1]) : null,
      // What the key-binding JWT's sd_hash covers: everything before it, final '~' included.
      presented: kbJwt ? token.trim().slice(0, token.trim().lastIndexOf('~') + 1) : token.trim(),
    };
  } catch {
    throw refuse('This is not a readable SD-JWT.');
  }
  if (!isObject(parsed.payload) || (kbJwt && !isObject(parsed.kbPayload))) throw refuse('This is not a readable SD-JWT.');
  return parsed;
}

// Rebuilds the claims from the issuer-signed payload and the disclosures shown.
export function disclose(payload, disclosures, hashAlg = 'sha256') {
  const byDigest = new Map();
  for (const text of disclosures) {
    let decoded;
    try {
      decoded = b64json(text);
    } catch {
      throw refuse('A disclosure is not readable.');
    }
    if (!Array.isArray(decoded) || decoded.length < 2 || decoded.length > 3) throw refuse('A disclosure is malformed.');
    const key = digest(hashAlg, text);
    if (byDigest.has(key)) throw refuse('A disclosure is repeated.');
    byDigest.set(key, decoded);
  }
  const used = new Set();
  const disclosed = [];

  const walk = (value) => {
    if (Array.isArray(value)) {
      return value.flatMap((item) => {
        if (item && typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length === 1 && '...' in item) {
          const found = byDigest.get(item['...']);
          if (!found || found.length !== 2) return [];
          used.add(item['...']);
          return [walk(found[1])];
        }
        return [walk(item)];
      });
    }
    if (!value || typeof value !== 'object') return value;
    const out = {};
    for (const [name, inner] of Object.entries(value)) {
      if (name !== '_sd' && name !== '_sd_alg') out[name] = walk(inner);
    }
    for (const hash of Array.isArray(value._sd) ? value._sd : []) {
      const found = byDigest.get(hash);
      if (!found || found.length !== 3) continue;
      const [, name, inner] = found;
      if (name === '_sd' || name === '...' || name in out) throw refuse(`The disclosed claim "${name}" clashes with a signed one.`);
      used.add(hash);
      disclosed.push(name);
      out[name] = walk(inner);
    }
    return out;
  };

  const claims = walk(payload);
  if (used.size !== byDigest.size) throw refuse('A disclosed claim was not signed by the issuer.');
  return { claims, disclosed };
}

async function fetchJson(url) {
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS), headers: { Accept: 'application/json' } });
  } catch {
    throw new SdJwtError('unchecked', 'The issuer\'s keys could not be fetched.');
  }
  if (!response.ok) throw fail(`The issuer publishes no keys at ${url}.`);
  try {
    return await response.json();
  } catch {
    throw fail(`The issuer's keys at ${url} are unreadable.`);
  }
}

async function importKey(jwk, alg) {
  try {
    return await importJWK(jwk, alg);
  } catch {
    throw fail('The issuer\'s key is unreadable.');
  }
}

function didJwk(did) {
  try {
    return b64json(did.slice('did:jwk:'.length).split('#')[0]);
  } catch {
    return null;
  }
}

// The public key the issuer signed with, and how it was found. The key must belong to the issuer
// named in `iss`, so a credential cannot claim a trusted issuer while being signed with another key:
//   iss is a DID     the key comes from that DID; a `kid` naming any other DID is refused
//   x5c certificate  for an https `iss`, the certificate must be issued to that host; without `iss`
//                    the certificate's subject is the issuer
//   iss is https     the key comes from the issuer's own /.well-known/jwt-vc-issuer
export async function issuerKey(header, payload, { getJson = fetchJson, resolve = resolveDid } = {}) {
  const iss = typeof payload.iss === 'string' ? payload.iss : '';
  const kid = typeof header.kid === 'string' ? header.kid : '';

  if (iss.startsWith('did:')) {
    // The kid may only pick one of the issuer's own keys: a full DID URL must be the issuer's DID.
    const kidDid = kid.includes(':') ? kid.split('#')[0] : null;
    if (kidDid && kidDid !== iss) throw fail('The credential was signed with a key that is not its issuer\'s.');
    if (iss.startsWith('did:jwk:')) {
      const jwk = didJwk(iss);
      if (!jwk) throw fail('The issuer\'s did:jwk is unreadable.');
      return { key: await importKey(jwk, header.alg), source: 'did', issuer: iss };
    }
    let result;
    try {
      result = await resolve(iss);
    } catch {
      throw new SdJwtError('unchecked', `${iss} could not be resolved.`);
    }
    const methods = (result?.didDocument?.verificationMethod ?? []).filter((m) => typeof m?.id === 'string');
    const fragment = kid.includes('#') ? `#${kid.split('#').pop()}` : kid && !kidDid ? `#${kid}` : null;
    const method = fragment ? methods.find((m) => m.id === `${iss}${fragment}` || m.id === fragment || m.id.endsWith(fragment)) : methods[0];
    if (!method?.publicKeyJwk) throw fail(`${iss} has no key "${kid || 'for this credential'}".`);
    return { key: await importKey(method.publicKeyJwk, header.alg), source: 'did', issuer: iss };
  }

  if (Array.isArray(header.x5c) && header.x5c[0]) {
    let cert;
    try {
      cert = new crypto.X509Certificate(Buffer.from(header.x5c[0], 'base64'));
    } catch {
      throw fail('The issuer\'s certificate is unreadable.');
    }
    const now = Date.now();
    if (new Date(cert.validTo).getTime() < now || new Date(cert.validFrom).getTime() > now) throw fail('The issuer\'s certificate is not valid today.');
    const subject = cert.subject.replace(/\n/g, ', ');
    if (!iss) return { key: cert.publicKey, source: 'x509', issuer: subject, subject };
    let host = null;
    try {
      host = iss.startsWith('https://') ? new URL(iss).hostname : null;
    } catch {
      host = null;
    }
    const names = (cert.subjectAltName ?? '').split(/,\s*/);
    if (!host || !(names.includes(`DNS:${host}`) || names.includes(`URI:${iss}`))) throw fail('The issuer\'s certificate was issued to someone else.');
    return { key: cert.publicKey, source: 'x509', issuer: iss, subject };
  }

  if (iss.startsWith('https://')) {
    let url;
    try {
      url = new URL(iss);
    } catch {
      throw fail('The issuer\'s address is not valid.');
    }
    const meta = await getJson(`${url.origin}/.well-known/jwt-vc-issuer${url.pathname === '/' ? '' : url.pathname.replace(/\/$/, '')}`);
    if (meta?.issuer && meta.issuer !== iss) throw fail('The issuer\'s published metadata names another issuer.');
    const jwks = meta?.jwks ?? (meta?.jwks_uri ? await getJson(meta.jwks_uri) : null);
    const jwk = (Array.isArray(jwks?.keys) ? jwks.keys : []).find((k) => (kid ? k?.kid === kid : true));
    if (!jwk) throw fail(`The issuer publishes no key "${kid}".`);
    return { key: await importKey(jwk, header.alg), source: 'https', issuer: iss };
  }
  throw fail('The credential does not say how to find its issuer\'s key.');
}

const asList = (value) => (Array.isArray(value) ? value : [value]);

function checkDates(claims, nowS) {
  if (typeof claims.exp === 'number' && claims.exp + SKEW_S < nowS) throw new SdJwtError('failed', 'The credential has expired.');
  if (typeof claims.nbf === 'number' && claims.nbf - SKEW_S > nowS) throw new SdJwtError('failed', 'The credential is not valid yet.');
}

// Verifies an SD-JWT presentation. `audience` is one accepted value or a list of them; with a
// `nonce`, a key-binding JWT is required. `maxAgeS` bounds how old the key-binding JWT may be.
export async function verifySdJwt(token, { audience, nonce, maxAgeS = 3600, now = Date.now(), keyFor = issuerKey } = {}) {
  const parsed = parseSdJwt(token);
  const { header, payload, disclosures, kbJwt, kbHeader, kbPayload } = parsed;
  if (!ALGORITHMS.includes(header.alg)) throw refuse(`The signature algorithm "${header.alg}" is not accepted.`);
  const sdAlg = payload._sd_alg ?? 'sha-256';
  const hashAlg = Object.hasOwn(HASHES, sdAlg) ? HASHES[sdAlg] : null;
  if (!hashAlg) throw refuse(`The digest algorithm "${sdAlg}" is not supported.`);

  const issuer = await keyFor(header, payload);
  try {
    await compactVerify(parsed.issuerJwt, issuer.key, { algorithms: ALGORITHMS });
  } catch {
    throw new SdJwtError('failed', 'The issuer\'s signature does not check out.');
  }

  const { claims, disclosed } = disclose(payload, disclosures, hashAlg);
  const nowS = Math.floor(now / 1000);
  checkDates(claims, nowS);

  let keyBound = false;
  if (kbJwt) {
    if (kbHeader.typ !== 'kb+jwt') throw refuse('The key-binding JWT has the wrong type.');
    if (!claims.cnf?.jwk) throw refuse('The credential is not bound to a holder key.');
    try {
      await compactVerify(kbJwt, await importJWK(claims.cnf.jwk, kbHeader.alg), { algorithms: ALGORITHMS });
    } catch {
      throw refuse('The holder\'s signature does not check out.');
    }
    if (kbPayload.sd_hash !== digest(hashAlg, parsed.presented)) throw refuse('The presentation was altered after the holder signed it.');
    if (nonce !== undefined && kbPayload.nonce !== nonce) throw refuse('This presentation was not made for this request.');
    if (audience !== undefined && !asList(kbPayload.aud).some((aud) => asList(audience).includes(aud))) {
      throw refuse('This presentation was made for another website.');
    }
    if (typeof kbPayload.iat !== 'number' || kbPayload.iat - SKEW_S > nowS || (maxAgeS && kbPayload.iat < nowS - maxAgeS)) {
      throw refuse('The holder\'s signature is not current.');
    }
    keyBound = true;
  } else if (nonce !== undefined) {
    throw refuse('The holder did not sign this presentation (no key-binding JWT).');
  }

  const { cnf: _cnf, ...visible } = claims;
  return {
    issuer: issuer.issuer ?? null,
    issuerKey: issuer.source,
    vct: typeof claims.vct === 'string' ? claims.vct : null,
    claims: visible,
    disclosed,
    keyBound,
    expiresAt: typeof claims.exp === 'number' ? new Date(claims.exp * 1000).toISOString() : null,
  };
}
