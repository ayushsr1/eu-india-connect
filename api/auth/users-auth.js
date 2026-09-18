import dotenv from 'dotenv';
dotenv.config();
import { generateRequestUri } from './ebsi/services/generate-request-qr.js';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { neon } from '@neondatabase/serverless';

const app = express();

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

app.post('/api/services/generate-request-qr', authenticateToken, async (req, res) => {
  try {
    // Allows your frontend to request a custom credential check if needed, defaults to Momentum
    const { credentialType } = req.body; 
    
    const finalRequestUri = await generateRequestUri(credentialType);

    return res.json({
      success: true,
      qrCodeUri: finalRequestUri
    });
  } catch (err) {
    console.error('VaaS QR Generation Error:', err);
    return res.status(500).json({ error: 'Failed to process VaaS validation payload' });
  }
});


if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
  const port = process.env.PORT || 1337;

  app.listen(port, () => {
    console.log(`Authentication API listening on port ${port}`);
  });
}

export default app;