import assert from "node:assert/strict";
import test from "node:test";
import { gstinChecksumOk, checkGstn, checkDgft } from "./india-registers.js";
import { parseCompanyQuery } from "../_handlers/company-check.js";

const env = { APISETU_CLIENT_ID: "com.example", APISETU_API_KEY: "test-key", APISETU_DGFT_ENABLED: "1" };

const respond = (status, body) => async (url, options) => {
  respond.calls.push({ url: String(url), headers: options.headers });
  return { status, ok: status >= 200 && status < 300, json: async () => body };
};
respond.calls = [];

test("GSTIN check digit catches typos", () => {
  assert.equal(gstinChecksumOk("09AAACO4007A1Z3"), true);
  assert.equal(gstinChecksumOk("09GBKPS8993F1ZL"), true);
  assert.equal(gstinChecksumOk("09AAACO4007A1Z4"), false);
  assert.deepEqual(parseCompanyQuery({ gstin: "09aaaco4007a1z4" }), { error: "This GSTIN fails its check digit. Check it for a typo." });
  assert.deepEqual(parseCompanyQuery({ gstin: " 09aaaco4007a1z3 ", iec: "aaaco4007a" }), {
    country: null, vat: null, lei: null, gstin: "09AAACO4007A1Z3", iec: "AAACO4007A",
  });
});

test("without API Setu keys, or DGFT's own approval, nothing is sent", async () => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    throw new Error("unexpected request");
  };
  assert.deepEqual(await checkGstn("09AAACO4007A1Z3", { env: {}, fetchImpl }), { status: "not_connected" });
  assert.deepEqual(await checkDgft("AAACO4007A", { env: {}, fetchImpl }), { status: "not_connected" });
  assert.deepEqual(await checkDgft("AAACO4007A", { env: { ...env, APISETU_DGFT_ENABLED: "" }, fetchImpl }), { status: "not_connected" });
  assert.equal(calls, 0);
});

test("GSTN answers keep business fields only", async () => {
  respond.calls = [];
  const result = await checkGstn("09AAACO4007A1Z3", {
    env: { ...env, APISETU_BASE_URL: "https://relay.example.in/" },
    fetchImpl: respond(200, {
      legalNameOfBusiness: "ONE97 COMMUNICATIONS LIMITED",
      tradeName: "M/S ONE 97 COMMUNICATION LTD",
      gstnStatus: "Cancelled",
      dateOfRegistration: "01/07/2017",
      dateOfCancellation: "15/03/2024",
      constitutionOfBusiness: "Public Limited Company",
      natureOfBusinessActivity: ["Supplier of Services", "Warehouse / Depot", "Supplier of Services"],
      principalPlaceOfBusinessFields: {
        principalPlaceOfBusinessAddress: { buildingNumber: "B-121", districtName: "Gautam Buddha Nagar", stateName: "Uttar Pradesh", lattitude: "26.85", longitude: "80.94" },
      },
    }),
  });

  assert.equal(respond.calls[0].url, "https://relay.example.in/gstn/v2/taxpayers/09AAACO4007A1Z3");
  assert.equal(respond.calls[0].headers["X-APISETU-CLIENTID"], "com.example");
  assert.equal(respond.calls[0].headers["X-APISETU-APIKEY"], "test-key");
  const { checkedAt, ...rest } = result;
  assert.ok(checkedAt);
  assert.deepEqual(rest, {
    status: "inactive",
    registerStatus: "Cancelled",
    legalName: "ONE97 COMMUNICATIONS LIMITED",
    tradeName: "M/S ONE 97 COMMUNICATION LTD",
    constitution: "Public Limited Company",
    taxpayerType: null,
    registeredOn: "2017-07-01",
    cancelledOn: "2024-03-15",
    place: "Gautam Buddha Nagar, Uttar Pradesh",
    activities: ["Supplier of Services", "Warehouse / Depot"],
  });
});

test("register errors map to not_found, not_connected or unavailable", async () => {
  assert.deepEqual(await checkGstn("09AAACO4007A1Z3", { env, fetchImpl: respond(404, { error: "record_not_found" }) }), { status: "not_found" });
  assert.deepEqual(await checkGstn("09AAACO4007A1Z3", { env, fetchImpl: respond(200, { error: "record_not_found" }) }), { status: "not_found" });
  // A refused key (subscription pending, IP not whitelisted) is a set-up gap, not an outage.
  assert.deepEqual(await checkDgft("AAACO4007A", { env, fetchImpl: respond(403, { error: "invalid_authorization" }) }), { status: "not_connected" });
  assert.deepEqual(await checkDgft("AAACO4007A", { env, fetchImpl: respond(503, {}) }), { status: "unavailable" });
});

test("DGFT status 0 is valid; other codes are passed on, not interpreted", async () => {
  const answer = (iecStatus) => respond(200, {
    entityName: "RELISH CUSTOM FOODS", iecNumber: "1090000898", iecStatus, iecIssueDate: "Jul 17, 1991 6:30:00 PM",
    city: "ALAPPUZHA", state: "KERALA", pan: "AHPPS9887D", address2: "Contact No: 919447804355",
  });

  const { checkedAt, ...valid } = await checkDgft("1090000898", { env, fetchImpl: answer(0) });
  assert.ok(checkedAt);
  assert.deepEqual(valid, { status: "active", statusCode: 0, legalName: "RELISH CUSTOM FOODS", issuedOn: "1991-07-17", place: "ALAPPUZHA, KERALA" });

  const flagged = await checkDgft("1090000898", { env, fetchImpl: answer("2") });
  assert.equal(flagged.status, "flagged");
  assert.equal(flagged.statusCode, 2);
});
