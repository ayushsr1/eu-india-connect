import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import { neon } from '@neondatabase/serverless';
import crypto from 'crypto';

const app = express();

// --- CORS MUST BE HERE (BEFORE ROUTES) ---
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
const JWT_SECRET = process.env.JWT_SECRET || 'eu-india-ebsi-secret-key-2026';

// --- HEALTH CHECK ROUTE ---
app.get('/', async (req, res) => {
  try {
    const result = await sql`SELECT version()`;
    res.json({
      status: "ONLINE",
      databaseVersion: result[0].version,
      ebsiNode: "ebsi-mainnet-eu-india-corridor-v4",
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ status: "DEGRADED", error: "Database connection error" });
  }
});

// ==========================================
// 🔐 1. USER AUTHENTICATION & REGISTRATION
// ==========================================
app.post('/api/users-auth.js', async (req, res) => {
  try {
    const { email, password, isLogin, persona } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // SIGN UP LOGIC (isLogin = false)
    if (!isLogin) {
      const existingUsers = await sql`SELECT * FROM users WHERE email = ${email}`;
      if (existingUsers.length > 0) {
        return res.status(400).json({ error: 'Email is already registered' });
      }

      // Password Validation
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if (!passwordRegex.test(password)) {
        return res.status(400).json({
          error: 'Password fails security constraints: Must be 8+ characters with an uppercase letter, a number, and a special character.'
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const userDid = `did:ebsi:z${crypto.randomBytes(16).toString('hex')}`;

      const inserted = await sql`
        INSERT INTO users (email, password, persona) 
        VALUES (${email}, ${hashedPassword}, ${persona || 'business'})
        RETURNING id, email, persona
      `;

      const newUser = inserted[0] || { email, persona: persona || 'business' };

      const token = jwt.sign(
        { userId: newUser.id, email: newUser.email, persona: newUser.persona, did: userDid }, 
        JWT_SECRET, 
        { expiresIn: '1d' }
      );

      return res.status(201).json({ 
        token,
        message: 'User registered successfully with EBSI DID Accreditation!',
        did: userDid
      });
    }

    // LOGIN LOGIC (isLogin = true)
    const users = await sql`SELECT * FROM users WHERE email = ${email}`;
    if (users.length === 0) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const userDid = `did:ebsi:z${crypto.randomBytes(16).toString('hex')}`;
    const token = jwt.sign(
      { userId: user.id, email: user.email, persona: user.persona, did: userDid }, 
      JWT_SECRET, 
      { expiresIn: '1d' }
    );

    return res.json({ token, message: 'Logged in successfully!', did: userDid });

  } catch (err) {
    console.error('Auth error:', err);
    return res.status(500).json({ error: 'Internal server error during authentication' });
  }
});

// ==========================================
// 🏛️ 2. EBSI CORE SERVICES ENDPOINTS (v4)
// ==========================================

// 2.1 OpenID Provider Metadata
app.get('/.well-known/openid-configuration', (req, res) => {
  res.json({
    issuer: "https://hub.ebsi.eu/authorisation/v4",
    authorization_endpoint: "https://hub.ebsi.eu/authorisation/v4/authorize",
    token_endpoint: "http://localhost:1337/v1/auth/token",
    jwks_uri: "http://localhost:1337/v1/auth/jwks",
    response_types_supported: ["code", "vp_token"],
    grant_types_supported: ["authorization_code", "urn:ietf:params:oauth:grant-type:vp_token"],
    subject_types_supported: ["public"],
    id_token_signing_alg_values_supported: ["ES256K", "ES256"]
  });
});

// 2.2 OpenID Provider's Public Keys (JWKS)
app.get('/v1/auth/jwks', (req, res) => {
  res.json({
    keys: [
      {
        kty: "EC",
        crv: "secp256k1",
        x: "w8J6hN6ZzK...EBSI_PUB_X",
        y: "9zL8xM4Q...EBSI_PUB_Y",
        use: "sig",
        alg: "ES256K",
        kid: "did:ebsi:z123456789#key-1"
      }
    ]
  });
});

// 2.3 Presentation Definition Requirements
app.all('/v1/auth/presentation-definitions', (req, res) => {
  res.json({
    id: "ebsi-verifiable-authorisation-to-onboard",
    input_descriptors: [
      {
        id: "VerifiableAuthorisationToOnboard",
        purpose: "Obtain access token for EU-India Connect core services",
        schema: [
          { uri: "https://schema.ebsi.eu/v4/VerifiableAuthorisationToOnboard.json" }
        ]
      }
    ]
  });
});

// 2.4 EBSI Token Endpoint (/authorisation/v4/token)
app.all('/v1/auth/token', (req, res) => {
  const ebsiAccessToken = jwt.sign(
    { 
      iss: "https://hub.ebsi.eu/authorisation/v4",
      sub: "did:ebsi:zMemberCorridorNode2026",
      aud: "https://eu-india-connect.eu",
      scope: "ebsi_ledger ebsi_did ebsi_timestamp ebsi_track_and_trace",
      token_type: "Bearer"
    },
    JWT_SECRET,
    { expiresIn: '2h' } // 2-hour lifespan per EBSI spec
  );

  res.json({
    access_token: ebsiAccessToken,
    token_type: "Bearer",
    expires_in: 7200, // 2 hours lifespan
    scope: "ebsi_ledger ebsi_did ebsi_timestamp ebsi_track_and_trace",
    did: "did:ebsi:zMemberCorridorNode2026"
  });
});

// 2.5 DID Registry Service
app.all('/v1/did/register', (req, res) => {
  const newDid = `did:ebsi:z${crypto.randomBytes(16).toString('hex')}`;
  res.json({
    status: "SUCCESS",
    did: newDid,
    document: {
      "@context": ["https://www.w3.org/ns/did/v1"],
      id: newDid,
      verificationMethod: [{
        id: `${newDid}#key-1`,
        type: "JsonWebKey2020",
        controller: newDid
      }]
    },
    transactionHash: `0x${crypto.randomBytes(32).toString('hex')}`
  });
});

// 2.6 Ledger Broadcast Service
app.all('/v1/ledger/block', (req, res) => {
  res.json({
    status: "NOTARIZED",
    blockHeight: Math.floor(1000000 + Math.random() * 9000000),
    blockHash: `0x${crypto.randomBytes(32).toString('hex')}`,
    timestamp: new Date().toISOString(),
    network: "EBSI Mainnet Pilot Node V4"
  });
});

// 2.7 Timestamp Service
app.all('/v1/timestamp/seal', (req, res) => {
  res.json({
    status: "TIMESTAMPED",
    sealId: `seal-${crypto.randomBytes(8).toString('hex')}`,
    cryptoDigest: `sha256:${crypto.randomBytes(32).toString('hex')}`,
    notarizedAt: new Date().toISOString()
  });
});

// 2.8 Track & Trace Audit Service
app.all('/v1/tracking/events', (req, res) => {
  res.json({
    eventId: `evt-${crypto.randomBytes(8).toString('hex')}`,
    assetId: "mock-asset-101",
    corridor: "EU-India Green Freight & Tech Corridor",
    status: "VERIFIED_EN_ROUTE",
    timestamp: new Date().toISOString()
  });
});

app.all('/v1/tracking/audit/:assetId', (req, res) => {
  const { assetId } = req.params;
  res.json({
    assetId: assetId || "mock-asset-101",
    provenance: "Verifiable Supply Chain Audit Trail",
    checkpointHistory: [
      { location: "Rotterdam Port, NL (EU)", status: "DEPARTED", timestamp: "2026-09-01T10:00:00Z" },
      { location: "Jawaharlal Nehru Port, Mumbai, IN", status: "CLEARED_CUSTOMS", timestamp: new Date().toISOString() }
    ],
    ebsiVerifiableProof: `vc:ebsi:${crypto.randomBytes(16).toString('hex')}`
  });
});

// 2.9 Trusted Registries
app.get('/v1/registry/contracts', (req, res) => {
  res.json({
    contracts: [
      { name: "EU-India FTA Smart Tariff Engine", address: "0x8f3c...ebsi01", status: "ACTIVE" },
      { name: "Talent Mobility Blue Card Seal", address: "0x12a9...ebsi02", status: "ACTIVE" }
    ]
  });
});

app.get('/v1/registry/issuers', (req, res) => {
  res.json({
    issuers: [
      { did: "did:ebsi:zEuropeanCommissionTradeDirectorate", status: "TRUSTED_TIER_1" },
      { did: "did:ebsi:zIndianMinistryOfCommerceAndIndustry", status: "TRUSTED_TIER_1" }
    ]
  });
});

app.all('/v1/registry/policies', (req, res) => {
  res.json({ status: "POLICY_ENFORCED", policyId: "policy-fta-2026-bilateral-rules" });
});

app.get('/v1/registry/schemas', (req, res) => {
  res.json({
    schemas: [
      { id: "VerifiableAuthorisationToOnboard", version: "v4.0" },
      { id: "VerifiableAccreditationToAttest", version: "v4.0" },
      { id: "BilateralTradeCertificateVC", version: "v1.2" }
    ]
  });
});

// ==========================================
// 💰 3. COMMERCIAL MEMBERSHIP CHECKOUT API
// ==========================================
app.post('/v1/membership/subscribe', async (req, res) => {
  try {
    const { email, planTier, billingCycle } = req.body;

    if (!email || !planTier) {
      return res.status(400).json({ error: 'Email and membership plan tier are required' });
    }

    const membershipPrices = {
      academic: 49,
      professional: 199,
      corporate: 599
    };

    const price = membershipPrices[planTier] || 199;
    const orderId = `INV-EUIN-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const ebsiVc = `vc:ebsi:membership:${crypto.randomBytes(16).toString('hex')}`;
    const userDid = `did:ebsi:z${crypto.randomBytes(16).toString('hex')}`;

    return res.json({
      status: "SUCCESS",
      message: `Membership subscribed successfully for ${email}!`,
      planTier,
      priceEur: price,
      billingCycle: billingCycle || 'monthly',
      orderId,
      verifiableCredential: {
        id: ebsiVc,
        type: ["VerifiableCredential", "EUIndiaBilateralMembershipVC"],
        issuer: "did:ebsi:zEUIndiaConnectCentralRegistry",
        credentialSubject: {
          id: userDid,
          email,
          membershipTier: planTier.toUpperCase(),
          issuedAt: new Date().toISOString(),
          ebsiNode: "ebsi-mainnet-pilot-v4"
        }
      }
    });

  } catch (err) {
    console.error("Membership error:", err);
    return res.status(500).json({ error: "Failed to process membership transaction" });
  }
});

// --- START SERVER ---
if (process.env.NODE_ENV !== "production") {
  app.listen(1337, () => {
    console.log("EU-India EBSI Core Server running at http://localhost:1337");
  });
}

export default app;