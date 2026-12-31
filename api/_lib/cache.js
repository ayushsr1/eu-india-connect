import { getDb, ensureTable } from './db.js';

// ⏱️ Extended to 5 minutes to prevent continuous page reloading loops
const TTL_MS = 5 * 60 * 1000; 
const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;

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
    // Updated SQL matching the 5 minute window rule
    const rows = await sql`
      SELECT data FROM api_cache
      WHERE key = ${key}
      AND created_at > NOW() - INTERVAL '5 minutes'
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
    
    // ⚡ FIXED: Explicitly stringify the object payload so Neon stores pristine JSON text
    const stringifiedData = JSON.stringify(data);
    
    await sql`
      INSERT INTO api_cache (key, data, created_at)
      VALUES (${key}, ${stringifiedData}, NOW())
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
    // Tenders keep a 14-day fallback and CMS rows are a last good copy, so neither expires after a day.
    await sql`
      DELETE FROM api_cache
      WHERE created_at < NOW() - INTERVAL '1 day'
        AND key NOT LIKE 'cms:%'
        AND (key NOT LIKE 'tenders:%' OR created_at < NOW() - INTERVAL '14 days')
    `;
  } catch (e) {
    console.warn('Cache cleanup failed:', e.message);
  }
}
