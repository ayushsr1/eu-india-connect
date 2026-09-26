import { neon } from '@neondatabase/serverless';

let tableReady = false;
// ⚡ CRUCIAL: Instantiate the client globally so it persists across Vercel warm starts!
const sqlClient = process.env.DATABASE_URL ? neon(process.env.DATABASE_URL) : null;

export async function getDb() {
  return sqlClient;
}

export async function ensureTable(sql) {
  if (tableReady) return;
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS api_cache (
        key TEXT PRIMARY KEY,
        data JSONB NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_api_cache_created
      ON api_cache (created_at)
    `;
    tableReady = true;
  } catch (err) {
    console.error('Failed to initialize database table schemas:', err.message);
  }
}
