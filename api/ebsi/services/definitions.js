// The Presentation Exchange definition a wallet fetches (presentation_definition_uri) for one
// credential type (?schema=<EBSI schema id>). See presentationDefinition in wallet-requests.js.

import { presentationDefinition } from '../../_lib/wallet-requests.js';

export default async function handler(req, res) {
  // Wallets read this from anywhere.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const schema = String(req.query?.schema ?? '');
  if (!/^(z[1-9A-HJ-NP-Za-km-z]{20,60}|0x[0-9a-fA-F]{64})$/.test(schema)) {
    return res.status(400).json({ error: "Missing or invalid 'schema' parameter. Example: ?schema=z5fqhFPcu..." });
  }
  return res.status(200).json(presentationDefinition(schema));
}
