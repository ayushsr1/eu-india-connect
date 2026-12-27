// The OpenID4VP request object a wallet fetches (request_uri) for one wallet request (?request=<id>).

import { getRequest, requestObject, statusOf } from '../../_lib/wallet-requests.js';

export default async function handler(req, res) {
  // Wallets read this from anywhere.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed. Use GET.' });

  try {
    const request = await getRequest(req.query?.request);
    if (!request) return res.status(404).json({ error: 'Unknown request. Ask for a new link.' });
    if (statusOf(request) !== 'waiting') return res.status(410).json({ error: 'This request has already been answered or has expired.' });

    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(requestObject(request, `${protocol}://${host}`));
  } catch (error) {
    console.error('Failed to serve the request object:', error);
    return res.status(500).json({ error: 'Could not prepare the request.' });
  }
}
