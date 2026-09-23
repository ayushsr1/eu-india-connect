import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { neon } from '@neondatabase/serverless';

// EBSI & API Route Handlers
import resolveDidHandler from '../ebsi/resolveDid.js';
import verifyJwtHandler from '../ebsi/verify-jwt.js';
import definitionsHandler from '../ebsi/services/definitions.js';
import requestObjectHandler from '../ebsi/services/request-object.js';
import requestToWalletHandler from '../ebsi/services/request-to-wallet.js';
import chatHandler from '../chat.js';
import contactHandler from '../contact.js';
import subscribeHandler from '../subscribe.js';
import getNotificationHandler from '../ebsi/services/get-notification.js';
import marketDataHandler from '../_handlers/market-data.js';

const app = express();

// Market data — accessible at both the standard path and auth-server path
app.all(['/api/market-data', '/api/auth/market-data', '/api/_handlers/market-data'], (req, res) => marketDataHandler(req, res));

app.use(cors({
  origin: [
    'https://membership.euindiaconnect.com',
    'http://localhost:5173',
    'http://localhost:1337'
  ],
  credentials: true
}));

app.use(express.json());

const sql = neon(process.env.DATABASE_URL);

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not configured');
}

const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user.id,
      email: user.email,
      persona: user.persona
    },
    JWT_SECRET,
    {
      expiresIn: '1d'
    }
  );
};

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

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
    const result = await sql`SELECT version()`;

    res.json({
      status: 'ONLINE',
      databaseVersion: result[0].version,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('Health check error:', err);

    res.status(500).json({
      status: 'DEGRADED',
      error: 'Database connection error'
    });
  }
});

app.get('/api/auth/session', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// USER AUTHENTICATION

app.post('/api/auth/users-auth', async (req, res) => {
  try {
    const {
      email,
      password,
      isLogin,
      persona
    } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // REGISTER

    if (!isLogin) {
      const existingUsers = await sql`
        SELECT id
        FROM users
        WHERE email = ${normalizedEmail}
      `;

      if (existingUsers.length > 0) {
        return res.status(400).json({
          error: 'Email is already registered'
        });
      }

      const passwordRegex =
        /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

      if (!passwordRegex.test(password)) {
        return res.status(400).json({
          error:
            'Password must be 8+ characters and contain an uppercase letter, a number, and a special character.'
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const inserted = await sql`
        INSERT INTO users (
          email,
          password,
          persona
        )
        VALUES (
          ${normalizedEmail},
          ${hashedPassword},
          ${persona || 'business'}
        )
        RETURNING id, email, persona
      `;

      const user = inserted[0];

      const token = generateToken(user);

      return res.status(201).json({
        token,
        message: 'User registered successfully',
        user: {
          id: user.id,
          email: user.email,
          persona: user.persona
        }
      });

    }

    // LOGIN

    const users = await sql`
      SELECT *
      FROM users
      WHERE email = ${normalizedEmail}
    `;

    if (users.length === 0) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const token = generateToken(user);

    return res.json({
      token,
      message: 'Logged in successfully',
      user: {
        id: user.id,
        email: user.email,
        persona: user.persona
      }
    });

  } catch (err) {
    console.error('Authentication error:', err);

    return res.status(500).json({
      error: 'Internal server error during authentication'
    });
  }
});

// EBSI SERVICES & OTHER BACKEND APIS FOR TESTING

app.all('/api/ebsi/resolveDid', (req, res) => resolveDidHandler(req, res));
app.all(['/api/ebsi/verify', '/api/ebsi/verify-jwt', '/api/ebsi/verify-credential', '/api/ebsi/verify-presentation'], (req, res) => verifyJwtHandler(req, res));

// EBSI Services Endpoints
app.all(['/api/ebsi/services/definition', '/api/ebsi/definition', '/api/ebsi/services/definitions'], (req, res) => definitionsHandler(req, res));
app.all(['/api/ebsi/services/request-object', '/api/ebsi/request-object'], (req, res) => requestObjectHandler(req, res));
app.all(['/api/ebsi/services/request-to-wallet', '/api/ebsi/request-to-wallet'], (req, res) => requestToWalletHandler(req, res));
app.all(['/api/ebsi/services/get-notification', '/api/ebsi/get-notification'], (req, res) => getNotificationHandler(req, res));

// Chat, Contact & Subscription Endpoints
app.all('/api/chat', (req, res) => chatHandler(req, res));
app.all('/api/contact', (req, res) => contactHandler(req, res));
app.all('/api/subscribe', (req, res) => subscribeHandler(req, res));

if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
  const port = process.env.PORT || 1337;

  app.listen(port, () => {
    console.log(`Authentication API listening on port ${port}`);
  });
}

export default app;