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
  if (!did || typeof did !== "string") {
    throw new Error("A DID is required");
  }

  return await didResolver.resolve(did);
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

    if (!did || typeof did !== "string") {
      return res.status(400).json({
        resolved: false,
        error: "A DID is required",
      });
    }

    const didDocument = await resolveDid(did.trim());

    return res.status(200).json({
      resolved: true,
      didDocument,
    });
  } catch (error) {
    console.error("DID resolution failed:", error);

    return res.status(400).json({
      resolved: false,
      error: error instanceof Error ? error.message : "Unable to resolve DID",
    });
  }
}