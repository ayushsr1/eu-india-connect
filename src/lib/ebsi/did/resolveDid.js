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