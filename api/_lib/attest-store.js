// Persists attestations so they can be shared by short link and revoked.
// Uses Postgres (Neon) when DATABASE_URL is set. Local development without a
// database falls back to memory; production refuses to run without one.

import { getDb } from './db.js';

let tableReady = false;
const memory = new Map();

const isProduction = () => process.env.NODE_ENV === 'production' || process.env.VERCEL === '1';

async function db() {
  const sql = await getDb();
  if (!sql) {
    if (isProduction()) throw new Error('DATABASE_URL is required to store attestations');
    return null;
  }
  if (!tableReady) {
    await sql`
      CREATE TABLE IF NOT EXISTS attestations (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        subject JSONB NOT NULL,
        jwt TEXT NOT NULL,
        issued_by TEXT,
        issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        expires_at TIMESTAMPTZ,
        revoked_at TIMESTAMPTZ,
        revoked_by TEXT,
        revocation_reason TEXT
      )
    `;
    await sql`CREATE INDEX IF NOT EXISTS idx_attestations_issued_by ON attestations (issued_by, issued_at DESC)`;
    tableReady = true;
  }
  return sql;
}

const fromRow = (r) => r && ({
  id: r.id,
  type: r.type,
  subject: r.subject,
  jwt: r.jwt,
  issuedBy: r.issued_by,
  issuedAt: new Date(r.issued_at).toISOString(),
  expiresAt: r.expires_at ? new Date(r.expires_at).toISOString() : null,
  revokedAt: r.revoked_at ? new Date(r.revoked_at).toISOString() : null,
  revocationReason: r.revocation_reason ?? null,
});

export async function saveAttestation({ id, type, subject, jwt, issuedBy, issuedAt, expiresAt }) {
  const sql = await db();
  const row = {
    id, type, subject, jwt,
    issued_by: issuedBy != null ? String(issuedBy) : null,
    issued_at: issuedAt.toISOString(),
    expires_at: expiresAt ? expiresAt.toISOString() : null,
    revoked_at: null, revoked_by: null, revocation_reason: null,
  };
  if (!sql) {
    memory.set(id, row);
    return fromRow(row);
  }
  await sql`
    INSERT INTO attestations (id, type, subject, jwt, issued_by, issued_at, expires_at)
    VALUES (${id}, ${type}, ${JSON.stringify(subject)}::jsonb, ${jwt}, ${row.issued_by}, ${row.issued_at}, ${row.expires_at})
  `;
  return fromRow(row);
}

export async function getAttestation(id) {
  const sql = await db();
  if (!sql) return fromRow(memory.get(id)) ?? null;
  const rows = await sql`SELECT * FROM attestations WHERE id = ${id}`;
  return fromRow(rows[0]) ?? null;
}

export async function listAttestationsBy(issuedBy, limit = 50) {
  const sql = await db();
  const key = String(issuedBy);
  if (!sql) {
    return [...memory.values()]
      .filter((r) => r.issued_by === key)
      .sort((a, b) => b.issued_at.localeCompare(a.issued_at))
      .slice(0, limit)
      .map(fromRow);
  }
  const rows = await sql`
    SELECT * FROM attestations WHERE issued_by = ${key}
    ORDER BY issued_at DESC LIMIT ${limit}
  `;
  return rows.map(fromRow);
}

export async function countRecentBy(issuedBy, hours = 24) {
  const sql = await db();
  const key = String(issuedBy);
  const since = new Date(Date.now() - hours * 3600 * 1000).toISOString();
  if (!sql) return [...memory.values()].filter((r) => r.issued_by === key && r.issued_at >= since).length;
  const rows = await sql`SELECT COUNT(*)::int AS n FROM attestations WHERE issued_by = ${key} AND issued_at >= ${since}`;
  return rows[0]?.n ?? 0;
}

export async function revokeAttestation(id, revokedBy, reason) {
  const sql = await db();
  const at = new Date().toISOString();
  if (!sql) {
    const row = memory.get(id);
    if (!row || row.revoked_at) return fromRow(row) ?? null;
    Object.assign(row, { revoked_at: at, revoked_by: String(revokedBy), revocation_reason: reason });
    return fromRow(row);
  }
  await sql`
    UPDATE attestations
    SET revoked_at = ${at}, revoked_by = ${String(revokedBy)}, revocation_reason = ${reason}
    WHERE id = ${id} AND revoked_at IS NULL
  `;
  return getAttestation(id);
}
