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

    // OPTIONAL: Save the empty request row to Neon here so you can track its status
    // await sql`INSERT INTO translations (request_id, status) VALUES (${response.data.requestId}, 'PENDING')`;

    return res.status(200).json({ requestId: response.data.requestId });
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
    // Write the received translation directly to your Neon database instantly
    await sql`
      INSERT INTO translations (request_id, source_lang, target_lang, translated_text, status)
      VALUES (${requestId}, ${sourceLanguage}, ${targetLanguage}, ${translatedText}, 'SUCCESS')
      ON CONFLICT (request_id) 
      DO UPDATE SET translated_text = ${translatedText}, status = 'SUCCESS';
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
  const { requestId, errorCode, errorMessage } = req.body;
  
  try {
    await sql`
      UPDATE translations 
      SET status = 'FAILED', error_log = ${errorMessage} 
      WHERE request_id = ${requestId};
    `;
    return res.status(200).send();
  } catch (dbError) {
    return res.status(500).send();
  }
});

if (process.env.NODE_ENV !== 'production' && process.env.VERCEL !== '1') {
  const port = process.env.PORT || 1337;
  app.listen(port, () => console.log(`Authentication API listening on port ${port}`));
}

export default app;
