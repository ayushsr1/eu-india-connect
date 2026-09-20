// Global in-memory cache to hold the last scanned token for local developer testing
global.latestNotificationSession = null;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });

  try {
    const payload = req.body;
    const vpJwt = payload.vp_token || payload.verifiable_presentations;

    if (!vpJwt) {
      return res.status(400).json({ error: "Missing token data wrapper." });
    }

    // 1. Process and extract token layers
    const sections = vpJwt.split('.');
    const decodedPayloadText = Buffer.from(sections[1], 'base64').toString('utf-8');
    const parsedPayloadJson = JSON.parse(decodedPayloadText);

    const vcJwt = parsedPayloadJson.vp?.verifiableCredential?.[0] || ""; 
    const memberDid = parsedPayloadJson.iss || parsedPayloadJson.sub;

    // 2. 🌟 CRUCIAL: Store this payload inside our active global notification hub memory cache
    global.latestNotificationSession = {
      id: `ntf_${Date.now()}`,
      status: "Approved by Wallet",
      timestamp: new Date().toLocaleTimeString(),
      extractedData: {
        type: "vp",
        vpJwt: vpJwt,
        vcJwt: vcJwt,
        memberDid: memberDid
      }
    };

    console.log("🔔 Notification Hub Cache updated with live token data!");

    return res.status(200).json({ status: "success", message: "Payload piped to Notification Hub." });

  } catch (error) {
    console.error("💥 Extraction error:", error);
    return res.status(500).json({ error: error.message });
  }
}
