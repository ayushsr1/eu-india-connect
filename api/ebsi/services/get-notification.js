// api/ebsi/services/get-notification.js

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  // If a wallet has recently hit the bridge, return the transaction parameters
  if (global.latestNotificationSession) {
    const dataToSend = global.latestNotificationSession;
    
    // Clear cache immediately after retrieval so the popup doesn't display repeatedly
    global.latestNotificationSession = null; 

    return res.status(200).json({ hasNewNotification: true, notification: dataToSend });
  }

  return res.status(200).json({ hasNewNotification: false });
}
