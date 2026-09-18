import crypto from 'crypto';

function jsonStringifyNotPrimitive([key, value]) {
  if (value == null) return null;
  if (typeof value === "object") {
    return [key, JSON.stringify(value)];
  }
  return [key, value];
}

function encodeObject(o) {
  return new URLSearchParams(
    Object.fromEntries(
      Object.entries(o).map(jsonStringifyNotPrimitive).filter(Boolean),
    ),
  ).toString();
}

const SCHEMA_REGISTRY = {
  'VerifiableTrustModel': 'urn:ebsi:schema:zHXHLkJpZg4w9nt2GbEBbyE8uhkfirbmT3nF7mJ9kFnjv',
  'MomentumCredential': 'urn:ebsi:schema:zGv6NdTRhFLVbRCLDhBNYTQHGPaCwMru3RZEpmem9Uped',
  'DoctorID': 'urn:ebsi:schema:z9u7fgZ7quje89V13cHcvNvAnhc47Qz4Eo8nyhwAUhQDj',
  'EngineerID': 'urn:ebsi:schema:zBsAxxzJoZcW5qegamwPYjuLEwtPbpmUdShK5dd9sRdoq',
  'EuropeanStudentCardCredential': 'urn:ebsi:schema:zDLcUTp35yBwacYrPK3vB2rgXnRzN1GoymfAryu5v2dGD',
  'ProfessionalID': 'urn:ebsi:schema:z5oTG5zr5S3FuwZzs8vv5v6kyFHxYabAoDHHixnspweWJ'
};

/**
 * Multi-Tenant OID4VP Generation Engine
 * @param {string} schemaType - The credential type to verify
 * @param {string} clientDid - The DID of your PAID CLIENT/MEMBER 
 * @param {string} clientCallbackUrl - The webhook URL where your client wants the results sent
 */
export async function generateRequestUri(schemaType, clientDid, clientCallbackUrl) {
  const nonce = crypto.randomBytes(16).toString('hex');
  const codeVerifier = crypto.randomBytes(32).toString('hex');
  const codeChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');

  const schemaId = SCHEMA_REGISTRY[schemaType];
  if (!schemaId) {
    throw new Error(`Schema "${schemaType}" unsupported.`);
  }

  const isTrustModel = schemaType === 'VerifiableTrustModel';
  const formatType = isTrustModel ? "jwt_vc_json" : "jwt_vc"; 
  const validationProfile = isTrustModel ? "FullJsonSchemaValidator2024" : "FullJsonSchemaValidator2021";

  const authRequestJson = {
    response_type: "code",
    scope: "openid",
    // 💡 ORCHESTRATION SHIFT: Injecting the paid client's business profile details dynamically
    client_id: clientDid, 
    response_uri: clientCallbackUrl, 
    response_mode: "direct_post",
    
    authorization_details: [{
      type: "openid_credential",
      format: formatType,
      types: ["VerifiableCredential", schemaType],
      credential_definition: {
        type: ["VerifiableCredential", schemaType],
        schema: {
          id: schemaId,
          type: validationProfile
        }
      }
    }],
    redirect_uri: "openid:",
    nonce: nonce,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    client_metadata: {
      vp_formats_supported: {
        jwt_vp: { alg: ["ES256"] },
        jwt_vc: { alg: ["ES256"] }
      },
      response_types_supported: ["vp_token", "id_token"],
      authorization_endpoint: "openid:"
    }
  };

  const urlEncodedString = encodeObject(authRequestJson);
  return `openid://cb?${urlEncodedString}`;
}
