// The response_uri: a wallet posts its presentation here (OpenID4VP direct_post), with the
// request id as `state`. It is checked against EBSI, then stored against that request, for the
// account that created it.

import { answerRequest, originOf } from '../../_lib/wallet-requests.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });

  try {
    const body = typeof req.body === 'string' ? Object.fromEntries(new URLSearchParams(req.body)) : (req.body ?? {});
    const result = await answerRequest(body.state ?? req.query?.state, body.vp_token ?? body.verifiable_presentations, {
      audience: originOf(req),
    });
    if (!result.ok) return res.status(result.status).json({ error: result.error });
    return res.status(200).json({});
  } catch (error) {
    console.error('Failed to store a wallet answer:', error);
    return res.status(500).json({ error: 'Could not store the presentation.' });
  }
}
