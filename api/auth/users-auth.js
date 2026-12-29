import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { getDb } from '../_lib/db.js'

// EBSI & API Route Handlers
import resolveDidHandler from '../_ebsi/resolveDid.js';
import verifyJwtHandler from '../_ebsi/verify-jwt.js';
import definitionsHandler from '../_ebsi/services/definitions.js';
import requestObjectHandler from '../_ebsi/services/request-object.js';
import requestToWalletHandler from '../_ebsi/services/request-to-wallet.js';
import chatHandler from '../chat.js';
import leadHandler from '../_handlers/lead.js';
import getNotificationHandler from '../_ebsi/services/get-notification.js';
import marketDataHandler from '../_handlers/market-data.js';
import metricsHandler from '../_handlers/metrics.js';
import companyCheckHandler from '../_handlers/company-check.js';
import tendersHandler from '../_handlers/tenders.js';
import tenderAlertsHandler, { runAlerts as runTenderAlerts } from '../_handlers/tender-alerts.js';
import cmsHandler from '../_handlers/cms.js';
import newsRefreshHandler from '../_handlers/news-refresh.js';
import ebsiIssuerHandler from '../_handlers/ebsi-issuer.js';
import ebsiTimestampHandler from '../_handlers/ebsi-timestamp.js';
import { registerPublicAttestationRoutes, registerAttestationRoutes, isAdmin } from '../_lib/attest-routes.js';
import { ensureMembershipSchema, membershipOf, PLANS, TRIAL_DAYS } from '../_lib/membership.js';
import { registerPaymentRoutes } from '../_lib/payments.js';
import { registerPartnerRoutes } from '../_lib/partner-routes.js';
import { registerWalletRequestRoutes } from '../_lib/wallet-requests.js';

const app = express();
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error('JWT_SECRET is not configured');

// Public attestation endpoints are readable from any origin, so they sit before the CORS policy.
registerPublicAttestationRoutes(app);

const allowedOrigins = new Set([
  'https://euindiaconnect.com',
  'https://www.euindiaconnect.com',
  'https://membership.euindiaconnect.com',
  'http://localhost:5173',
  'http://localhost:1337',
  ...(process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
]);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error('Origin not allowed by CORS'));
  },
  credentials: true
}));
app.use(express.json({
  // The Razorpay webhook signature is computed over the exact bytes received.
  verify: (req, _res, buf) => {
    if (req.url?.startsWith('/api/payments/webhook')) req.rawBody = buf.toString('utf8');
  },
}));
// Wallets post their presentations form-encoded (OpenID4VP direct_post).
app.use(express.urlencoded({ extended: false }));

// Market data mapping. Keep the internal path as a compatibility alias.
app.all(['/api/market-data', '/api/_handlers/market-data'], marketDataHandler);
app.get('/api/metrics', metricsHandler);
app.get('/api/company-check', companyCheckHandler);
app.get('/api/tenders', tendersHandler);
app.get('/api/tender-alerts/run', runTenderAlerts);
app.all('/api/tender-alerts', tenderAlertsHandler);
app.get('/api/cms', cmsHandler);
app.get('/api/news-refresh', newsRefreshHandler);

// JWT Middleware and Generators
const generateToken = (user) => {
  const { plan, memberUntil } = membershipOf(user);
  return jwt.sign({ userId: user.id, email: user.email, persona: user.persona, plan, memberUntil }, JWT_SECRET, { expiresIn: '1d' });
};

const publicUser = (user) => ({ id: user.id, email: user.email, persona: user.persona, ...membershipOf(user) });

const authenticateToken = (req, res, next) => {
  const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Authentication required' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

// HEALTH CHECK
app.get('/', async (req, res) => {
  try {
    const sql = await getDb();
    // Simple query that works with both PostgreSQL and SQLite
    const result = await sql`SELECT 1 as status`;
    res.json({ status: 'ONLINE', database: 'connected', timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('Health check error:', err);
    res.status(500).json({ status: 'DEGRADED', error: 'Database connection error' });
  }
});

// Re-reads membership from the database so a renewal shows up without signing in again.
app.get('/api/auth/session', authenticateToken, async (req, res) => {
  try {
    const sql = await getDb();
    if (sql) {
      await ensureMembershipSchema(sql);
      const rows = await sql`SELECT id, email, persona, plan, member_until FROM users WHERE id = ${req.user.userId}`;
      if (!rows.length) return res.status(401).json({ error: 'Account no longer exists' });
      const fresh = rows[0];
      return res.json({ valid: true, user: publicUser(fresh), token: generateToken(fresh), isAdmin: isAdmin(req.user) });
    }
  } catch (err) {
    console.error('Session refresh failed:', err.message);
  }
  return res.json({ valid: true, user: req.user, isAdmin: isAdmin(req.user) });
});

// Staff record a paid membership: { email, until: 'YYYY-MM-DD', plan? }.
app.post('/api/auth/membership', authenticateToken, async (req, res) => {
  if (!isAdmin(req.user)) return res.status(403).json({ error: 'Only EU–India Connect staff can change memberships.' });
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const until = new Date(String(req.body?.until ?? ''));
  const plan = req.body?.plan == null ? null : String(req.body.plan);
  if (!email || Number.isNaN(until.getTime())) return res.status(400).json({ error: 'Provide an email and an "until" date.' });
  if (plan && !PLANS.includes(plan)) return res.status(400).json({ error: `Plan must be one of: ${PLANS.join(', ')}` });
  try {
    const sql = await getDb();
    await ensureMembershipSchema(sql);
    const rows = await sql`
      UPDATE users SET member_until = ${until.toISOString()}, plan = COALESCE(${plan}, plan)
      WHERE email = ${email}
      RETURNING id, email, persona, plan, member_until
    `;
    if (!rows.length) return res.status(404).json({ error: 'No account with that email.' });
    return res.json({ user: publicUser(rows[0]) });
  } catch (err) {
    console.error('Membership update failed:', err);
    return res.status(500).json({ error: 'Could not update the membership.' });
  }
});

registerAttestationRoutes(app, { authenticateToken });
registerPaymentRoutes(app, { authenticateToken, generateToken, publicUser });
registerPartnerRoutes(app, { authenticateToken });
registerWalletRequestRoutes(app, { authenticateToken });

// CONSOLIDATED USER AUTHENTICATION
app.post('/api/auth/users-auth', async (req, res) => {
  try {
    const { email, password, isLogin, persona, plan } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const normalizedEmail = email.trim().toLowerCase();
    const sql = await getDb();
    await ensureMembershipSchema(sql);

    // Single query to lookup user for both paths
    const users = await sql`SELECT * FROM users WHERE email = ${normalizedEmail}`;
    const userExists = users.length > 0;

    if (!isLogin) {
      // REGISTER FLOW
      if (userExists) return res.status(400).json({ error: 'Email is already registered' });

      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{8,}$/;
      if (!passwordRegex.test(password)) {
        return res.status(400).json({ error: 'Password must be 8+ characters and contain an uppercase letter, a number, and a special character.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const trialEnds = new Date(Date.now() + TRIAL_DAYS * 86400000).toISOString();
      const inserted = await sql`
        INSERT INTO users (email, password, persona, plan, member_until)
        VALUES (${normalizedEmail}, ${hashedPassword}, ${persona || 'business'}, ${PLANS.includes(plan) ? plan : null}, ${trialEnds})
        RETURNING id, email, persona, plan, member_until
      `;

      const newUser = inserted[0];
      return res.status(201).json({ token: generateToken(newUser), message: 'User registered successfully', user: publicUser(newUser) });
    }

    // LOGIN FLOW
    if (!userExists || !(await bcrypt.compare(password, users[0].password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    let matchedUser = users[0];
    // Accounts from before memberships existed start their free month now, once.
    if (!matchedUser.member_until) {
      const trialEnds = new Date(Date.now() + TRIAL_DAYS * 86400000).toISOString();
      const updated = await sql`
        UPDATE users SET member_until = ${trialEnds}
        WHERE id = ${matchedUser.id} AND member_until IS NULL
        RETURNING *
      `;
      if (updated.length) matchedUser = updated[0];
    }

    return res.json({
      token: generateToken(matchedUser),
      message: 'Logged in successfully',
      user: publicUser(matchedUser)
    });

  } catch (err) {
    console.error('Authentication error:', err);
    return res.status(500).json({ error: 'Internal server error during authentication' });
  }
});

// EBSI SERVICES & OTHER HANDLERS
app.all('/api/ebsi/resolveDid', resolveDidHandler);
app.get('/api/ebsi/issuer', ebsiIssuerHandler);
app.get('/api/ebsi/timestamp', ebsiTimestampHandler);
app.all(['/api/ebsi/verify', '/api/ebsi/verify-jwt', '/api/ebsi/verify-credential', '/api/ebsi/verify-presentation'], verifyJwtHandler);
app.all(['/api/ebsi/services/definition', '/api/ebsi/definition', '/api/ebsi/services/definitions'], definitionsHandler);
app.all(['/api/ebsi/services/request-object', '/api/ebsi/request-object'], requestObjectHandler);
app.all(['/api/ebsi/services/request-to-wallet', '/api/ebsi/request-to-wallet'], requestToWalletHandler);
app.all(['/api/ebsi/services/get-notification', '/api/ebsi/get-notification'], getNotificationHandler);
app.all('/api/chat', chatHandler);
app.all('/api/lead', leadHandler);
if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
  const port = process.env.PORT || 1337;
  app.listen(port, () => console.log(`Authentication API listening on port ${port}`));
}

export default app;
