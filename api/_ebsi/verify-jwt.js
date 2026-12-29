// api/_ebsi/verify-jwt.js
// Checks a pasted credential or presentation: EBSI JWTs (VCDM 1.1 and 2.0) and SD-JWT credentials.

import { verifyCredentialJwt as verifyVc11 } from "@europeum-ebsi/verifiable-credential/vcdm11.js";
import { verifyCredentialJwt as verifyVc20 } from "@europeum-ebsi/verifiable-credential/vcdm20.js";
import { verifyPresentationJwt as verifyVp11 } from "@europeum-ebsi/verifiable-presentation/vcdm11.js";
import { verifyPresentationJwt as verifyVp20 } from "@europeum-ebsi/verifiable-presentation/vcdm20.js";
import { ebsiConfig } from "../_lib/ebsi-config.js";
import { formatOf } from "../_lib/presentation-check.js";
import { isSdJwt, verifySdJwt } from "../_lib/sd-jwt.js";

const REGISTERED = new Set(["iss", "iat", "nbf", "exp", "vct", "status", "cnf", "jti", "sub"]);
const day = (seconds) => (typeof seconds === "number" ? new Date(seconds * 1000).toISOString() : null);

function decode(part) {
  try {
    return JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
  } catch {
    return {};
  }
}

// An SD-JWT, in the shape the checker shows: who issued it, when, and the claims the holder disclosed.
async function checkSdJwt(token) {
  const result = await verifySdJwt(token, { maxAgeS: 0 });
  const payload = decode(token.split(".")[1]);
  const credentialSubject = Object.fromEntries(Object.entries(result.claims).filter(([name]) => !REGISTERED.has(name)));
  return {
    verified: true,
    type: "sd-jwt",
    message: "SD-JWT credential: issuer signature and disclosures checked.",
    credential: {
      type: result.vct,
      issuer: result.issuer,
      issuanceDate: day(payload.iat),
      expirationDate: result.expiresAt,
      credentialSubject,
    },
    disclosed: result.disclosed,
    keyBound: result.keyBound,
    issuerKey: result.issuerKey,
  };
}

const isVcdm2 = (jwt) => decode(String(jwt).split(".")[0]).typ === "vc+jwt" || Boolean(decode(String(jwt).split(".")[1])["@context"]);
const verifyCredentialJwt = (jwt, config) => (isVcdm2(jwt) ? verifyVc20(jwt, config) : verifyVc11(jwt, config));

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

    const pasted = String((type === "vc" ? vcJwt : vpJwt) ?? "").trim();
    if (isSdJwt(pasted)) return res.status(200).json(await checkSdJwt(pasted));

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

      // The presentation names the site it was made for (aud); this tool checks it for whoever pasted it.
      const vpPayload = decode(vpJwt.split(".")[1]);
      const audience = [vpPayload.aud].flat().find((aud) => typeof aud === "string") ?? memberDid;
      const vcdm2 = formatOf(vpJwt) === "jwt-vcdm2";
      const presentation = await (vcdm2 ? verifyVp20 : verifyVp11)(vpJwt, audience, ebsiConfig, { proofPurpose: "authentication" });

      // The first credential inside, verified on its own, so its subject can be shown.
      let extractedVcDetails = null;
      const inner = vcdm2
        ? [presentation?.verifiableCredential].flat()[0]?.id?.replace(/^data:application\/vc\+jwt,/, "")
        : presentation?.verifiablePresentation?.verifiableCredential?.[0] ?? [vpPayload.vp?.verifiableCredential].flat()[0];
      if (typeof inner === "string") {
        try {
          const innerVcJwt = inner;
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
