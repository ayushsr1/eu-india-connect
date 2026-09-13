import { resolveDid } from "./src/lib/ebsi/did/resolveDid.js";

const did = "did:ebsi:ziDnioxYYLW1a3qUbqTFz4W";

try {
  const result = await resolveDid(did);

  console.dir(result, { depth: null });
} catch (error) {
  console.error("DID resolution failed:", error);
}