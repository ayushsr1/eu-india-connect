// Signs and verifies EU–India Connect attestations.
// Format: W3C Verifiable Credential (VCDM 1.1) encoded as a JWT, signed ES256.
// The public key is published in a did:web document so anyone can verify
// a token without trusting this server.

import { importJWK, SignJWT, jwtVerify, decodeProtectedHeader, errors as joseErrors } from 'jose';
import { createHash, randomBytes } from 'node:crypto';

export const ISSUER_DID = process.env.ATTEST_ISSUER_DID || 'did:web:euindiaconnect.com';
export const SITE_URL = (process.env.SITE_URL || 'https://euindiaconnect.com').replace(/\/+$/, '');
export const KEY_ID = `${ISSUER_DID}#key-1`;

export const ATTESTATION_TYPES = {
  company_register: 'CompanyRegisterAttestation',
  adviser_verified: 'AdviserVerificationAttestation',
  member_credential: 'MemberCredentialAttestation',
};

export class AttestConfigError extends Error {}

let keysPromise;

export function loadKeys() {
  if (!keysPromise) {
    keysPromise = (async () => {
      const raw = process.env.ATTEST_PRIVATE_JWK;
      if (!raw) throw new AttestConfigError('ATTEST_PRIVATE_JWK is not configured');

      let jwk;
      try {
        jwk = JSON.parse(raw);
      } catch {
        throw new AttestConfigError('ATTEST_PRIVATE_JWK is not valid JSON');
      }
      if (jwk.kty !== 'EC' || jwk.crv !== 'P-256' || !jwk.d || !jwk.x || !jwk.y) {
        throw new AttestConfigError('ATTEST_PRIVATE_JWK must be a private EC P-256 JWK');
      }

      const publicJwk = { kty: 'EC', crv: 'P-256', x: jwk.x, y: jwk.y };
      return {
        privateKey: await importJWK({ ...publicJwk, d: jwk.d }, 'ES256'),
        publicKey: await importJWK(publicJwk, 'ES256'),
        publicJwk,
      };
    })();
    // A misconfiguration should not be cached for the life of the process.
    keysPromise.catch(() => { keysPromise = undefined; });
  }
  return keysPromise;
}

export async function didDocument() {
  const { publicJwk } = await loadKeys();
  return {
    '@context': ['https://www.w3.org/ns/did/v1', 'https://w3id.org/security/suites/jws-2020/v1'],
    id: ISSUER_DID,
    verificationMethod: [
      { id: KEY_ID, type: 'JsonWebKey2020', controller: ISSUER_DID, publicKeyJwk: publicJwk },
    ],
    assertionMethod: [KEY_ID],
  };
}

export function newAttestationId() {
  return randomBytes(9).toString('base64url');
}

export function sha256Hex(value) {
  return createHash('sha256').update(value).digest('hex');
}

export function verifyUrl(id) {
  return `${SITE_URL}/verify/${id}`;
}

export function idFromJti(jti) {
  const match = typeof jti === 'string' && jti.match(/\/verify\/([A-Za-z0-9_-]{6,32})$/);
  return match ? match[1] : null;
}

export async function signAttestation({ id, type, subject, expiresAt = null }) {
  const vcType = ATTESTATION_TYPES[type];
  if (!vcType) throw new Error(`Unknown attestation type: ${type}`);

  const { privateKey } = await loadKeys();
  const issuedAt = new Date();
  const iat = Math.floor(issuedAt.getTime() / 1000);
  const url = verifyUrl(id);

  const vc = {
    '@context': ['https://www.w3.org/2018/credentials/v1'],
    id: url,
    type: ['VerifiableCredential', vcType],
    issuer: ISSUER_DID,
    issuanceDate: issuedAt.toISOString(),
    ...(expiresAt ? { expirationDate: expiresAt.toISOString() } : {}),
    credentialSubject: subject,
    credentialStatus: { id: `${SITE_URL}/api/attest/${id}`, type: 'EuIndiaConnectStatusEndpoint' },
  };

  const jwt = new SignJWT({ vc })
    .setProtectedHeader({ alg: 'ES256', typ: 'JWT', kid: KEY_ID })
    .setIssuer(ISSUER_DID)
    .setJti(url)
    .setIssuedAt(iat)
    .setNotBefore(iat);
  if (subject?.id) jwt.setSubject(subject.id);
  if (expiresAt) jwt.setExpirationTime(Math.floor(expiresAt.getTime() / 1000));

  return { jwt: await jwt.sign(privateKey), issuedAt, url };
}

// Returns { signature: 'valid' | 'expired' | 'invalid', payload|null, error|null }.
// An expired token still had a valid signature, so its payload is returned.
export async function verifyAttestation(token) {
  if (typeof token !== 'string' || token.split('.').length !== 3) {
    return { signature: 'invalid', payload: null, error: 'Not a signed token' };
  }

  try {
    const header = decodeProtectedHeader(token);
    if (header.alg !== 'ES256' || header.kid !== KEY_ID) {
      return { signature: 'invalid', payload: null, error: 'Token was not signed with the EU–India Connect key' };
    }
    const { publicKey } = await loadKeys();
    const { payload } = await jwtVerify(token, publicKey, { issuer: ISSUER_DID, algorithms: ['ES256'] });
    return { signature: 'valid', payload, error: null };
  } catch (err) {
    if (err instanceof AttestConfigError) throw err;
    if (err instanceof joseErrors.JWTExpired) {
      return { signature: 'expired', payload: err.payload, error: 'Attestation has expired' };
    }
    return { signature: 'invalid', payload: null, error: 'Signature does not match' };
  }
}
