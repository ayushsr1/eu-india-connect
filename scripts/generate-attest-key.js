// Generates the private signing key for EU–India Connect attestations.
// Store the printed JSON as the ATTEST_PRIVATE_JWK environment variable
// (Vercel project settings and .env.local). Never commit it.
import { generateKeyPair, exportJWK } from 'jose';

const { privateKey } = await generateKeyPair('ES256', { extractable: true });
const jwk = await exportJWK(privateKey);
console.log(JSON.stringify({ kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y, d: jwk.d }));
