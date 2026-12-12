// Deadline alerts for members: saved keyword searches over EU funding calls.
// A daily cron emails each member the calls that newly match one of their searches
// and close within ALERT_DAYS. A call is never emailed twice for the same alert.
//
//   GET    /api/tender-alerts           the member's saved alerts
//   POST   /api/tender-alerts  { q }    save an alert (members, up to MAX_ALERTS)
//   DELETE /api/tender-alerts?id=<id>   remove an alert
//   GET    /api/tender-alerts/run       daily cron (Authorization: Bearer CRON_SECRET)

import { BrevoClient } from '@getbrevo/brevo';
import { getDb } from '../_lib/db.js';
import { readUser, isActive, ensureMembershipSchema } from '../_lib/membership.js';
import { cachedCalls, parseTenderQuery } from './tenders.js';

const ALERT_DAYS = 45;
const MAX_ALERTS = 5;
const SITE = 'https://euindiaconnect.com';

let schemaReady = false;
async function ensureAlertSchema(sql) {
  if (schemaReady) return;
  await ensureMembershipSchema(sql);
  await sql`
    CREATE TABLE IF NOT EXISTS tender_alerts (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL,
      query TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_sent_at TIMESTAMPTZ
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS tender_alert_sent (
      alert_id INTEGER NOT NULL,
      call_url TEXT NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (alert_id, call_url)
    )
  `;
  schemaReady = true;
}

const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const day = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default async function handler(req, res) {
  const user = readUser(req);
  if (!user) return res.status(401).json({ error: 'Sign in to manage deadline alerts.' });

  const sql = await getDb();
  if (!sql) return res.status(503).json({ error: 'Alerts are not available right now.' });
  await ensureAlertSchema(sql);

  if (req.method === 'GET') {
    const alerts = await sql`SELECT id, query, created_at FROM tender_alerts WHERE user_id = ${user.userId} ORDER BY created_at`;
    return res.json({ alerts, isMember: isActive(user.memberUntil), max: MAX_ALERTS, days: ALERT_DAYS });
  }

  if (req.method === 'POST') {
    if (!isActive(user.memberUntil)) return res.status(402).json({ error: 'Deadline alerts are part of membership.' });
    const { q } = parseTenderQuery(req.body ?? {});
    if (!q) return res.status(400).json({ error: 'Enter a few keywords, for example “hydrogen” or “artificial intelligence”.' });
    const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM tender_alerts WHERE user_id = ${user.userId}`;
    if (count >= MAX_ALERTS) return res.status(400).json({ error: `You can keep up to ${MAX_ALERTS} alerts.` });
    const [alert] = await sql`INSERT INTO tender_alerts (user_id, query) VALUES (${user.userId}, ${q}) RETURNING id, query, created_at`;
    return res.status(201).json({ alert });
  }

  if (req.method === 'DELETE') {
    const query = req.query ?? Object.fromEntries(new URL(req.url ?? '/', 'http://localhost').searchParams);
    const id = Number.parseInt(query.id, 10);
    if (!id) return res.status(400).json({ error: 'Missing alert id.' });
    await sql`DELETE FROM tender_alert_sent WHERE alert_id IN (SELECT id FROM tender_alerts WHERE id = ${id} AND user_id = ${user.userId})`;
    await sql`DELETE FROM tender_alerts WHERE id = ${id} AND user_id = ${user.userId}`;
    return res.json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

function emailHtml(groups) {
  const sections = groups.map(({ query, calls }) => `
    <h3 style="font-family:Georgia,serif;margin:24px 0 8px">“${escapeHtml(query)}”</h3>
    <ul style="padding-left:18px;margin:0">
      ${calls.map((c) => `
        <li style="margin:0 0 10px">
          <a href="${escapeHtml(c.url)}">${escapeHtml(c.title)}</a><br>
          <span style="color:#555">${escapeHtml(c.programme ?? '')} · ${escapeHtml(c.status ?? '')} · deadline ${day(c.deadline)}</span>
        </li>`).join('')}
    </ul>`).join('');
  return `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#111;max-width:620px">
      <p>New EU funding calls matching your alerts, with a deadline in the next ${ALERT_DAYS} days.</p>
      ${sections}
      <p style="color:#555;font-size:12px;margin-top:28px">
        Source: European Commission, Funding &amp; Tenders Portal. Always confirm the deadline on the call page.<br>
        Manage or stop these alerts at <a href="${SITE}/misc/eu-funding-and-tenders">${SITE}/misc/eu-funding-and-tenders</a>.
      </p>
    </div>`;
}

export async function runAlerts(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) return res.status(401).json({ error: 'Unauthorized' });
  if (!process.env.BREVO_API_KEY) return res.status(503).json({ error: 'BREVO_API_KEY is not configured' });

  const sql = await getDb();
  await ensureAlertSchema(sql);
  const rows = await sql`
    SELECT a.id, a.query, u.email
    FROM tender_alerts a JOIN users u ON u.id = a.user_id
    WHERE u.member_until > NOW()
    ORDER BY u.email, a.id
  `;

  const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY });
  const byEmail = new Map();
  const results = { alerts: rows.length, emails: 0, calls: 0, failed: 0 };

  for (const row of rows) {
    try {
      const { calls } = await cachedCalls({ q: row.query, days: ALERT_DAYS });
      const sent = await sql`SELECT call_url FROM tender_alert_sent WHERE alert_id = ${row.id}`;
      const already = new Set(sent.map((s) => s.call_url));
      const now = new Date().toISOString();
      const fresh = calls.filter((c) => c.deadline >= now && !already.has(c.url)).slice(0, 15);
      if (fresh.length) {
        const list = byEmail.get(row.email) ?? [];
        list.push({ alertId: row.id, query: row.query, calls: fresh });
        byEmail.set(row.email, list);
      }
    } catch (err) {
      results.failed += 1;
      console.error(`Tender alert ${row.id} failed:`, err.message);
    }
  }

  for (const [email, groups] of byEmail) {
    try {
      const count = groups.reduce((n, g) => n + g.calls.length, 0);
      await brevo.transactionalEmails.sendTransacEmail({
        subject: `${count} EU funding ${count === 1 ? 'call' : 'calls'} matching your alerts`,
        htmlContent: emailHtml(groups),
        sender: { name: 'EU-India Connect', email: 'info@euindiaconnect.com' },
        to: [{ email }],
      });
      for (const g of groups) {
        for (const c of g.calls) {
          await sql`INSERT INTO tender_alert_sent (alert_id, call_url) VALUES (${g.alertId}, ${c.url}) ON CONFLICT DO NOTHING`;
        }
        await sql`UPDATE tender_alerts SET last_sent_at = NOW() WHERE id = ${g.alertId}`;
      }
      results.emails += 1;
      results.calls += count;
    } catch (err) {
      results.failed += 1;
      console.error('Tender alert email failed:', err.message);
    }
  }

  // Keep the shared default list warm for the homepage and the tenders page.
  await cachedCalls({ q: '', days: 30 }).catch(() => {});
  return res.json(results);
}
