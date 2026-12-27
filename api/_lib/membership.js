// Membership state and free-tier allowances.
//
// Every account gets one free month of full membership (TRIAL_DAYS), starting at sign-up,
// or at the first sign-in for accounts created before memberships existed. After that,
// `member_until` is extended by an online payment (see payments.js) or by staff
// (POST /api/auth/membership) when a membership is paid by invoice.
// Free use is counted per calendar month: per account when signed in, per IP otherwise.

import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { getDb } from './db.js';

export const TRIAL_DAYS = 30;
export const PLANS = ['academic', 'professional', 'corporate'];
export const FREE_ALLOWANCE = { 'company-check': 5, 'wallet-request': 3 };

let schemaReady = false;

export async function ensureMembershipSchema(sql) {
  if (schemaReady) return;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS plan VARCHAR(32)`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS member_until TIMESTAMPTZ`;
  await sql`
    CREATE TABLE IF NOT EXISTS feature_usage (
      subject TEXT NOT NULL,
      feature TEXT NOT NULL,
      period TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (subject, feature, period)
    )
  `;
  schemaReady = true;
}

export const isActive = (memberUntil) => Boolean(memberUntil) && new Date(memberUntil).getTime() > Date.now();

export function membershipOf(row) {
  const memberUntil = row?.member_until ? new Date(row.member_until).toISOString() : null;
  return { plan: row?.plan ?? null, memberUntil, isMember: isActive(memberUntil) };
}

// The signed-in user from a Bearer token, or null. Never rejects the request.
export function readUser(req) {
  const header = req.headers?.authorization ?? '';
  const secret = process.env.JWT_SECRET;
  if (!secret || !header.startsWith('Bearer ')) return null;
  try {
    return jwt.verify(header.slice(7), secret);
  } catch {
    return null;
  }
}

function clientIp(req) {
  const forwarded = String(req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim();
  return forwarded || req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

const currentPeriod = () => new Date().toISOString().slice(0, 7);

// Who is using a free allowance. IPs are hashed so raw addresses are never stored.
function subjectFor(req, user) {
  if (user?.userId) return `u:${user.userId}`;
  const salt = process.env.JWT_SECRET || 'eu-india-connect';
  return `ip:${crypto.createHash('sha256').update(`${clientIp(req)}|${salt}`).digest('hex').slice(0, 32)}`;
}

// The allowance for one feature. Members are not metered. If the database is not
// reachable the allowance is not enforced, so an outage never blocks the tool.
export async function readAllowance(req, feature) {
  const user = readUser(req);
  const limit = FREE_ALLOWANCE[feature];
  if (isActive(user?.memberUntil) || !limit) return { metered: false, signedIn: Boolean(user) };

  const subject = subjectFor(req, user);
  const period = currentPeriod();
  try {
    const sql = await getDb();
    if (!sql) return { metered: false, signedIn: Boolean(user) };
    await ensureMembershipSchema(sql);
    const rows = await sql`
      SELECT used FROM feature_usage
      WHERE subject = ${subject} AND feature = ${feature} AND period = ${period}
    `;
    const used = rows[0]?.used ?? 0;
    return { metered: true, signedIn: Boolean(user), subject, feature, period, limit, used, remaining: Math.max(0, limit - used) };
  } catch (err) {
    console.error('Allowance lookup failed:', err.message);
    return { metered: false, signedIn: Boolean(user) };
  }
}

export async function spendAllowance(allowance) {
  if (!allowance?.metered) return allowance;
  try {
    const sql = await getDb();
    const rows = await sql`
      INSERT INTO feature_usage (subject, feature, period, used)
      VALUES (${allowance.subject}, ${allowance.feature}, ${allowance.period}, 1)
      ON CONFLICT (subject, feature, period) DO UPDATE SET used = feature_usage.used + 1
      RETURNING used
    `;
    const used = rows[0]?.used ?? allowance.used + 1;
    return { ...allowance, used, remaining: Math.max(0, allowance.limit - used) };
  } catch (err) {
    console.error('Allowance update failed:', err.message);
    return allowance;
  }
}

// What the browser is told about an allowance (never the hashed subject).
export function publicAllowance(allowance) {
  if (!allowance?.metered) return null;
  const { limit, used, remaining, signedIn } = allowance;
  return { limit, used, remaining, signedIn, resets: 'monthly' };
}
