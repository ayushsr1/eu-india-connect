import { getDb } from './db.js';

const API_BASE =
  'https://language-tools.ec.europa.eu/etranslation/api';

function getCredentials() {
  const username = process.env.EU_DGT_USERNAME;
  const password = process.env.EU_DGT_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'eTranslation credentials are not configured'
    );
  }

  return `Basic ${Buffer.from(
    `${username}:${password}`
  ).toString('base64')}`;
}

export async function callEtranslation(
  apiPath,
  options = {}
) {
  const cleanPath = apiPath.replace(/^\/+/, '');

  const response = await fetch(
    `${API_BASE}/${cleanPath}`,
    {
      ...options,

      headers: {
        Authorization: getCredentials(),
        Accept: 'application/json',
        ...options.headers,
      },
    }
  );

  const text = await response.text();

  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = {
      message: text,
    };
  }

  if (!response.ok) {
    const error = new Error(
      data?.errorMessage ||
      data?.message ||
      `eTranslation returned HTTP ${response.status}`
    );

    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
}

export async function ensureTranslationJobsTable(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS translation_jobs (
      external_reference TEXT PRIMARY KEY,
      request_id TEXT UNIQUE,
      status TEXT NOT NULL,
      source_language TEXT NOT NULL,
      target_languages JSONB NOT NULL,
      original_text TEXT NOT NULL,
      translations JSONB NOT NULL DEFAULT '[]'::jsonb,
      error JSONB,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_translation_jobs_request_id
    ON translation_jobs (request_id)
  `;
}

export async function getTranslationDb() {
  const sql = await getDb();

  if (!sql) {
    throw new Error(
      'DATABASE_URL is required for asynchronous translation results'
    );
  }

  await ensureTranslationJobsTable(sql);

  return sql;
}

export function toPublicJob(row) {
  if (!row) return null;

  return {
    requestId: row.request_id,
    externalReference: row.external_reference,
    status: row.status,
    sourceLanguage: row.source_language,
    targetLanguages: row.target_languages,
    originalText: row.original_text,
    translations: row.translations || [],
    error: row.error || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}