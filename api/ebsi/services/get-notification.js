// Tells a signed-in user, once, that a wallet has answered one of their requests.

import { readUser } from '../../_lib/membership.js';
import { takeAnswered } from '../../_lib/wallet-requests.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const user = readUser(req);
  if (!user?.userId) return res.status(200).json({ hasNewNotification: false });

  try {
    const request = await takeAnswered(user.userId);
    if (!request) return res.status(200).json({ hasNewNotification: false });
    return res.status(200).json({
      hasNewNotification: true,
      notification: {
        id: request.id,
        credential: request.name,
        receivedAt: request.answeredAt,
        verdict: request.verdict,
        extractedData: { type: 'vp', vpJwt: request.vpToken, memberDid: request.holder },
      },
    });
  } catch (error) {
    console.error('Notification check failed:', error.message);
    return res.status(200).json({ hasNewNotification: false });
  }
}
