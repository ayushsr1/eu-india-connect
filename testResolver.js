import { resolveDid } from "./api/ebsi/resolveDid.js";

const did = "did:ebsi:ziDnioxYYLW1a3qUbqTFz4W";

try {
  const result = await resolveDid(did);

  console.dir(result, { depth: null });
} catch (error) {
  console.error("DID resolution failed:", error);
}