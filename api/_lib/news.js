// News items collected by the news job, kept in the site's own database (not in the CMS).
import { getDb } from './db.js';

let ready = false;

async function table() {
  const sql = await getDb();
  if (!sql) return null;
  if (!ready) {
    await sql`
      CREATE TABLE IF NOT EXISTS news_items (
        id SERIAL PRIMARY KEY,
        url TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        source TEXT NOT NULL,
        source_domain TEXT,
        published_on DATE,
        summary TEXT,
        topic TEXT NOT NULL DEFAULT 'other',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS news_job_state (
        id INT PRIMARY KEY,
        last_attempt TIMESTAMPTZ,
        last_success TIMESTAMPTZ
      )
    `;
    ready = true;
  }
  return sql;
}

export async function existingUrls(urls) {
  const sql = await table();
  if (!sql || !urls.length) return new Set();
  const rows = await sql`SELECT url FROM news_items WHERE url = ANY(${urls})`;
  return new Set(rows.map((r) => r.url));
}

export async function saveNews(item) {
  const sql = await table();
  if (!sql) throw new Error('DATABASE_URL is not configured');
  await sql`
    INSERT INTO news_items (url, title, source, source_domain, published_on, summary, topic)
    VALUES (${item.url}, ${item.title}, ${item.source}, ${item.sourceDomain}, ${item.publishedOn}, ${item.summary}, ${item.topic})
    ON CONFLICT (url) DO NOTHING
  `;
}

// Days of history covered by each news view. Daily includes yesterday because items carry a date, not a time.
export const PERIOD_DAYS = { day: 1, week: 7, month: 30 };

export async function listNews(limit, period) {
  const sql = await table();
  if (!sql) return [];
  const days = PERIOD_DAYS[period] ?? null;
  const rows = await sql`
    SELECT title, url, source, published_on, summary, topic
    FROM news_items
    WHERE ${days}::int IS NULL OR published_on >= CURRENT_DATE - ${days}::int
    ORDER BY published_on DESC NULLS LAST, created_at DESC
    LIMIT ${limit}
  `;
  return rows.map((r) => ({
    title: r.title,
    url: r.url,
    source: r.source,
    publishedOn: r.published_on instanceof Date ? r.published_on.toISOString().slice(0, 10) : r.published_on,
    summary: r.summary ?? null,
    topic: r.topic ?? 'other',
    origin: 'news-job',
  }));
}

export async function getJobState() {
  const sql = await table();
  if (!sql) return { lastSuccess: null };
  const [row] = await sql`SELECT last_success FROM news_job_state WHERE id = 1`;
  return { lastSuccess: row?.last_success ? new Date(row.last_success) : null };
}

export async function markJobSuccess() {
  const sql = await table();
  if (!sql) return;
  await sql`
    INSERT INTO news_job_state (id, last_attempt, last_success) VALUES (1, NOW(), NOW())
    ON CONFLICT (id) DO UPDATE SET last_success = NOW()
  `;
}

/** True for exactly one caller per window, so concurrent page loads start a single refresh. */
export async function claimJobAttempt(minutes) {
  const sql = await table();
  if (!sql) return false;
  const rows = await sql`
    INSERT INTO news_job_state (id, last_attempt) VALUES (1, NOW())
    ON CONFLICT (id) DO UPDATE SET last_attempt = NOW()
    WHERE news_job_state.last_attempt IS NULL
       OR news_job_state.last_attempt < NOW() - (${minutes}::int * INTERVAL '1 minute')
    RETURNING id
  `;
  return rows.length > 0;
}
