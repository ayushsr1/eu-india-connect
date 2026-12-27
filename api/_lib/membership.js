// Membership state and free-tier allowances.
//
// Every account gets one free month of full membership (TRIAL_DAYS), starting at sign-up,
// or at the first sign-in for accounts created before memberships existed. After that,
// `member_until` is extended by an online payment (see payments.js) or by staff
// (POST /api/auth/membership) when a membership is paid by invoice.
// Free use is counted per calendar month: per account when signed in, per IP otherwise.
// Wallet requests can also be tried without an account, on a guest pass: a random id signed by
// this server, good for GUEST_ALLOWANCE['wallet-request'] requests in total.

import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { getDb } from './db.js';

export const TRIAL_DAYS = 30;
export const PLANS = ['academic', 'professional', 'corporate'];
export const FREE_ALLOWANCE = { 'company-check': 5, 'wallet-request': 6 };
export const GUEST_ALLOWANCE = { 'wallet-request': 2 };
// New guest passes per network per month, so clearing the browser does not mean unlimited requests.
export const GUEST_PASSES_PER_MONTH = 3;
const GUEST_PASS_DAYS = 30;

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

// Guest passes are signed with their own key, so no sign-in check elsewhere ever accepts one.
const guestSecret = () => (process.env.JWT_SECRET ? `${process.env.JWT_SECRET}:guest-pass` : null);

export function issueGuestPass() {
  const secret = guestSecret();
  if (!secret) return null;
  const guestId = crypto.randomBytes(12).toString('base64url');
  return { guestId, token: jwt.sign({ guestId }, secret, { expiresIn: `${GUEST_PASS_DAYS}d`, audience: 'guest-pass' }) };
}

export function readGuestPass(token) {
  const secret = guestSecret();
  if (!secret || typeof token !== 'string') return null;
  try {
    const { guestId } = jwt.verify(token, secret, { audience: 'guest-pass' });
    return typeof guestId === 'string' && /^[A-Za-z0-9_-]{16}$/.test(guestId) ? { guestId } : null;
  } catch {
    return null;
  }
}

// The guest pass on a request, sent as `Authorization: Guest <token>`.
export function readGuest(req) {
  const header = req.headers?.authorization ?? '';
  return header.startsWith('Guest ') ? readGuestPass(header.slice(6)) : null;
}

function clientIp(req) {
  const forwarded = String(req.headers?.['x-forwarded-for'] ?? '').split(',')[0].trim();
  return forwarded || req.headers?.['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
}

const currentPeriod = () => new Date().toISOString().slice(0, 7);

// Who is using a free allowance. IPs are hashed so raw addresses are never stored.
function ipSubject(req) {
  const salt = process.env.JWT_SECRET || 'eu-india-connect';
  return `ip:${crypto.createHash('sha256').update(`${clientIp(req)}|${salt}`).digest('hex').slice(0, 32)}`;
}

function subjectFor(req, user) {
  return user?.userId ? `u:${user.userId}` : ipSubject(req);
}

// Reads how much of an allowance a subject has used in a period. If the database is not reachable
// the allowance is not enforced, so an outage never blocks the tool.
async function usage({ subject, feature, period, limit, ...rest }) {
  try {
    const sql = await getDb();
    if (!sql) return { metered: false, ...rest };
    await ensureMembershipSchema(sql);
    const rows = await sql`
      SELECT used FROM feature_usage
      WHERE subject = ${subject} AND feature = ${feature} AND period = ${period}
    `;
    const used = rows[0]?.used ?? 0;
    return { metered: true, subject, feature, period, limit, used, remaining: Math.max(0, limit - used), ...rest };
  } catch (err) {
    console.error('Allowance lookup failed:', err.message);
    return { metered: false, ...rest };
  }
}

// A guest pass's allowance: a fixed number of uses for the life of the pass.
export function readGuestAllowance(guest, feature) {
  const limit = GUEST_ALLOWANCE[feature];
  if (!guest?.guestId || !limit) return { metered: false, signedIn: false, guest: true };
  return usage({ subject: `g:${guest.guestId}`, feature, period: 'pass', limit, signedIn: false, guest: true });
}

// How many guest passes this network has been given this month.
export function readGuestPassAllowance(req) {
  return usage({ subject: ipSubject(req), feature: 'guest-pass', period: currentPeriod(), limit: GUEST_PASSES_PER_MONTH, signedIn: false });
}

// The allowance for one feature. Members are not metered.
export async function readAllowance(req, feature) {
  const user = readUser(req);
  const limit = FREE_ALLOWANCE[feature];
  if (isActive(user?.memberUntil) || !limit) return { metered: false, signedIn: Boolean(user) };
  return usage({ subject: subjectFor(req, user), feature, period: currentPeriod(), limit, signedIn: Boolean(user) });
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

// Takes one use before the work is done, in a single statement, so simultaneous requests cannot all
// pass the same check: only as many succeed as uses remain. Returns the allowance after the use, or
// null when none is left. Unmetered allowances (members, or no database) always succeed.
export async function reserveAllowance(allowance) {
  if (!allowance?.metered) return allowance;
  try {
    const sql = await getDb();
    const rows = await sql`
      INSERT INTO feature_usage (subject, feature, period, used)
      VALUES (${allowance.subject}, ${allowance.feature}, ${allowance.period}, 1)
      ON CONFLICT (subject, feature, period) DO UPDATE SET used = feature_usage.used + 1
      WHERE feature_usage.used < ${allowance.limit}
      RETURNING used
    `;
    if (!rows.length) return null;
    const { used } = rows[0];
    return { ...allowance, used, remaining: Math.max(0, allowance.limit - used) };
  } catch (err) {
    console.error('Allowance update failed:', err.message);
    return allowance;
  }
}

// Gives back a use reserved for work that then failed.
export async function releaseAllowance(allowance) {
  if (!allowance?.metered) return;
  try {
    const sql = await getDb();
    await sql`
      UPDATE feature_usage SET used = GREATEST(used - 1, 0)
      WHERE subject = ${allowance.subject} AND feature = ${allowance.feature} AND period = ${allowance.period}
    `;
  } catch (err) {
    console.error('Allowance release failed:', err.message);
  }
}

// What the browser is told about an allowance (never the hashed subject).
export function publicAllowance(allowance) {
  if (!allowance?.metered) return null;
  const { limit, used, remaining, signedIn, guest } = allowance;
  return guest ? { limit, used, remaining, signedIn: false, guest: true, resets: 'never' } : { limit, used, remaining, signedIn, resets: 'monthly' };
}
