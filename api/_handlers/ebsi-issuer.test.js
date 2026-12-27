import assert from "node:assert/strict";
import test from "node:test";
import { humanise, issuerStanding } from "./ebsi-issuer.js";

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const TIR = "https://api-pilot.ebsi.eu/trusted-issuers-registry/v5/issuers";
const ISSUER = "did:ebsi:zu6t3tuoJkJ8vJ9a3FjGTc1";
const TAO = "did:ebsi:z25ZZFS7FweHsm9MX2Qvc6oFcztF9Z";

// The shapes the pilot registry returned for this issuer (a Power of Attorney issuer, accreditation expired).
const registry = {
  [`${TIR}/${ISSUER}`]: { did: ISSUER, hasAttributes: true, attributes: `${TIR}/${ISSUER}/attributes` },
  [`${TIR}/${ISSUER}/attributes?page[size]=10`]: { items: [{ id: "389b", href: `${TIR}/${ISSUER}/attributes/389b` }], total: 1 },
  [`${TIR}/${ISSUER}/attributes/389b`]: {
    did: ISSUER,
    attribute: {
      issuerType: "TI",
      tao: TAO,
      rootTao: TAO,
      body: `${b64({ alg: "ES256" })}.${b64({
        iss: TAO,
        vc: {
          type: ["VerifiableCredential", "VerifiableAttestation", "VerifiableAccreditation", "VerifiableAccreditationToAttest"],
          expirationDate: "2025-05-01T00:00:00Z",
          credentialSubject: { id: ISSUER, accreditedFor: [{ schemaId: "https://example/schemas/zUnknown", types: ["VerifiableCredential", "VerifiableAuthorisation", "PowerOfAttorney"] }] },
        },
      })}.sig`,
    },
  },
};
const fetchJson = async (url) => (url in registry ? { ok: true, status: 200, json: async () => registry[url] } : { ok: false, status: 404 });

test("an accredited issuer is described in plain terms, with who accredited it and until when", async () => {
  assert.deepEqual(await issuerStanding(ISSUER, { fetchJson }), {
    did: ISSUER,
    listed: true,
    kind: "ebsi",
    accreditations: [{ role: "TI", accreditedBy: TAO, root: TAO, mayIssue: ["Power of attorney"], validUntil: "2025-05-01T00:00:00Z" }],
  });
});

test("unlisted, personal-key and malformed identifiers are told apart", async () => {
  assert.deepEqual(await issuerStanding("did:ebsi:zZeKyEJfUTGwajhNyNX928a", { fetchJson }), { did: "did:ebsi:zZeKyEJfUTGwajhNyNX928a", listed: false, kind: "ebsi" });
  const key = "did:key:z2dmzD81cgPx8Vki7JbuuMmFYrWPgYoytykUZ3eyqht1j9KbsEYvdrjxMjQ4tpnje9BDBTzuNDP3knn6qLZErzd4bJ5go2CChoPjd5GAH3zpFJP5fuwSk66U5Pq6EhF4nKnHzDnznEP8fX99nZGgwbAh1o7Gj1X52Tdhf7U4KTk66xsA5r";
  assert.deepEqual(await issuerStanding(key, { fetchJson }), { did: key, listed: false, kind: "key" });
  assert.equal(await issuerStanding("not a did", { fetchJson }), null);
  await assert.rejects(issuerStanding(ISSUER, { fetchJson: async () => ({ ok: false, status: 503 }) }), /EBSI answered 503/);
});

test("credential type names read as words", () => {
  assert.equal(humanise("VerifiableAuthorisationForTrustChain"), "Authorisation for trust chain");
  assert.equal(humanise("DeclarationOfConformity"), "Declaration of conformity");
  assert.equal(humanise("CTRevocable"), "CT revocable");
});
