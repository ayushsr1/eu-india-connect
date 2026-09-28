import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { getDb } from '../_lib/db.js'
import axios from 'axios';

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

const ensureTranslationResultsTable = async (sql) => {
  await sql`
    CREATE TABLE IF NOT EXISTS translation_results (
      request_id TEXT NOT NULL,
      source_lang TEXT NOT NULL,
      target_lang TEXT NOT NULL,
      translated_text TEXT,
      status TEXT NOT NULL DEFAULT 'PENDING',
      error_log TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (request_id, target_lang)
    )
  `;
};

// Market data mapping. Keep the internal path as a compatibility alias.
app.all(['/api/market-data', '/api/_handlers/market-data'], marketDataHandler);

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


/**
 * 1. Submit translation request to EU
 */
app.post('/api/translate/submit', async (req, res) => {
  try {
    const { text, sourceLang, targetLangs } = req.body;

    if (
      typeof text !== 'string' ||
      !text.trim() ||
      text.length > 5000 ||
      typeof sourceLang !== 'string' ||
      !Array.isArray(targetLangs) ||
      targetLangs.length === 0 ||
      targetLangs.some((lang) => typeof lang !== 'string' || !lang)
    ) {
      return res.status(400).json({ error: 'Invalid translation request.' });
    }

    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);
    
    const APP_NAME = process.env.EU_DGT_USERNAME;
    const APP_PASSWORD = process.env.EU_DGT_PASSWORD;
    const BASE_URL = 'https://europa.eu';

    const token = Buffer.from(`${APP_NAME}:${APP_PASSWORD}`).toString('base64');
    const liveDomain = "https://euindaiconnect.com";

    const payload = {
      textToTranslate: text,
      sourceLanguage: sourceLang,
      targetLanguages: targetLangs,
      domain: "GEN",
      outputFormat: "text",
      notifications: {
        success: { http: `${liveDomain}/api/translate/callback-success` },
        failure: { http: `${liveDomain}/api/translate/callback-failure` }
      }
    };

    const response = await axios.post(`${BASE_URL}/askTranslate`, payload, {
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const requestId = response.data?.requestId;
    if (!requestId) {
      return res.status(502).json({ error: 'Translation service returned no request ID.' });
    }

    for (const lang of targetLangs) {
      await sql`
        INSERT INTO translation_results (request_id, source_lang, target_lang, status)
        VALUES (${requestId}, ${sourceLang}, ${lang}, 'PENDING')
        ON CONFLICT (request_id, target_lang) DO NOTHING
      `;
    }

    return res.status(200).json({ requestId });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

/**
 * 2. Webhook called by the European Commission on Success
 */
app.post('/api/translate/callback-success', async (req, res) => {
  const { requestId, sourceLanguage, targetLanguage, translatedText } = req.body;

  try {
    if (!requestId || !targetLanguage) {
      return res.status(400).send();
    }

    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);

    await sql`
      INSERT INTO translation_results (request_id, source_lang, target_lang, translated_text, status)
      VALUES (${requestId}, ${sourceLanguage || ''}, ${targetLanguage}, ${translatedText || ''}, 'SUCCESS')
      ON CONFLICT (request_id, target_lang)
      DO UPDATE SET translated_text = EXCLUDED.translated_text, status = 'SUCCESS', error_log = NULL, updated_at = NOW()
    `;
    
    // The eTranslation API specification strictly mandates a 200 OK return
    return res.status(200).send();
  } catch (dbError) {
    console.error("Neon DB Write Error:", dbError);
    return res.status(500).send(); 
  }
});

/**
 * 3. Webhook called by the European Commission on Failure
 */
app.post('/api/translate/callback-failure', async (req, res) => {
  const { requestId, sourceLanguage, targetLanguage, errorCode, errorMessage } = req.body;
  
  try {
    if (!requestId) return res.status(400).send();

    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);

    const errorLog = errorMessage || errorCode || 'Translation failed';
    if (targetLanguage) {
      await sql`
        INSERT INTO translation_results (request_id, source_lang, target_lang, status, error_log)
        VALUES (${requestId}, ${sourceLanguage || ''}, ${targetLanguage}, 'FAILED', ${errorLog})
        ON CONFLICT (request_id, target_lang)
        DO UPDATE SET status = 'FAILED', error_log = EXCLUDED.error_log, updated_at = NOW()
      `;
    } else {
      await sql`
        UPDATE translation_results
        SET status = 'FAILED', error_log = ${errorLog}, updated_at = NOW()
        WHERE request_id = ${requestId} AND status = 'PENDING'
      `;
    }

    return res.status(200).send();
  } catch {
    return res.status(500).send();
  }
});

app.get('/api/translate/status/:id', async (req, res) => {
  try {
    const sql = await getDb();
    if (!sql) throw new Error('Translation database is not configured.');
    await ensureTranslationResultsTable(sql);

    const results = await sql`
      SELECT target_lang, status, translated_text, error_log
      FROM translation_results
      WHERE request_id = ${req.params.id}
      ORDER BY target_lang
    `;

    return res.status(200).json({ results });
  } catch (error) {
    console.error('Translation status lookup failed:', error);
    return res.status(500).json({ error: 'Unable to retrieve translation status.' });
  }
});

if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
  const port = process.env.PORT || 1337;
  app.listen(port, () => console.log(`Authentication API listening on port ${port}`));
}

export default app;
