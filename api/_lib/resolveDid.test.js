import assert from "node:assert/strict";
import test from "node:test";
import handler from "../_ebsi/resolveDid.js";

function response() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("does not report resolver failures as successful resolution", async () => {
  const res = response();
  await handler({ method: "POST", body: { did: "not-a-did" } }, res);

  assert.equal(res.statusCode, 422);
  assert.equal(res.body.resolved, false);
  assert.equal(res.body.error, "invalidDid");
});

test("rejects whitespace-only DIDs", async () => {
  const res = response();
  await handler({ method: "POST", body: { did: "   " } }, res);

  assert.equal(res.statusCode, 400);
  assert.equal(res.body.resolved, false);
  assert.equal(res.body.error, "A DID is required");
});
