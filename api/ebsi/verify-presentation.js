// api/ebsi/verify.js

import { verifyCredentialJwt } from "@europeum-ebsi/verifiable-credential/vcdm11.js";
import { verifyPresentationJwt } from "@europeum-ebsi/verifiable-presentation/vcdm11.js";
import { ebsiConfig } from "./config.js";   // adjust path if needed

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      verified: false,
      error: "Method not allowed",
    });
  }

  try {
    const { type, vcJwt, vpJwt, memberDid } = req.body;

    // ========== Direct VC verification ==========
    if (type === "vc") {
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
    }

    // ========== VP verification ==========
    if (type === "vp") {
      if (!vpJwt || typeof vpJwt !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing vpJwt",
        });
      }

      if (!memberDid || typeof memberDid !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing memberDid",
        });
      }

      const presentation = await verifyPresentationJwt(
        vpJwt,
        memberDid,
        ebsiConfig,
        {
          proofPurpose: "authentication",
        }
      );

      return res.status(200).json({
        verified: true,
        presentation,
      });
    }

    return res.status(400).json({
      verified: false,
      error: "Invalid verification type. Use 'vc' or 'vp'",
    });

  } catch (error) {
    console.error("EBSI verification failed:", error);

    return res.status(400).json({
      verified: false,
      error: error instanceof Error ? error.message : "EBSI verification failed",
    });
  }
}