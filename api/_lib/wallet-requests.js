// Asking someone for a credential (company identity, authority to sign, a professional licence…) from
// their digital identity wallet, with OpenID4VP: the wallet reads a request object, then posts its
// presentation back (direct_post).
//   POST   /api/wallet-requests/guest        a guest pass, to try requests without an account (GUEST_ALLOWANCE)
//   POST   /api/wallet-requests              create a request link (account: FREE_ALLOWANCE['wallet-request'] a month; members unlimited)
//   GET    /api/wallet-requests              the asker's requests and allowance
//   GET    /api/wallet-requests/:id          one of them, with the presentation once it has arrived
//   DELETE /api/wallet-requests/:id          delete it, with anything received
//   POST   /api/wallet-requests/claim        after signing up: move a guest pass's requests into the account
//   GET    /api/wallet-requests/:id/public   for the person asked: which credential, and whether it was sent
// The asker is a signed-in account (Authorization: Bearer, owner = user id) or a guest pass
// (Authorization: Guest, owner = g:<guest id>).
// Every request has its own id, sent to the wallet as `state`, and its own nonce. The answer is stored
// against that id, so it reaches only the account that created the request. Each answer is checked
// against EBSI when it arrives (presentation-check.js): an answer that is not a valid presentation is
// refused and the link stays open; otherwise the answer is kept with the outcome of the check.
// Uses Postgres (Neon) when DATABASE_URL is set; local development without one falls back to memory.

import crypto from 'node:crypto';
import { getDb } from './db.js';
import {
  issueGuestPass,
  publicAllowance,
  readAllowance,
  releaseAllowance,
  reserveAllowance,
  readGuest,
  readGuestAllowance,
  readGuestPass,
  readGuestPassAllowance,
} from './membership.js';
import { checkPresentation, formatOf, holderOf, nonceOf, presentationsIn } from './presentation-check.js';
import schemas from '../_ebsi/services/schemas.json' with { type: 'json' };
import registry from '../../src/content/ebsiSchemas.json' with { type: 'json' };

export const ANSWER_WITHIN_DAYS = 7;
export const KEEP_DAYS = 90;
const ID_RE = /^[A-Za-z0-9_-]{16,40}$/;
const DAY = 86400000;

// The credential types a request can ask for, keyed as in schemas.json.
export function credentialTypes() {
  return schemas;
}

const TSR = 'https://api-pilot.ebsi.eu/trusted-schemas-registry/v3/schemas';
const ALGS = ['ES256', 'ES256K', 'ES384', 'EdDSA'];
// SD-JWT type names EU wallets use for credentials EBSI lists under these schemas.
const PID = ['urn:eudi:pid:1', 'urn:eu.europa.ec.eudi:pid:1'];
const SD_JWT_TYPES = { pid_natural_person: PID, pid_nested: PID, natural_person_id: PID };
const TYPES_BY_KEY = new Map(registry.schemas.filter((s) => s.requestable && s.types.length).map((s) => [s.requestable, s.types]));
const KEY_BY_SCHEMA = new Map(Object.entries(schemas).map(([key, s]) => [s.schema_id, key]));
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// What a matching credential is called: its EBSI schema (bare id or registry URL) and SD-JWT types.
export function expectedOf(schemaId) {
  const key = KEY_BY_SCHEMA.get(schemaId);
  return {
    schemaId,
    vcts: [`${TSR}/${schemaId}`, ...(SD_JWT_TYPES[key] ?? [])],
    types: TYPES_BY_KEY.get(key) ?? ['VerifiableCredential'],
  };
}

// Presentation Exchange (OpenID4VP up to draft 21, the EBSI conformance wallets).
export function presentationDefinition(schemaId) {
  const { vcts } = expectedOf(schemaId);
  const sdJwt = { 'sd-jwt_alg_values': ALGS, 'kb-jwt_alg_values': ALGS };
  return {
    id: `euindiaconnect_${schemaId}_request`,
    input_descriptors: [
      {
        id: 'ebsi_credential',
        purpose: 'Share the credential you were asked for',
        format: { jwt_vc_json: { alg: ALGS }, jwt_vc: { alg: ALGS }, 'vc+sd-jwt': sdJwt, 'dc+sd-jwt': sdJwt },
        constraints: {
          fields: [
            {
              path: ['$.vc.credentialSchema.id', '$.credentialSchema.id', '$.vc.credentialSchema[*].id', '$.credentialSchema[*].id', '$.vct'],
              filter: { type: 'string', pattern: `(^|[/:])${escape(schemaId)}$|^(${vcts.map(escape).join('|')})$` },
            },
          ],
        },
      },
    ],
  };
}

// DCQL (OpenID4VP 1.0, which EBSI's own services now use): the EBSI JWT credential, or the same
// credential as SD-JWT.
export function dcqlQuery(schemaId) {
  const { vcts, types } = expectedOf(schemaId);
  return {
    credentials: [
      { id: 'ebsi_jwt', format: 'jwt_vc_json', meta: { type_values: [types] } },
      { id: 'sd_jwt', format: 'dc+sd-jwt', meta: { vct_values: vcts } },
    ],
    credential_sets: [{ options: [['ebsi_jwt'], ['sd_jwt']] }],
  };
}

const memory = new Map();
let tableReady = false;
const isProduction = () => process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

async function db() {
  const sql = await getDb();
  if (!sql) {
    if (isProduction()) throw new Error('DATABASE_URL is required for wallet requests');
    return null;
  }
  if (!tableReady) {
    await sql`
      CREATE TABLE IF NOT EXISTS wallet_requests (
        id TEXT PRIMARY KEY,
        owner TEXT NOT NULL,
        type TEXT NOT NULL,
        name TEXT NOT NULL,
        schema_id TEXT NOT NULL,
        nonce TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        expires_at TIMESTAMPTZ NOT NULL,
        answered_at TIMESTAMPTZ,
        vp_token TEXT,
        holder TEXT,
        seen_at TIMESTAMPTZ
      )
    `;
    await sql`ALTER TABLE wallet_requests ADD COLUMN IF NOT EXISTS verdict TEXT`;
    await sql`CREATE INDEX IF NOT EXISTS idx_wallet_requests_owner ON wallet_requests (owner, created_at DESC)`;
    tableReady = true;
  }
  return sql;
}

const iso = (v) => (v ? new Date(v).toISOString() : null);

function parseVerdict(text) {
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}

const fromRow = (r) => r && ({
  id: r.id,
  owner: r.owner,
  type: r.type,
  name: r.name,
  schemaId: r.schema_id,
  nonce: r.nonce,
  createdAt: iso(r.created_at),
  expiresAt: iso(r.expires_at),
  answeredAt: iso(r.answered_at),
  vpToken: r.vp_token ?? null,
  holder: r.holder ?? null,
  seenAt: iso(r.seen_at),
  verdict: parseVerdict(r.verdict),
});

export function statusOf(request, now = Date.now()) {
  if (request.answeredAt) return 'received';
  return new Date(request.expiresAt).getTime() <= now ? 'expired' : 'waiting';
}

export async function createRequest({ owner, type, now = new Date() }) {
  const spec = credentialTypes()[type];
  if (!spec) return null;
  const row = {
    id: crypto.randomBytes(16).toString('base64url'),
    owner: String(owner),
    type,
    name: spec.name,
    schema_id: spec.schema_id,
    nonce: crypto.randomBytes(16).toString('base64url'),
    created_at: now.toISOString(),
    expires_at: new Date(now.getTime() + ANSWER_WITHIN_DAYS * DAY).toISOString(),
    answered_at: null, vp_token: null, holder: null, seen_at: null, verdict: null,
  };
  const sql = await db();
  if (!sql) {
    memory.set(row.id, row);
    return fromRow(row);
  }
  await sql`DELETE FROM wallet_requests WHERE created_at < ${new Date(now.getTime() - KEEP_DAYS * DAY).toISOString()}`;
  await sql`
    INSERT INTO wallet_requests (id, owner, type, name, schema_id, nonce, created_at, expires_at)
    VALUES (${row.id}, ${row.owner}, ${row.type}, ${row.name}, ${row.schema_id}, ${row.nonce}, ${row.created_at}, ${row.expires_at})
  `;
  return fromRow(row);
}

export async function getRequest(id) {
  if (!ID_RE.test(String(id ?? ''))) return null;
  const sql = await db();
  if (!sql) return fromRow(memory.get(id)) ?? null;
  const rows = await sql`SELECT * FROM wallet_requests WHERE id = ${id}`;
  return fromRow(rows[0]) ?? null;
}

export async function listRequests(owner, limit = 30) {
  const sql = await db();
  const key = String(owner);
  if (!sql) {
    return [...memory.values()]
      .filter((r) => r.owner === key)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))
      .slice(0, limit)
      .map(fromRow);
  }
  const rows = await sql`SELECT * FROM wallet_requests WHERE owner = ${key} ORDER BY created_at DESC LIMIT ${limit}`;
  return rows.map(fromRow);
}

// After signing up: the requests made on a guest pass now belong to the account.
export async function claimRequests(from, to) {
  const sql = await db();
  if (!sql) {
    let moved = 0;
    for (const row of memory.values()) {
      if (row.owner === from) {
        row.owner = String(to);
        moved += 1;
      }
    }
    return moved;
  }
  const rows = await sql`UPDATE wallet_requests SET owner = ${String(to)} WHERE owner = ${from} RETURNING id`;
  return rows.length;
}

export async function deleteRequest(id, owner) {
  const request = await getRequest(id);
  if (!request || request.owner !== String(owner)) return false;
  const sql = await db();
  if (!sql) return memory.delete(id);
  await sql`DELETE FROM wallet_requests WHERE id = ${id} AND owner = ${String(owner)}`;
  return true;
}

// The audiences a presentation for this site may name: the client_id the request object gave (the
// origin), the response_uri, and the forms OpenID4VP 1.0 wallets prefix them with.
export function audiencesOf(origin) {
  const responseUri = `${origin}/api/ebsi/services/request-to-wallet`;
  const host = (() => {
    try {
      return new URL(origin).host;
    } catch {
      return '';
    }
  })();
  return [origin, `${origin}/`, responseUri, `redirect_uri:${responseUri}`, `origin:${origin}`, `x509_san_dns:${host}`];
}

// The wallet's answer, posted to the response_uri. `audience` is the client_id the request object
// gave the wallet. Returns { ok, verdict } or { status, error }.
export async function answerRequest(state, vpToken, { audience, now = new Date(), check = checkPresentation } = {}) {
  const request = await getRequest(state);
  if (!request) return { status: 404, error: 'Unknown request.' };
  if (request.answeredAt) return { status: 409, error: 'This request has already been answered.' };
  if (statusOf(request, now.getTime()) === 'expired') return { status: 410, error: 'This request has expired. Ask for a new link.' };

  const token = presentationsIn(vpToken)[0];
  if (!formatOf(token)) return { status: 400, error: 'Expected a presentation as a JWT or an SD-JWT.' };
  if (nonceOf(token) !== request.nonce) return { status: 400, error: 'This presentation was not made for this request.' };
  const holder = holderOf(token);

  const verdict = await check(token, audience, {
    audiences: audience ? audiencesOf(audience) : undefined,
    nonce: request.nonce,
    schemaId: request.schemaId,
    vcts: expectedOf(request.schemaId).vcts,
  });
  if (verdict.outcome === 'refused') return { status: 400, error: `This presentation could not be verified: ${verdict.reason}` };
  const stored = JSON.stringify(verdict);

  const sql = await db();
  if (!sql) {
    const row = memory.get(request.id);
    if (row.answered_at) return { status: 409, error: 'This request has already been answered.' };
    Object.assign(row, { answered_at: now.toISOString(), vp_token: token, holder, verdict: stored });
    return { ok: true, verdict };
  }
  const rows = await sql`
    UPDATE wallet_requests SET answered_at = ${now.toISOString()}, vp_token = ${token}, holder = ${holder}, verdict = ${stored}
    WHERE id = ${request.id} AND answered_at IS NULL
    RETURNING id
  `;
  return rows.length ? { ok: true, verdict } : { status: 409, error: 'This request has already been answered.' };
}

// The owner's oldest answer not yet announced, marked as announced.
export async function takeAnswered(owner) {
  const sql = await db();
  const key = String(owner);
  if (!sql) {
    const row = [...memory.values()]
      .filter((r) => r.owner === key && r.answered_at && !r.seen_at)
      .sort((a, b) => a.answered_at.localeCompare(b.answered_at))[0];
    if (!row) return null;
    row.seen_at = new Date().toISOString();
    return fromRow(row);
  }
  const rows = await sql`
    UPDATE wallet_requests SET seen_at = NOW()
    WHERE id = (
      SELECT id FROM wallet_requests
      WHERE owner = ${key} AND answered_at IS NOT NULL AND seen_at IS NULL
      ORDER BY answered_at LIMIT 1
    )
    RETURNING *
  `;
  return fromRow(rows[0]) ?? null;
}

// This site's origin as the wallet sees it: the request object's client_id, and the audience a
// presentation must name.
export function originOf(req) {
  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${protocol}://${host}`;
}

// The OpenID4VP request object the wallet fetches through request_uri. It carries both query
// languages: Presentation Exchange for wallets on earlier drafts (EBSI conformance), DCQL for
// OpenID4VP 1.0 wallets; each kind of wallet ignores the parameter it does not know.
export function requestObject(request, origin) {
  return {
    client_id: origin,
    response_type: 'vp_token',
    response_mode: 'direct_post',
    response_uri: `${origin}/api/ebsi/services/request-to-wallet`,
    presentation_definition_uri: `${origin}/api/ebsi/definition?schema=${encodeURIComponent(request.schemaId)}`,
    dcql_query: dcqlQuery(request.schemaId),
    state: request.id,
    nonce: request.nonce,
  };
}

// What the owner sees. The presentation itself only comes with a single request.
const ownerView = (r, { withToken = false } = {}) => ({
  id: r.id,
  type: r.type,
  name: r.name,
  status: statusOf(r),
  createdAt: r.createdAt,
  expiresAt: r.expiresAt,
  answeredAt: r.answeredAt,
  holder: r.holder,
  verdict: r.verdict,
  ...(withToken ? { vpToken: r.vpToken } : {}),
});

function fail(res, err, message) {
  console.error(`${message}:`, err.message);
  return res.status(500).json({ error: message });
}

// Who is asking: a guest pass (owner g:<id>) or a signed-in account (owner = user id).
function asker(authenticateToken) {
  return (req, res, next) => {
    const guest = readGuest(req);
    if (guest) {
      req.guest = guest;
      req.owner = `g:${guest.guestId}`;
      return next();
    }
    return authenticateToken(req, res, () => {
      req.owner = String(req.user.userId);
      next();
    });
  };
}

const allowanceOf = (req) => (req.guest ? readGuestAllowance(req.guest, 'wallet-request') : readAllowance(req, 'wallet-request'));

export function registerWalletRequestRoutes(app, { authenticateToken }) {
  const ownerOnly = asker(authenticateToken);

  app.post('/api/wallet-requests/guest', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    try {
      const current = readGuest(req);
      if (current) return res.json({ allowance: publicAllowance(await readGuestAllowance(current, 'wallet-request')) });
      const pass = issueGuestPass();
      if (!pass) return res.status(503).json({ error: 'Requests without an account are not available right now. Sign in instead.' });
      const passes = await readGuestPassAllowance(req);
      if (!(await reserveAllowance(passes))) {
        return res.status(429).json({ error: 'Create a free account to send more requests.', code: 'guest-limit' });
      }
      const allowance = await readGuestAllowance({ guestId: pass.guestId }, 'wallet-request');
      return res.status(201).json({ token: pass.token, allowance: publicAllowance(allowance) });
    } catch (err) {
      return fail(res, err, 'Could not start without an account.');
    }
  });

  app.post('/api/wallet-requests/claim', authenticateToken, async (req, res) => {
    const guest = readGuestPass(req.body?.guest);
    if (!guest) return res.status(400).json({ error: 'No guest requests to move.' });
    try {
      return res.json({ moved: await claimRequests(`g:${guest.guestId}`, req.user.userId) });
    } catch (err) {
      return fail(res, err, 'Could not move your earlier requests.');
    }
  });

  app.get('/api/wallet-requests/:id/public', async (req, res) => {
    try {
      const request = await getRequest(req.params.id);
      if (!request) return res.status(404).json({ error: 'This link is not valid.' });
      res.setHeader('Cache-Control', 'no-store');
      return res.json({ name: request.name, status: statusOf(request), expiresAt: request.expiresAt });
    } catch (err) {
      return fail(res, err, 'Could not read the request.');
    }
  });

  app.get('/api/wallet-requests', ownerOnly, async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    try {
      const [requests, allowance] = await Promise.all([listRequests(req.owner), allowanceOf(req)]);
      return res.json({ requests: requests.map((r) => ownerView(r)), allowance: publicAllowance(allowance) });
    } catch (err) {
      return fail(res, err, 'Could not list your requests.');
    }
  });

  app.post('/api/wallet-requests', ownerOnly, async (req, res) => {
    const type = String(req.body?.type ?? '');
    if (!credentialTypes()[type]) return res.status(400).json({ error: 'Choose a credential to ask for.' });
    try {
      const allowance = await allowanceOf(req);
      const after = await reserveAllowance(allowance);
      if (!after) {
        return res.status(402).json({
          error: req.guest
            ? 'Create a free account to send more requests.'
            : `You have used your ${allowance.limit} free requests this month.`,
          code: req.guest ? 'guest-used' : 'account-used',
          allowance: publicAllowance({ ...allowance, used: allowance.limit, remaining: 0 }),
        });
      }
      let request;
      try {
        request = await createRequest({ owner: req.owner, type });
      } catch (err) {
        await releaseAllowance(after);
        throw err;
      }
      return res.status(201).json({ request: ownerView(request), allowance: publicAllowance(after) });
    } catch (err) {
      return fail(res, err, 'Could not create the request.');
    }
  });

  app.get('/api/wallet-requests/:id', ownerOnly, async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    try {
      const request = await getRequest(req.params.id);
      if (!request || request.owner !== req.owner) return res.status(404).json({ error: 'No such request.' });
      return res.json({ request: ownerView(request, { withToken: true }) });
    } catch (err) {
      return fail(res, err, 'Could not read the request.');
    }
  });

  app.delete('/api/wallet-requests/:id', ownerOnly, async (req, res) => {
    try {
      const deleted = await deleteRequest(req.params.id, req.owner);
      if (!deleted) return res.status(404).json({ error: 'No such request.' });
      return res.status(204).end();
    } catch (err) {
      return fail(res, err, 'Could not delete the request.');
    }
  });
}
