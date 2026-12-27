// Asking someone for a credential (company identity, authority to sign, a professional licence…) from
// their digital identity wallet, with OpenID4VP: the wallet reads a request object, then posts its
// presentation back (direct_post).
//   POST   /api/wallet-requests              create a request link (signed in; free accounts get FREE_ALLOWANCE['wallet-request'] a month)
//   GET    /api/wallet-requests              the signed-in user's requests and allowance
//   GET    /api/wallet-requests/:id          one of them, with the presentation once it has arrived
//   DELETE /api/wallet-requests/:id          delete it, with anything received
//   GET    /api/wallet-requests/:id/public   for the person asked: which credential, and whether it was sent
// Every request has its own id, sent to the wallet as `state`, and its own nonce. The answer is stored
// against that id, so it reaches only the account that created the request. Each answer is checked
// against EBSI when it arrives (presentation-check.js): an answer that is not a valid presentation is
// refused and the link stays open; otherwise the answer is kept with the outcome of the check.
// Uses Postgres (Neon) when DATABASE_URL is set; local development without one falls back to memory.

import crypto from 'node:crypto';
import { getDb } from './db.js';
import { publicAllowance, readAllowance, spendAllowance } from './membership.js';
import { checkPresentation } from './presentation-check.js';
import schemas from '../ebsi/services/schemas.json' with { type: 'json' };

export const ANSWER_WITHIN_DAYS = 7;
export const KEEP_DAYS = 90;
const ID_RE = /^[A-Za-z0-9_-]{16,40}$/;
const DAY = 86400000;

// The credential types a request can ask for, keyed as in schemas.json.
export function credentialTypes() {
  return schemas;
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

export async function deleteRequest(id, owner) {
  const request = await getRequest(id);
  if (!request || request.owner !== String(owner)) return false;
  const sql = await db();
  if (!sql) return memory.delete(id);
  await sql`DELETE FROM wallet_requests WHERE id = ${id} AND owner = ${String(owner)}`;
  return true;
}

function jwtPayload(token) {
  const parts = typeof token === 'string' ? token.split('.') : [];
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

// The wallet's answer, posted to the response_uri. `audience` is the client_id the request object
// gave the wallet. Returns { ok, verdict } or { status, error }.
export async function answerRequest(state, vpToken, { audience, now = new Date(), check = checkPresentation } = {}) {
  const request = await getRequest(state);
  if (!request) return { status: 404, error: 'Unknown request.' };
  if (request.answeredAt) return { status: 409, error: 'This request has already been answered.' };
  if (statusOf(request, now.getTime()) === 'expired') return { status: 410, error: 'This request has expired. Ask for a new link.' };

  const token = Array.isArray(vpToken) ? vpToken[0] : vpToken;
  const payload = jwtPayload(token);
  if (!payload) return { status: 400, error: 'Expected a presentation in JWT form.' };
  if (payload.nonce !== request.nonce) return { status: 400, error: 'This presentation was not made for this request.' };
  const holder = payload.iss || payload.sub || payload.vp?.holder || null;

  const verdict = await check(token, audience);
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

// The OpenID4VP request object the wallet fetches through request_uri.
export function requestObject(request, origin) {
  return {
    client_id: origin,
    response_type: 'vp_token',
    response_mode: 'direct_post',
    response_uri: `${origin}/api/ebsi/services/request-to-wallet`,
    presentation_definition_uri: `${origin}/api/ebsi/definition?schema=${encodeURIComponent(request.schemaId)}`,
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

export function registerWalletRequestRoutes(app, { authenticateToken }) {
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

  app.get('/api/wallet-requests', authenticateToken, async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    try {
      const [requests, allowance] = await Promise.all([listRequests(req.user.userId), readAllowance(req, 'wallet-request')]);
      return res.json({ requests: requests.map((r) => ownerView(r)), allowance: publicAllowance(allowance) });
    } catch (err) {
      return fail(res, err, 'Could not list your requests.');
    }
  });

  app.post('/api/wallet-requests', authenticateToken, async (req, res) => {
    const type = String(req.body?.type ?? '');
    if (!credentialTypes()[type]) return res.status(400).json({ error: 'Choose a credential to ask for.' });
    try {
      const allowance = await readAllowance(req, 'wallet-request');
      if (allowance.metered && allowance.remaining <= 0) {
        return res.status(402).json({
          error: `You have used your ${allowance.limit} free requests this month.`,
          allowance: publicAllowance(allowance),
        });
      }
      const request = await createRequest({ owner: req.user.userId, type });
      const after = await spendAllowance(allowance);
      return res.status(201).json({ request: ownerView(request), allowance: publicAllowance(after) });
    } catch (err) {
      return fail(res, err, 'Could not create the request.');
    }
  });

  app.get('/api/wallet-requests/:id', authenticateToken, async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    try {
      const request = await getRequest(req.params.id);
      if (!request || request.owner !== String(req.user.userId)) return res.status(404).json({ error: 'No such request.' });
      return res.json({ request: ownerView(request, { withToken: true }) });
    } catch (err) {
      return fail(res, err, 'Could not read the request.');
    }
  });

  app.delete('/api/wallet-requests/:id', authenticateToken, async (req, res) => {
    try {
      const deleted = await deleteRequest(req.params.id, req.user.userId);
      if (!deleted) return res.status(404).json({ error: 'No such request.' });
      return res.status(204).end();
    } catch (err) {
      return fail(res, err, 'Could not delete the request.');
    }
  });
}
