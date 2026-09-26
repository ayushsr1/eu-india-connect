// api/ebsi/verify.js

import { verifyCredentialJwt } from "@europeum-ebsi/verifiable-credential/vcdm11.js";
import { verifyPresentationJwt } from "@europeum-ebsi/verifiable-presentation/vcdm11.js";
import { ebsiConfig } from "../_lib/ebsi-config.js";

export default async function handler(req, res) {
  // 1. Enable Global CORS Headers for Mobile Wallet and Client UI Handshakes
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (req.method !== "POST") {
    return res.status(405).json({
      verified: false,
      error: "Method not allowed. Use POST.",
    });
  }

  try {
    let { type, vcJwt, vpJwt, memberDid } = req.body;

    // =========================================================================
    // OPTION 1: DIRECT VERIFIABLE CREDENTIAL (VC) VERIFICATION
    // =========================================================================
    if (type === "vc") {
      if (!vcJwt || typeof vcJwt !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing required 'vcJwt' string parameters for VC validation layer.",
        });
      }

      console.log("🛡️ Running core cryptographic math validations on VC JWT token...");
      const credential = await verifyCredentialJwt(vcJwt, ebsiConfig);

      return res.status(200).json({
        verified: true,
        type: "vc",
        message: "Verifiable Credential signature mathematically verified against EBSI standard.",
        credential,
      });
    }

    // =========================================================================
    // OPTION 2: VERIFIABLE PRESENTATION (VP) VERIFICATION 
    // =========================================================================
    if (type === "vp") {
      if (!vpJwt || typeof vpJwt !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing required 'vpJwt' string parameters for VP validation envelope.",
        });
      }

      // If the UI user leaves the manual DID input blank, we execute a best-effort 
      // auto-extraction of the holder DID directly from the token string before failing.
      if (!memberDid || typeof memberDid !== "string") {
        if (vpJwt.includes(".")) {
          try {
            const sections = vpJwt.split(".");
            const decodedPayload = JSON.parse(Buffer.from(sections[1], "base64").toString("utf-8"));
            memberDid = decodedPayload.iss || decodedPayload.sub;
            console.log(`💡 Auto-extracted Holder DID from payload container: ${memberDid}`);
          } catch (e) {
            console.error("Internal fallback auto-parsing extraction exception:", e);
          }
        }
      }

      // Reject if DID cannot be located or wasn't provided in the manual textbox field
      if (!memberDid || typeof memberDid !== "string") {
        return res.status(400).json({
          verified: false,
          error: "Missing or invalid 'memberDid'. A valid target DID is required to check the VP envelope.",
        });
      }

      console.log(`🔒 Checking VP authentication signatures using verification target DID: ${memberDid}`);
      const presentation = await verifyPresentationJwt(
        vpJwt,
        memberDid,
        ebsiConfig,
        {
          proofPurpose: "authentication",
        }
      );

      // AUTOMATIC PIPELINE BONUS: Pull out the inner VC token right from the verified envelope array
      // This matches your multi-service VaaS flow so the platform gets the actual document automatically!
      let extractedVcDetails = null;
      if (presentation?.verifiablePresentation?.verifiableCredential?.[0]) {
        try {
          const innerVcJwt = presentation.verifiablePresentation.verifiableCredential[0];
          extractedVcDetails = await verifyCredentialJwt(innerVcJwt, ebsiConfig);
          console.log("🎯 Sequential Success: Nested Verifiable Credential verified automatically!");
        } catch (vcErr) {
          console.warn("VP Envelope passed, but inner target VC failed ledger verification checks:", vcErr.message);
        }
      }

      return res.status(200).json({
        verified: true,
        type: "vp",
        message: "Verifiable Presentation wrapper successfully validated against ledger keys.",
        presentation,
        extractedVc: extractedVcDetails // Returns the unlocked human-readable profile data fields
      });
    }

    // Fallback error if the selector state value from the UI dropdown matches neither item
    return res.status(400).json({
      verified: false,
      error: "Invalid verification selection type. Payload must specify 'vc' or 'vp'.",
    });

  } catch (error) {
    console.error("💥 Unified EBSI verification platform execution failure:", error);
    return res.status(400).json({
      verified: false,
      error: error instanceof Error ? error.message : "EBSI ledger validation exception occurred.",
    });
  }
}
