// api/ebsi/verify-credential.js

import { verifyCredentialJwt } from "@europeum-ebsi/verifiable-credential/vcdm11.js";
import { ebsiConfig } from "./config.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      verified: false,
      error: "Method not allowed",
    });
  }

  try {
    const { vcJwt } = req.body;

    if (!vcJwt || typeof vcJwt !== "string") {
      return res.status(400).json({
        verified: false,
        error: "Missing vcJwt",
      });
    }

    const credential = await verifyCredentialJwt(vcJwt, ebsiConfig);

    return res.status(200).json({
      verified: true,
      credential,
    });
  } catch (error) {
    console.error("EBSI credential verification failed:", error);

    return res.status(400).json({
      verified: false,
      error: error instanceof Error ? error.message : "Credential verification failed",
    });
  }
}