import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { checkPresentation, presentationsIn } from "./presentation-check.js";
import { issuerKey, verifySdJwt } from "./sd-jwt.js";
import { answerRequest, createRequest, dcqlQuery, presentationDefinition, requestObject, takeAnswered } from "./wallet-requests.js";

const AUD = "https://euindiaconnect.com";
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const hash = (text) => crypto.createHash("sha256").update(text, "ascii").digest("base64url");

// A PID-like SD-JWT from a did:jwk issuer, with given_name and family_name selectively disclosable.
async function makeCredential({ vct = "urn:eudi:pid:1", exp = Math.floor(Date.now() / 1000) + 3600 } = {}) {
  const issuer = await generateKeyPair("ES256");
  const holder = await generateKeyPair("ES256");
  const did = `did:jwk:${b64(await exportJWK(issuer.publicKey))}`;
  const disclosures = [b64(["salt-1", "given_name", "Asha"]), b64(["salt-2", "family_name", "Rao"])];
  const jwt = await new SignJWT({
    iss: did,
    vct,
    exp,
    _sd_alg: "sha-256",
    _sd: disclosures.map(hash),
    cnf: { jwk: await exportJWK(holder.publicKey) },
  })
    .setProtectedHeader({ alg: "ES256", typ: "dc+sd-jwt" })
    .sign(issuer.privateKey);
  return { jwt, disclosures, holder, did };
}

async function present({ jwt, disclosures, holder }, { nonce, aud = AUD, shown = disclosures, sdHash } = {}) {
  const presented = `${jwt}~${shown.join("~")}~`;
  const kb = await new SignJWT({ nonce, aud, iat: Math.floor(Date.now() / 1000), sd_hash: sdHash ?? hash(presented) })
    .setProtectedHeader({ alg: "ES256", typ: "kb+jwt" })
    .sign(holder.privateKey);
  return presented + kb;
}

test("an SD-JWT presentation shows only the claims the holder chose, signed for this request", async () => {
  const credential = await makeCredential();
  const token = await present(credential, { nonce: "n-1", shown: [credential.disclosures[0]] });
  const result = await verifySdJwt(token, { audience: [AUD], nonce: "n-1" });
  assert.equal(result.issuer, credential.did);
  assert.equal(result.vct, "urn:eudi:pid:1");
  assert.deepEqual(result.disclosed, ["given_name"]);
  assert.equal(result.claims.given_name, "Asha");
  assert.equal(result.claims.family_name, undefined);
  assert.equal(result.claims.cnf, undefined);
  assert.equal(result.keyBound, true);
});

test("an altered, replayed or misdirected SD-JWT presentation is refused", async () => {
  const credential = await makeCredential();
  const refusedWith = async (token, options, pattern) => {
    await assert.rejects(verifySdJwt(token, options), (error) => error.kind === "refused" && pattern.test(error.message));
  };
  const good = await present(credential, { nonce: "n-2" });

  await refusedWith(good, { audience: [AUD], nonce: "other" }, /not made for this request/);
  await refusedWith(good, { audience: ["https://elsewhere.example"], nonce: "n-2" }, /another website/);
  await refusedWith(`${credential.jwt}~${credential.disclosures.join("~")}~`, { audience: [AUD], nonce: "n-2" }, /no key-binding/);
  const forged = b64(["salt-3", "family_name", "Someone else"]);
  await refusedWith(await present(credential, { nonce: "n-2", shown: [credential.disclosures[0], forged] }), { audience: [AUD], nonce: "n-2" }, /not signed by the issuer/);
  await refusedWith(await present(credential, { nonce: "n-2", sdHash: hash("something else") }), { audience: [AUD], nonce: "n-2" }, /altered/);

  const expired = await present(await makeCredential({ exp: Math.floor(Date.now() / 1000) - 86400 }), { nonce: "n-2" });
  await assert.rejects(verifySdJwt(expired, { audience: [AUD], nonce: "n-2" }), (error) => error.kind === "failed");
});

test("wallets may post vp_token as a string, a list, or a DCQL object", () => {
  assert.deepEqual(presentationsIn("a.b.c"), ["a.b.c"]);
  assert.deepEqual(presentationsIn(["a.b.c", "d.e.f~"]), ["a.b.c", "d.e.f~"]);
  assert.deepEqual(presentationsIn({ sd_jwt: ["x.y.z~k"] }), ["x.y.z~k"]);
  assert.deepEqual(presentationsIn(JSON.stringify({ ebsi_jwt: "a.b.c" })), ["a.b.c"]);
  assert.deepEqual(presentationsIn(""), []);
});

test("a wallet can answer a request with an SD-JWT; a PID answers a PID request", async () => {
  const request = await createRequest({ owner: "g:testguest0000001", type: "pid_natural_person" });
  const object = requestObject(request, AUD);
  assert.deepEqual(object.dcql_query.credential_sets, [{ options: [["ebsi_jwt"], ["sd_jwt"]] }]);
  assert.ok(object.dcql_query.credentials[1].meta.vct_values.includes("urn:eudi:pid:1"));

  const credential = await makeCredential();
  const token = await present(credential, { nonce: request.nonce, aud: `redirect_uri:${AUD}/api/ebsi/services/request-to-wallet` });
  const result = await answerRequest(request.id, { sd_jwt: [token] }, { audience: AUD });
  assert.equal(result.ok, true);
  assert.equal(result.verdict.outcome, "verified");
  assert.equal(result.verdict.format, "sd-jwt");
  assert.equal(result.verdict.matchesRequest, true);
  assert.deepEqual(result.verdict.disclosed, ["given_name", "family_name"]);

  const answered = await takeAnswered("g:testguest0000001");
  assert.equal(answered.id, request.id);
  assert.equal(answered.vpToken, token);
});

test("a credential of another type is flagged as not what was asked for", async () => {
  const credential = await makeCredential({ vct: "https://example.com/diploma" });
  const token = await present(credential, { nonce: "n-3" });
  const verdict = await checkPresentation(token, AUD, { nonce: "n-3", schemaId: "zSomeSchema", vcts: ["urn:eudi:pid:1"] });
  assert.equal(verdict.outcome, "verified");
  assert.equal(verdict.matchesRequest, false);
});

test("the presentation definition matches EBSI schema ids however the credential writes them", () => {
  const schemaId = "z3MgUFUkb722uq4x3dv5yAJmnNmzDFeK5UC8x83QoeLJM";
  const field = presentationDefinition(schemaId).input_descriptors[0].constraints.fields[0];
  const pattern = new RegExp(field.filter.pattern);
  assert.ok(pattern.test(schemaId));
  assert.ok(pattern.test(`https://api-pilot.ebsi.eu/trusted-schemas-registry/v3/schemas/${schemaId}`));
  assert.ok(pattern.test(`ebsi:schemas:${schemaId}`));
  assert.ok(!pattern.test(`${schemaId}x`));
  assert.ok(field.path.includes("$.vct"));
  assert.ok(dcqlQuery(schemaId).credentials[0].meta.type_values[0].includes("VerifiableCredential"));
});

test("a credential cannot borrow a trusted issuer's name while being signed with another key", async () => {
  const victim = await makeCredential();
  const attacker = await generateKeyPair("ES256");
  const attackerDid = `did:jwk:${b64(await exportJWK(attacker.publicKey))}`;
  const payload = JSON.parse(Buffer.from(victim.jwt.split(".")[1], "base64url"));
  const jwt = await new SignJWT(payload).setProtectedHeader({ alg: "ES256", typ: "dc+sd-jwt", kid: `${attackerDid}#0` }).sign(attacker.privateKey);
  const token = await present({ ...victim, jwt }, { nonce: "n-4" });
  await assert.rejects(verifySdJwt(token, { audience: [AUD], nonce: "n-4" }), (error) => error.kind === "failed" && /not its issuer/.test(error.message));

  const trusted = await generateKeyPair("ES256");
  const resolve = async () => ({ didDocument: { verificationMethod: [{ id: "did:ebsi:zTrusted#other" }, { id: "did:ebsi:zTrusted#key-1", publicKeyJwk: await exportJWK(trusted.publicKey) }] } });
  await assert.rejects(issuerKey({ alg: "ES256", kid: `${attackerDid}#0` }, { iss: "did:ebsi:zTrusted" }, { resolve }), (error) => error.kind === "failed");
  const found = await issuerKey({ alg: "ES256", kid: "key-1" }, { iss: "did:ebsi:zTrusted" }, { resolve });
  assert.equal(found.issuer, "did:ebsi:zTrusted");
});

test("a malformed SD-JWT is refused, so the request stays open for a real answer", async () => {
  const request = await createRequest({ owner: "g:testguest0000002", type: "pid_natural_person" });
  const header = b64({ alg: "ES256", typ: "dc+sd-jwt" });
  for (const body of ["null", "[1]", "not json"]) {
    const token = `${header}.${Buffer.from(body).toString("base64url")}.c2ln~`;
    assert.equal((await checkPresentation(token, AUD, { nonce: request.nonce })).outcome, "refused", body);
    assert.equal((await answerRequest(request.id, { sd_jwt: [token] }, { audience: AUD })).ok, undefined, body);
  }
  const credential = await makeCredential();
  const token = await present(credential, { nonce: request.nonce, aud: `redirect_uri:${AUD}/api/ebsi/services/request-to-wallet` });
  assert.equal((await answerRequest(request.id, { sd_jwt: [token] }, { audience: AUD })).ok, true);
});
