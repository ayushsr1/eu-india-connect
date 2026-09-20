// api/ebsi/request-object.js

export default async function handler(req, res) {
  // 1. Enable CORS so remote mobile wallets can safely read this configuration matrix
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed. Use GET.' });
  }

  try {
    // 2. Extract the specific schema ID passed from the QR code parameter mapping
    const { schema } = req.query;

    if (!schema) {
      return res.status(400).json({ error: "Missing required schema verification parameter." });
    }

    // 3. Resolve your active network base domain dynamically
    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const baseDomain = `${protocol}://${host}`;

    // 4. Assemble the official OpenID4VP Request Object payload [3.2]
    // This tells the wallet app exactly where to return the cryptographic tokens
    const openIdRequestConfig = {
      client_id: baseDomain,
      response_type: "vp_token",
      response_mode: "direct_post", // Mandates an HTTP POST return path [3.2]
      response_uri: `${baseDomain}/api/ebsi/services/request-to-wallet`, // Points straight to your working bridge path!
      presentation_definition_uri: `${baseDomain}/api/ebsi/definition?schema=${schema}`
    };

    // 5. Return the payload JSON string directly to the scanning wallet client [3.2]
    return res.status(200).json(openIdRequestConfig);

  } catch (error) {
    console.error("💥 Failed serving OpenID request object configuration matrix:", error);
    return res.status(500).json({ error: "Internal engine configuration failure." });
  }
}
