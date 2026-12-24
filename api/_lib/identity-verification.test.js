import assert from "node:assert/strict";
import test from "node:test";
import { isApprovedIdentityCredential, syncApprovedIdentity } from "./identity-verification.js";

const approvedEnv = {
  EBSI_IDENTITY_CREDENTIAL_TYPES: "VerifiableCredential,PersonIdentity",
  EBSI_IDENTITY_CREDENTIAL_SCHEMA_IDS: "https://example.eu/identity/v1",
  STRAPI_URL: "https://cms.example.eu/",
  STRAPI_IDENTITY_TOKEN: "test-token",
};

const credential = {
  type: ["VerifiableCredential", "PersonIdentity"],
  credentialSchema: [{ id: "https://example.eu/identity/v1" }],
};

test("requires every configured EBSI allowlist to match", () => {
  assert.equal(isApprovedIdentityCredential(credential, approvedEnv), true);
  assert.equal(isApprovedIdentityCredential({ ...credential, type: ["PersonIdentity"] }, approvedEnv), true);
  assert.equal(isApprovedIdentityCredential({ ...credential, credentialSchema: [] }, approvedEnv), false);
  assert.equal(isApprovedIdentityCredential(credential, {}), false);
});

test("does not sync an unbound or unapproved credential", async () => {
  let fetchCount = 0;
  const fetchImpl = async () => {
    fetchCount += 1;
    throw new Error("unexpected request");
  };

  assert.deepEqual(await syncApprovedIdentity({
    userId: 7, credential, holderDid: null, subjectDid: "did:ebsi:subject", fetchImpl, env: approvedEnv,
  }), { status: "holder_not_bound" });
  assert.deepEqual(await syncApprovedIdentity({
    userId: 7, credential: { type: ["PersonIdentity"] }, holderDid: "did:ebsi:subject",
    subjectDid: "did:ebsi:subject", fetchImpl, env: approvedEnv,
  }), { status: "credential_not_approved" });
  assert.equal(fetchCount, 0);
});

test("updates only the unique staff-linked profile", async () => {
  const requests = [];
  const fetchImpl = async (url, options) => {
    requests.push({ url: String(url), options });
    return { ok: true, json: async () => ({ status: "verified", verifiedAt: "2026-01-01T00:00:00.000Z" }) };
  };

  const result = await syncApprovedIdentity({
    userId: 7,
    credential,
    holderDid: "did:ebsi:subject",
    subjectDid: "did:ebsi:subject",
    fetchImpl,
    env: approvedEnv,
  });

  assert.deepEqual(result, { status: "verified", verifiedAt: "2026-01-01T00:00:00.000Z" });
  assert.match(requests[0].url, /identity-verification\/sync$/);
  assert.equal(requests[0].options.method, "POST");
  assert.equal(requests[0].options.headers.Authorization, "Bearer test-token");
  assert.deepEqual(JSON.parse(requests[0].options.body), {
    websiteUserId: "7",
    credentialTypes: ["VerifiableCredential", "PersonIdentity"],
    credentialSchemas: ["https://example.eu/identity/v1"],
  });
});

test("leaves profiles untouched when no account link exists", async () => {
  let fetchCount = 0;
  const result = await syncApprovedIdentity({
    userId: 7,
    credential,
    holderDid: "did:ebsi:subject",
    subjectDid: "did:ebsi:subject",
    fetchImpl: async () => {
      fetchCount += 1;
      return { ok: true, json: async () => ({ status: "profile_not_linked" }) };
    },
    env: approvedEnv,
  });

  assert.deepEqual(result, { status: "profile_not_linked" });
  assert.equal(fetchCount, 1);
});
