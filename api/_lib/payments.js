// Paid membership through Razorpay Standard Checkout.
//
// One payment buys MEMBERSHIP_DAYS of membership, added to whatever is left of the current
// membership. It is a one-time order: nothing renews by itself.
//
//   GET  /api/payments/config    price and public key; { enabled: false } until configured
//   POST /api/payments/order     { plan }  creates a Razorpay order for the signed-in user
//   POST /api/payments/verify    checkout response; verifies, captures and extends membership
//   POST /api/payments/webhook   Razorpay webhook (payment.captured, order.paid), the fallback
//                                when the browser closes before /verify runs
//
// Environment: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET,
// MEMBERSHIP_PRICE (smallest currency unit, e.g. paise), MEMBERSHIP_CURRENCY (default INR),
// MEMBERSHIP_DAYS (default 365).

import crypto from 'node:crypto';
import { getDb } from './db.js';
import { ensureMembershipSchema, PLANS } from './membership.js';

const RAZORPAY_API = 'https://api.razorpay.com/v1';

export function paymentConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  const amount = Number.parseInt(process.env.MEMBERSHIP_PRICE ?? '', 10);
  const currency = (process.env.MEMBERSHIP_CURRENCY || 'INR').trim().toUpperCase();
  const days = Number.parseInt(process.env.MEMBERSHIP_DAYS || '365', 10);
  const enabled = Boolean(keyId && keySecret && amount > 0 && days > 0 && /^[A-Z]{3}$/.test(currency));
  return { enabled, keyId, keySecret, amount, currency, days, webhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET?.trim() };
}

let schemaReady = false;
async function ensurePaymentSchema(sql) {
  if (schemaReady) return;
  await ensureMembershipSchema(sql);
  await sql`
    CREATE TABLE IF NOT EXISTS payment_orders (
      order_id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      amount INTEGER NOT NULL,
      currency VARCHAR(3) NOT NULL,
      days INTEGER NOT NULL,
      plan VARCHAR(32),
      status VARCHAR(16) NOT NULL DEFAULT 'created',
      payment_id TEXT UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      paid_at TIMESTAMPTZ
    )
  `;
  schemaReady = true;
}

// Constant-time comparison of two hex digests.
export function sameHex(a, b) {
  const x = Buffer.from(String(a ?? ''), 'utf8');
  const y = Buffer.from(String(b ?? ''), 'utf8');
  return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y);
}

const hmac = (secret, message) => crypto.createHmac('sha256', secret).update(message).digest('hex');

// Checkout signature: HMAC-SHA256 of "<order_id>|<payment_id>" with the key secret.
export const checkoutSignatureValid = (orderId, paymentId, signature, keySecret) =>
  sameHex(hmac(keySecret, `${orderId}|${paymentId}`), signature);

// Webhook signature: HMAC-SHA256 of the raw request body with the webhook secret.
export const webhookSignatureValid = (rawBody, signature, webhookSecret) =>
  Boolean(rawBody && webhookSecret) && sameHex(hmac(webhookSecret, rawBody), signature);

async function razorpay(cfg, path, { method = 'GET', body } = {}) {
  const res = await fetch(`${RAZORPAY_API}${path}`, {
    method,
    headers: {
      Authorization: `Basic ${Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString('base64')}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.description || `Razorpay responded ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return data;
}

// Marks the order paid and extends the member in one statement, so a payment is credited
// exactly once even when /verify and the webhook arrive together. Returns the updated user,
// or null if the order was already credited (or does not exist).
async function creditOrder(sql, orderId, paymentId) {
  const rows = await sql`
    WITH paid AS (
      UPDATE payment_orders
      SET status = 'paid', payment_id = ${paymentId}, paid_at = NOW()
      WHERE order_id = ${orderId} AND status <> 'paid'
      RETURNING user_id, days, plan
    )
    UPDATE users u
    SET member_until = GREATEST(COALESCE(u.member_until, NOW()), NOW()) + make_interval(days => paid.days),
        plan = COALESCE(paid.plan, u.plan)
    FROM paid
    WHERE u.id = paid.user_id
    RETURNING u.id, u.email, u.persona, u.plan, u.member_until
  `;
  return rows[0] ?? null;
}

// A payment counts once Razorpay has captured it for this order's exact amount.
// Authorised payments are captured here, so it works whatever the capture setting is.
async function capturedPayment(cfg, order, paymentId) {
  let payment = await razorpay(cfg, `/payments/${encodeURIComponent(paymentId)}`);
  if (payment.order_id !== order.order_id || payment.amount !== order.amount || payment.currency !== order.currency) {
    throw Object.assign(new Error('The payment does not match this order.'), { status: 400 });
  }
  if (payment.status === 'authorized') {
    payment = await razorpay(cfg, `/payments/${encodeURIComponent(paymentId)}/capture`, {
      method: 'POST',
      body: { amount: order.amount, currency: order.currency },
    });
  }
  if (payment.status !== 'captured') {
    throw Object.assign(new Error('The payment has not been completed.'), { status: 402 });
  }
  return payment;
}

export function registerPaymentRoutes(app, { authenticateToken, generateToken, publicUser }) {
  app.get('/api/payments/config', (req, res) => {
    const cfg = paymentConfig();
    res.set('Cache-Control', 'no-store');
    if (!cfg.enabled) return res.json({ enabled: false });
    return res.json({ enabled: true, keyId: cfg.keyId, amount: cfg.amount, currency: cfg.currency, days: cfg.days });
  });

  app.post('/api/payments/order', authenticateToken, async (req, res) => {
    const cfg = paymentConfig();
    if (!cfg.enabled) return res.status(503).json({ error: 'Online payment is not available. Write to us for an invoice.' });
    const plan = PLANS.includes(req.body?.plan) ? req.body.plan : null;
    try {
      const sql = await getDb();
      if (!sql) return res.status(503).json({ error: 'Payment is not available right now.' });
      await ensurePaymentSchema(sql);
      const order = await razorpay(cfg, '/orders', {
        method: 'POST',
        body: {
          amount: cfg.amount,
          currency: cfg.currency,
          receipt: `eic-${req.user.userId}-${Date.now().toString(36)}`,
          notes: { user_id: String(req.user.userId), email: req.user.email ?? '', plan: plan ?? '', days: String(cfg.days) },
        },
      });
      await sql`
        INSERT INTO payment_orders (order_id, user_id, amount, currency, days, plan)
        VALUES (${order.id}, ${req.user.userId}, ${order.amount}, ${order.currency}, ${cfg.days}, ${plan})
      `;
      return res.json({ orderId: order.id, amount: order.amount, currency: order.currency, keyId: cfg.keyId, days: cfg.days });
    } catch (err) {
      console.error('Payment order failed:', err.message);
      return res.status(502).json({ error: 'Could not start the payment. Please try again.' });
    }
  });

  app.post('/api/payments/verify', authenticateToken, async (req, res) => {
    const cfg = paymentConfig();
    if (!cfg.enabled) return res.status(503).json({ error: 'Online payment is not available.' });
    const orderId = String(req.body?.razorpay_order_id ?? '');
    const paymentId = String(req.body?.razorpay_payment_id ?? '');
    const signature = String(req.body?.razorpay_signature ?? '');
    try {
      const sql = await getDb();
      if (!sql) return res.status(503).json({ error: 'Payment could not be confirmed right now.' });
      await ensurePaymentSchema(sql);
      // The order id is taken from our own record, never from the browser alone.
      const [order] = await sql`
        SELECT order_id, user_id, amount, currency, status, payment_id FROM payment_orders
        WHERE order_id = ${orderId} AND user_id = ${req.user.userId}
      `;
      if (!order || !checkoutSignatureValid(order.order_id, paymentId, signature, cfg.keySecret)) {
        return res.status(400).json({ error: 'The payment could not be verified.' });
      }
      if (order.status !== 'paid') {
        await capturedPayment(cfg, order, paymentId);
        await creditOrder(sql, order.order_id, paymentId);
      }
      const [user] = await sql`SELECT id, email, persona, plan, member_until FROM users WHERE id = ${req.user.userId}`;
      return res.json({ user: publicUser(user), token: generateToken(user) });
    } catch (err) {
      console.error('Payment verification failed:', err.message);
      const status = err.status === 400 || err.status === 402 ? err.status : 502;
      return res.status(status).json({
        error: status === 502 ? 'The payment went through but could not be confirmed yet. It will be applied shortly; write to us if it is not.' : err.message,
      });
    }
  });

  app.post('/api/payments/webhook', async (req, res) => {
    const cfg = paymentConfig();
    if (!webhookSignatureValid(req.rawBody, req.headers['x-razorpay-signature'], cfg.webhookSecret)) {
      return res.status(400).json({ error: 'Invalid signature' });
    }
    const event = req.body?.event;
    const payment = req.body?.payload?.payment?.entity;
    if (!['payment.captured', 'order.paid'].includes(event) || payment?.status !== 'captured' || !payment.order_id) {
      return res.json({ ok: true, ignored: true });
    }
    try {
      const sql = await getDb();
      if (!sql) return res.status(503).json({ error: 'Database unavailable' });
      await ensurePaymentSchema(sql);
      const [order] = await sql`SELECT order_id, amount, currency FROM payment_orders WHERE order_id = ${payment.order_id}`;
      if (!order) return res.json({ ok: true, ignored: true });
      if (payment.amount !== order.amount || payment.currency !== order.currency) {
        console.error('Webhook amount mismatch for order', order.order_id);
        return res.json({ ok: true, ignored: true });
      }
      await creditOrder(sql, order.order_id, payment.id);
      return res.json({ ok: true });
    } catch (err) {
      console.error('Payment webhook failed:', err.message);
      // A non-2xx response makes Razorpay retry later.
      return res.status(500).json({ error: 'Could not record the payment' });
    }
  });
}
