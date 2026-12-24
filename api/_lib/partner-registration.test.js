import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import { validatePartnerRegistration } from "./partner-registration.js";
import { registerPartnerRoutes } from "./partner-routes.js";

const valid = () => ({
  name: "Anna Müller",
  headline: "EU market-entry adviser for Indian engineering firms",
  city: "Munich",
  countryCode: "de",
  languages: "English, German, Hindi",
  since: "2015",
  bio: "I help Indian engineering companies enter Germany and Austria. ".repeat(6),
  sectors: ["machinery-industrial", "automotive"],
  services: [{ service: "market-entry", regions: ["dach", "west"] }],
  experience: [{ period: "2018–present", role: "Managing partner", organisation: "Müller Advisory", summary: "" }],
  linkedin: "https://www.linkedin.com/in/anna-mueller",
  website: "",
  vatId: "de 123.456.789",
  lei: "",
  contactEmail: "Anna@Mueller-Advisory.de",
  contactPhone: "+49 89 123456",
  consentAccuracy: true,
  consentPublish: true,
});

test("a complete registration becomes a Strapi profile", () => {
  const { errors, profile } = validatePartnerRegistration(valid(), { now: new Date("2026-12-25") });
  assert.equal(errors, null);
  assert.equal(profile.countryCode, "DE");
  assert.equal(profile.countryName, "Germany");
  assert.equal(profile.since, 2015);
  assert.equal(profile.vatId, "DE123456789");
  assert.equal(profile.contactEmail, "anna@mueller-advisory.de");
  assert.deepEqual(profile.sectors, [{ sector: "machinery-industrial" }, { sector: "automotive" }]);
  assert.equal(profile.services[0].dach, true);
  assert.equal(profile.services[0].indiaWest, true);
  assert.equal(profile.services[0].benelux, false);
  assert.equal(profile.experience[0].summary, undefined);
  assert.ok(!("consentAccuracy" in profile) && !("identityStatus" in profile));
});

test("incomplete registrations name each field to fix", () => {
  const input = {
    ...valid(),
    bio: "Too short.",
    countryCode: "US",
    services: [{ service: "market-entry", regions: [] }],
    linkedin: "",
    consentPublish: false,
  };
  const { errors, profile } = validatePartnerRegistration(input);
  assert.equal(profile, undefined);
  assert.deepEqual(Object.keys(errors).sort(), ["bio", "consentPublish", "countryCode", "linkedin", "services"]);
});

async function serve(options) {
  const app = express();
  app.use(express.json());
  registerPartnerRoutes(app, {
    authenticateToken: (req, _res, next) => {
      req.user = { userId: 42 };
      next();
    },
    ...options,
  });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const url = `http://127.0.0.1:${server.address().port}`;
  return { url, close: () => new Promise((resolve) => server.close(resolve)) };
}

const env = { STRAPI_URL: "https://cms.example.eu/", STRAPI_IDENTITY_TOKEN: "test-token" };

test("registration is sent for the signed-in account and editors are told", async () => {
  const calls = [];
  const notified = [];
  const { url, close } = await serve({
    env,
    fetchImpl: async (target, init) => {
      calls.push({ target, init });
      return new Response(JSON.stringify({ status: "submitted", documentId: "doc1" }), { status: 201 });
    },
    notify: async (args) => notified.push(args),
  });
  try {
    const res = await fetch(`${url}/api/partners/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...valid(), websiteUserId: "someone-else" }),
    });
    assert.equal(res.status, 201);
    assert.deepEqual(await res.json(), { status: "in_review" });
    assert.equal(calls[0].target, "https://cms.example.eu/api/partner-registrations");
    assert.equal(calls[0].init.headers.Authorization, "Bearer test-token");
    const sent = JSON.parse(calls[0].init.body);
    assert.equal(sent.websiteUserId, "42");
    assert.equal(sent.profile.name, "Anna Müller");
    assert.equal(notified[0].documentId, "doc1");
  } finally {
    await close();
  }
});

test("a second registration from the same account is refused", async () => {
  const { url, close } = await serve({
    env,
    fetchImpl: async () => new Response(JSON.stringify({ status: "already_registered" }), { status: 409 }),
    notify: async () => assert.fail("no email for a duplicate"),
  });
  try {
    const res = await fetch(`${url}/api/partners/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(valid()),
    });
    assert.equal(res.status, 409);
    assert.equal((await res.json()).status, "already_registered");
  } finally {
    await close();
  }
});

test("invalid registrations never reach Strapi", async () => {
  const { url, close } = await serve({ env, fetchImpl: async () => assert.fail("Strapi must not be called") });
  try {
    const res = await fetch(`${url}/api/partners/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...valid(), headline: "" }),
    });
    assert.equal(res.status, 400);
    assert.ok((await res.json()).fields.headline);
  } finally {
    await close();
  }
});
