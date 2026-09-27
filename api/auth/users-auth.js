import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { getDb } from '../_lib/db.js'

// EBSI & API Route Handlers
import resolveDidHandler from '../ebsi/resolveDid.js';
import verifyJwtHandler from '../ebsi/verify-jwt.js';
import definitionsHandler from '../ebsi/services/definitions.js';
import requestObjectHandler from '../ebsi/services/request-object.js';
import requestToWalletHandler from '../ebsi/services/request-to-wallet.js';
import chatHandler from '../chat.js';
import leadHandler from '../lead.js';
import getNotificationHandler from '../ebsi/services/get-notification.js';
import marketDataHandler from '../_handlers/market-data.js';
import translationHandler from '../translation.js';
import translationCallbackHandler from '../translation-callback.js';

const app = express();
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error('JWT_SECRET is not configured');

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
app.use(express.json());

// Market data mapping. Keep the internal path as a compatibility alias.
app.all(['/api/market-data', '/api/_handlers/market-data'], marketDataHandler);
app.all('/api/translation', translationHandler);
app.all('/api/translation-callback', translationCallbackHandler);

// JWT Middleware and Generators
const generateToken = (user) => jwt.sign({ userId: user.id, email: user.email, persona: user.persona }, JWT_SECRET, { expiresIn: '1d' });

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
    const result = await sql`SELECT version()`;
    res.json({ status: 'ONLINE', databaseVersion: result[0].version, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('Health check error:', err);
    res.status(500).json({ status: 'DEGRADED', error: 'Database connection error' });
  }
});

app.get('/api/auth/session', authenticateToken, (req, res) => res.json({ valid: true, user: req.user }));

// CONSOLIDATED USER AUTHENTICATION
app.post('/api/auth/users-auth', async (req, res) => {
  try {
    const { email, password, isLogin, persona } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const normalizedEmail = email.trim().toLowerCase();
    const sql = await getDb();

    // Single query to lookup user for both paths
    const users = await sql`SELECT * FROM users WHERE email = ${normalizedEmail}`;
    const userExists = users.length > 0;

    if (!isLogin) {
      // REGISTER FLOW
      if (userExists) return res.status(400).json({ error: 'Email is already registered' });

      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@(!%*?&]{8,}\)/;
      if (!passwordRegex.test(password)) {
        return res.status(400).json({ error: 'Password must be 8+ characters and contain an uppercase letter, a number, and a special character.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const inserted = await sql`
        INSERT INTO users (email, password, persona)
        VALUES (${normalizedEmail}, ${hashedPassword}, ${persona || 'business'})
        RETURNING id, email, persona
      `;

      const newUser = inserted[0];
      return res.status(201).json({ token: generateToken(newUser), message: 'User registered successfully', user: newUser });
    }

    // LOGIN FLOW
    if (!userExists || !(await bcrypt.compare(password, users[0].password))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const matchedUser = users[0];
    return res.json({
      token: generateToken(matchedUser),
      message: 'Logged in successfully',
      user: { id: matchedUser.id, email: matchedUser.email, persona: matchedUser.persona }
    });

  } catch (err) {
    console.error('Authentication error:', err);
    return res.status(500).json({ error: 'Internal server error during authentication' });
  }
});

// EBSI SERVICES & OTHER HANDLERS
app.all('/api/ebsi/resolveDid', resolveDidHandler);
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
