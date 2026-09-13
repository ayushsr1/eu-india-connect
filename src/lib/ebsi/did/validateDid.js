import { util } from "@europeum-ebsi/key-did-resolver";

export function validateKeyDid(did) {
  try {
    util.validateDid(did);
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: error.message,
    };
  }
}