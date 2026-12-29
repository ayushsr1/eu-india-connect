// Tells the asker (a signed-in user or a guest pass), once, that a wallet has answered one of their requests.

import { readGuest, readUser } from '../../_lib/membership.js';
import { takeAnswered } from '../../_lib/wallet-requests.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const user = readUser(req);
  const guest = user?.userId ? null : readGuest(req);
  const owner = user?.userId ?? (guest ? `g:${guest.guestId}` : null);
  if (!owner) return res.status(200).json({ hasNewNotification: false });

  try {
    const request = await takeAnswered(owner);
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
