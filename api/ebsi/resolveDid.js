import { Resolver } from "did-resolver";
import { getResolver as getEbsiResolver } from "@europeum-ebsi/ebsi-did-resolver";
import { getResolver as getKeyResolver } from "@europeum-ebsi/key-did-resolver";

const ebsiResolver = getEbsiResolver({
  registry: "https://api-pilot.ebsi.eu/did-registry/v5/identifiers",
});

const keyResolver = getKeyResolver();

const didResolver = new Resolver({
  ...ebsiResolver,
  ...keyResolver,
});

export async function resolveDid(did) {
  if (!did || typeof did !== "string" || !did.trim()) {
    throw new Error("A DID is required");
  }

  return didResolver.resolve(did.trim());
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      resolved: false,
      error: "Method not allowed",
    });
  }

  try {
    const { did } = req.body || {};

    if (!did || typeof did !== "string" || !did.trim()) {
      return res.status(400).json({
        resolved: false,
        error: "A DID is required",
      });
    }

    const didDocument = await resolveDid(did);
    const resolutionError = didDocument?.didResolutionMetadata?.error;
    if (resolutionError) {
      return res.status(resolutionError === "notFound" ? 404 : 422).json({
        resolved: false,
        error: resolutionError,
        didDocument,
      });
    }

    return res.status(200).json({
      resolved: true,
      didDocument,
    });
  } catch (error) {
    console.error("DID resolution failed:", error);

    const message = error instanceof Error ? error.message : "Unable to resolve DID";
    return res.status(message === "A DID is required" ? 422 : 502).json({
      resolved: false,
      error: message,
    });
  }
}