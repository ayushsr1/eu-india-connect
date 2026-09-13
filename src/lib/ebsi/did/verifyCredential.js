import {verifyCredentialJwt} from "@europeum-ebsi/verifiable-credential/vcdm11.js";

import { ebsiConfig } from "../config.js";

export async function verifyEbsCredential(vcJwt) {
  if (!vcJwt || typeof vcJwt !== "string") {
    throw new Error("A VC JWT is required");
  }

  return await verifyCredentialJwt(
    vcJwt,
    ebsiConfig
  );
}
