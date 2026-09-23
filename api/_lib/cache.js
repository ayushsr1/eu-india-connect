import { getDb, ensureTable } from './db.js';

const TTL_MS = 60 * 1000;
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;

const mem = new Map();
let lastCleanup = 0;

export function getMem(key) {
  const e = mem.get(key);
  if (!e || Date.now() - e.ts > TTL_MS) {
    mem.delete(key);
    return null;
  }
  return e.data;
}

export function setMem(key, data) {
  mem.set(key, { ts: Date.now(), data });
}

export async function getDbCache(key) {
  const sql = await getDb();
  if (!sql) return null;
  try {
    await ensureTable(sql);
    const rows = await sql`
      SELECT data FROM api_cache
      WHERE key = ${key}
      AND created_at > NOW() - INTERVAL '60 seconds'
      LIMIT 1
    `;
    return rows[0]?.data ?? null;
  } catch (e) {
    console.warn('DB cache read failed:', e.message);
    return null;
  }
}

export async function setDbCache(key, data) {
  const sql = await getDb();
  if (!sql) return;
  try {
    await ensureTable(sql);
    await sql`
      INSERT INTO api_cache (key, data, created_at)
      VALUES (${key}, ${data}, NOW())
      ON CONFLICT (key) DO UPDATE
      SET data = EXCLUDED.data, created_at = NOW()
    `;
  } catch (e) {
    console.warn('DB cache write failed:', e.message);
  }
}

export async function cleanupExpired() {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL_MS) return;
  lastCleanup = now;

  const sql = await getDb();
  if (!sql) return;
  try {
    await ensureTable(sql);
    await sql`
      DELETE FROM api_cache
      WHERE created_at < NOW() - INTERVAL '1 hour'
    `;
  } catch (e) {
    console.warn('Cache cleanup failed:', e.message);
  }
}