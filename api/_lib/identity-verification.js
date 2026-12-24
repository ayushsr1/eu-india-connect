const list = (value) => (value ?? "").split(",").map((item) => item.trim()).filter(Boolean);

function credentialTypes(credential) {
  const types = credential?.type;
  return (Array.isArray(types) ? types : [types]).filter((value) => typeof value === "string");
}

function credentialSchemas(credential) {
  const schemas = credential?.credentialSchema;
  return (Array.isArray(schemas) ? schemas : [schemas])
    .map((schema) => (typeof schema === "string" ? schema : schema?.id))
    .filter((value) => typeof value === "string");
}

export function isApprovedIdentityCredential(credential, env = process.env) {
  const approvedTypes = list(env.EBSI_IDENTITY_CREDENTIAL_TYPES);
  const approvedSchemas = list(env.EBSI_IDENTITY_CREDENTIAL_SCHEMA_IDS);
  if (!approvedTypes.length && !approvedSchemas.length) return false;

  const types = credentialTypes(credential);
  const schemas = credentialSchemas(credential);
  return (
    (!approvedTypes.length || approvedTypes.some((type) => types.includes(type))) &&
    (!approvedSchemas.length || approvedSchemas.some((schema) => schemas.includes(schema)))
  );
}

export async function syncApprovedIdentity({
  userId,
  credential,
  holderDid,
  subjectDid,
  fetchImpl = fetch,
  env = process.env,
}) {
  if (!holderDid || !subjectDid || holderDid !== subjectDid) return { status: "holder_not_bound" };
  if (!isApprovedIdentityCredential(credential, env)) return { status: "credential_not_approved" };

  const baseUrl = env.STRAPI_URL?.replace(/\/+$/, "");
  const token = env.STRAPI_IDENTITY_TOKEN;
  if (!baseUrl || !token) {
    console.error("Automatic identity verification is not configured: STRAPI_URL or STRAPI_IDENTITY_TOKEN is missing.");
    return { status: "not_configured" };
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
  const sync = await fetchImpl(`${baseUrl}/api/identity-verification/sync`, {
    method: "POST",
    headers,
    signal: AbortSignal.timeout(10000),
    body: JSON.stringify({
      websiteUserId: String(userId),
      credentialTypes: credentialTypes(credential),
      credentialSchemas: credentialSchemas(credential),
    }),
  });
  if (!sync.ok) throw new Error(`Strapi identity sync failed (${sync.status}).`);
  const result = await sync.json();
  return { status: result.status, ...(result.verifiedAt ? { verifiedAt: result.verifiedAt } : {}) };
}
