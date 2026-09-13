import { verifyEbsCredential } from "../../src/lib/ebsi/verifyCredential.js";
import { verifyEbsPresentation } from "../../src/lib/ebsi/verifyPresentation.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      verified: false,
      error: "Method not allowed",
    });
  }

  try {
    const { type, vcJwt, vpJwt, memberDid } = req.body;


    // Direct VC verification

    if (type === "vc") {
      if (!vcJwt || typeof vcJwt !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing vcJwt",
        });
      }

      const credential = await verifyEbsCredential(vcJwt);

      return res.status(200).json({
        verified: true,
        credential,
      });
    }


    // VP verification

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

      const presentation = await verifyEbsPresentation(
        vpJwt,
        memberDid
      );

      return res.status(200).json({
        verified: true,
        presentation,
      });
    }

    return res.status(400).json({
      verified: false,
      error: "Invalid verification type",
    });

  } catch (error) {
    console.error("EBSI verification failed:", error);

    return res.status(400).json({
      verified: false,
      error:
        error instanceof Error
          ? error.message
          : "EBSI verification failed",
    });
  }
}