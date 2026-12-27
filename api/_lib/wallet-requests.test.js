import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import { answerRequest, createRequest, registerWalletRequestRoutes, requestObject, takeAnswered } from "./wallet-requests.js";

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const presentation = (claims) => `${b64({ alg: "ES256" })}.${b64({ iss: "did:ebsi:zDoctor", ...claims })}.sig`;

test("a wallet answer reaches only the account that asked", async () => {
  const request = await createRequest({ owner: 1, type: "doctor_id" });
  assert.equal(request.name, "Doctor ID (Physician Identity)");
  const object = requestObject(request, "https://euindiaconnect.com");
  assert.equal(object.state, request.id);
  assert.equal(object.nonce, request.nonce);

  assert.deepEqual(await answerRequest(request.id, presentation({ nonce: request.nonce })), { ok: true });
  assert.equal(await takeAnswered(2), null);
  const answered = await takeAnswered(1);
  assert.equal(answered.id, request.id);
  assert.equal(answered.holder, "did:ebsi:zDoctor");
  assert.equal(await takeAnswered(1), null, "announced once");
});

test("answers that do not match a live request are refused", async () => {
  const request = await createRequest({ owner: 3, type: "engineer_id" });
  assert.equal((await answerRequest("no-such-request-id-00", presentation({ nonce: request.nonce }))).status, 404);
  assert.equal((await answerRequest(request.id, presentation({ nonce: "another" }))).status, 400);
  assert.equal((await answerRequest(request.id, "not a jwt")).status, 400);
  assert.deepEqual(await answerRequest(request.id, presentation({ nonce: request.nonce })), { ok: true });
  assert.equal((await answerRequest(request.id, presentation({ nonce: request.nonce }))).status, 409);

  const old = await createRequest({ owner: 3, type: "engineer_id", now: new Date(Date.now() - 8 * 86400000) });
  assert.equal((await answerRequest(old.id, presentation({ nonce: old.nonce }))).status, 410);
});

test("the person asked sees the credential name, never the answer; other accounts see nothing", async (t) => {
  const app = express();
  app.use(express.json());
  const authenticateToken = (req, res, next) => (req.headers["x-user"] ? ((req.user = { userId: req.headers["x-user"] }), next()) : res.status(401).end());
  registerWalletRequestRoutes(app, { authenticateToken });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}`;

  const created = await fetch(`${url}/api/wallet-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-user": "7" },
    body: JSON.stringify({ type: "doctor_id" }),
  });
  assert.equal(created.status, 201);
  const { request } = await created.json();
  assert.equal(request.status, "waiting");
  assert.equal(request.vpToken, undefined);

  const pub = await (await fetch(`${url}/api/wallet-requests/${request.id}/public`)).json();
  assert.deepEqual(Object.keys(pub).sort(), ["expiresAt", "name", "status"]);

  assert.equal((await fetch(`${url}/api/wallet-requests/${request.id}`, { headers: { "x-user": "8" } })).status, 404);
  assert.equal((await fetch(`${url}/api/wallet-requests/${request.id}`, { headers: { "x-user": "7" } })).status, 200);

  const bad = await fetch(`${url}/api/wallet-requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-user": "7" },
    body: JSON.stringify({ type: "nope" }),
  });
  assert.equal(bad.status, 400);
});
