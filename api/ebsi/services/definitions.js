export default async function handler(req, res) {
  // Allow all wallets to read this configuration layout dynamically
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 1. Grab the target schema dynamically from the URL parameter (?schema=...)
  const { schema } = req.query;

  if (!schema) {
    return res.status(400).json({ 
      error: "Missing required 'schema' parameter in URL. Example: ?schema=z5fqhFPcu..." 
    });
  }

  // 2. Build the precise EBSI-compliant query on-the-fly using the dynamic parameter
  const dynamicPresentationDefinition = {
    "id": `euindiaconnect_${schema}_request`,
    "input_descriptors": [
      {
        "id": "ebsi_dynamic_matched_service",
        "purpose": "Verify your matching EBSI credential profile to link your account",
        "format": {
          "jwt_vc_json": { "alg": ["ES256"] }
        },
        "constraints": {
          "fields": [
            {
              "path": [
                "\$.credentialSchema.id",
                "\$.vc.credentialSchema.id"
              ],
              "filter": {
                "type": "string",
                "const": schema // <--- This injects your schema dynamically!
              }
            }
          ]
        }
      }
    ]
  };

  // 3. Return the dynamically assembled JSON file back to the wallet app
  return res.status(200).json(dynamicPresentationDefinition);
}
