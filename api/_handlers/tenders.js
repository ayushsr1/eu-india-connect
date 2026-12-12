// EU funding calls with a deadline coming up, from the European Commission's
// Funding & Tenders Portal search API (SEDIA). Only what the portal returns is shown:
// no invented budgets, dates or fallback records.
//
// GET /api/tenders?q=<keywords>&days=<7..90>
//   Everyone: how many calls close in the window, and the soonest one.
//   Members:  every call in the window.

import { getDb, ensureTable } from '../_lib/db.js';
import { readUser, isActive } from '../_lib/membership.js';

const SEARCH_URL = 'https://api.tech.ec.europa.eu/search-api/prod/rest/search';
const PORTAL = 'https://ec.europa.eu/info/funding-tenders/opportunities/portal/screen/opportunities';
const STATUS = { 31094501: 'Forthcoming', 31094502: 'Open' };
const PAGE_SIZE = 50;
const MAX_CALLS = 300;
const CACHE_HOURS = 6;
const TIMEOUT_MS = 30000;

const PROGRAMMES = {
  HORIZON: 'Horizon Europe', DIGITAL: 'Digital Europe', CEF: 'Connecting Europe Facility',
  ERASMUS: 'Erasmus+', CREA: 'Creative Europe', SMP: 'Single Market Programme', LIFE: 'LIFE',
  EU4H: 'EU4Health', ESC: 'European Solidarity Corps', CERV: 'Citizens, Equality, Rights and Values',
  EDF: 'European Defence Fund', AGRIP: 'Agricultural promotion', EMFAF: 'Maritime, Fisheries and Aquaculture Fund',
  I3: 'Interregional Innovation Investments', RFCS: 'Research Fund for Coal and Steel', EURATOM: 'Euratom',
  INNOVFUND: 'Innovation Fund', SOCPL: 'Social prerogatives', JUST: 'Justice', UCPM: 'Union Civil Protection',
  AMIF: 'Asylum, Migration and Integration Fund', ISF: 'Internal Security Fund', BMVI: 'Border Management and Visa',
  EUAF: 'Anti-Fraud Programme', PPPA: 'Pilot projects', EUBA: 'EU Bodies and Agencies', IMREG: 'Cohesion policy information',
  EuropeAid: 'International partnerships (EuropeAid)',
};

const mem = new Map();

const first = (v) => (Array.isArray(v) ? v[0] : v) ?? null;
const sediaDate = (d) => d.toISOString().replace('Z', '+0000');
// SEDIA writes offsets as +0000; give Date the +00:00 form it parses reliably.
const parseDate = (s) => new Date(String(s).replace(/([+-]\d\d)(\d\d)$/, '$1:$2'));

function programmeOf(identifier) {
  const prefix = String(identifier ?? '').split(/[-/]/)[0];
  return PROGRAMMES[prefix] ?? (prefix || null);
}

function toCall(item, from, to) {
  const m = item.metadata ?? {};
  const identifier = first(m.identifier);
  const type = first(m.type);
  const deadlines = (m.deadlineDate ?? []).map(parseDate).filter((d) => !Number.isNaN(d.getTime()));
  const next = deadlines.filter((d) => d >= from).sort((a, b) => a - b)[0];
  if (!next || next > to) return null;

  // Cascade-funding calls (type 8) link to their own portal page; topics link by identifier.
  const url = type === '8' && /^https:\/\/ec\.europa\.eu\//.test(item.url ?? '')
    ? item.url
    : `${PORTAL}/topic-details/${encodeURIComponent(identifier)}`;

  return {
    id: identifier,
    title: (type === '8' ? item.summary : first(m.title)) || item.summary || identifier,
    parentTitle: type === '8' ? first(m.title) : null,
    callId: first(m.callIdentifier),
    programme: programmeOf(identifier),
    status: STATUS[first(m.status)] ?? null,
    kind: type === '8' ? 'Cascade funding' : type === '2' ? 'Call for proposals (external action)' : 'Call for proposals',
    deadline: next.toISOString(),
    deadlineModel: first(m.deadlineModel),
    actionType: first(m.typesOfAction),
    url,
  };
}

async function fetchPage({ q, from, to, page }) {
  const query = {
    bool: {
      must: [
        { terms: { type: ['1', '2', '8'] } },
        { terms: { status: Object.keys(STATUS) } },
        { range: { deadlineDate: { gte: sediaDate(from), lte: sediaDate(to) } } },
      ],
    },
  };
  const form = new FormData();
  form.append('query', new Blob([JSON.stringify(query)], { type: 'application/json' }));
  form.append('languages', new Blob([JSON.stringify(['en'])], { type: 'application/json' }));
  form.append('sort', new Blob([JSON.stringify({ field: 'deadlineDate', order: 'ASC' })], { type: 'application/json' }));

  const params = new URLSearchParams({ apiKey: 'SEDIA', text: q || '***', pageSize: String(PAGE_SIZE), pageNumber: String(page) });
  const res = await fetch(`${SEARCH_URL}?${params}`, { method: 'POST', body: form, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`SEDIA answered ${res.status}`);
  return res.json();
}

// All calls with a deadline in the next `days` days, soonest first.
export async function searchCalls({ q = '', days = 30 } = {}) {
  const from = new Date();
  const to = new Date(from.getTime() + days * 86400000);
  const firstPage = await fetchPage({ q, from, to, page: 1 });
  const reported = Number(firstPage.totalResults) || 0;
  const pages = Math.min(Math.ceil(reported / PAGE_SIZE), Math.ceil(MAX_CALLS / PAGE_SIZE));
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, i) => fetchPage({ q, from, to, page: i + 2 })),
  );

  const seen = new Set();
  const calls = [firstPage, ...rest]
    .flatMap((p) => p.results ?? [])
    .map((item) => toCall(item, from, to))
    .filter((c) => c && !seen.has(c.url) && seen.add(c.url))
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  return {
    calls,
    total: calls.length,
    complete: reported <= MAX_CALLS,
    days,
    query: q,
    fetchedAt: from.toISOString(),
    source: { name: 'European Commission, Funding & Tenders Portal', url: `${PORTAL}/calls-for-proposals` },
  };
}

async function readCache(key) {
  const hit = mem.get(key);
  if (hit && Date.now() - hit.ts < CACHE_HOURS * 3600000) return hit.data;
  try {
    const sql = await getDb();
    if (!sql) return null;
    await ensureTable(sql);
    const rows = await sql`
      SELECT data FROM api_cache
      WHERE key = ${key} AND created_at > NOW() - make_interval(hours => ${CACHE_HOURS})
      LIMIT 1
    `;
    const data = rows[0]?.data ?? null;
    const parsed = typeof data === 'string' ? JSON.parse(data) : data;
    if (parsed) mem.set(key, { ts: Date.parse(parsed.fetchedAt) || Date.now(), data: parsed });
    return parsed;
  } catch (err) {
    console.warn('Tenders cache read failed:', err.message);
    return null;
  }
}

async function writeCache(key, data) {
  mem.set(key, { ts: Date.now(), data });
  try {
    const sql = await getDb();
    if (!sql) return;
    await ensureTable(sql);
    await sql`
      INSERT INTO api_cache (key, data, created_at) VALUES (${key}, ${JSON.stringify(data)}, NOW())
      ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, created_at = NOW()
    `;
  } catch (err) {
    console.warn('Tenders cache write failed:', err.message);
  }
}

export async function cachedCalls({ q = '', days = 30 } = {}) {
  const key = `tenders:v1:${days}:${q.toLowerCase()}`;
  const cached = await readCache(key);
  if (cached) return cached;
  const fresh = await searchCalls({ q, days });
  await writeCache(key, fresh);
  return fresh;
}

export function parseTenderQuery(query = {}) {
  const q = String(query.q ?? '').replace(/[^\p{L}\p{N}\s\-.,/&]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  const days = Math.min(90, Math.max(7, Number.parseInt(query.days, 10) || 30));
  return { q, days };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const query = req.query ?? Object.fromEntries(new URL(req.url ?? '/', 'http://localhost').searchParams);
  const { q, days } = parseTenderQuery(query);
  const member = isActive(readUser(req)?.memberUntil);

  try {
    const data = await cachedCalls({ q, days });
    // The cache can be hours old; never show a call whose deadline has passed since.
    const now = new Date().toISOString();
    const calls = data.calls.filter((c) => c.deadline >= now);
    res.setHeader('Cache-Control', 'private, max-age=300');
    return res.status(200).json({
      ...data,
      total: calls.length,
      calls: member ? calls : calls.slice(0, 1),
      locked: member ? 0 : Math.max(0, calls.length - 1),
      isMember: member,
    });
  } catch (err) {
    console.error('Tenders lookup failed:', err.message);
    return res.status(502).json({ error: 'The Commission’s portal did not answer. Try again shortly.' });
  }
}
