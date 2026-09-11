// api/verify-presentation.js   (Vercel serverless function)

import {
  verifyPresentationJwt,
} from "@europeum-ebsi/verifiable-presentation/vcdm11.js";   // or /vcdm20.js
import { ebsiConfig } from "../scripts/config/ebsi.js";  // adjust the path as needed

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { vpJwt, audience } = req.body;

    if (!vpJwt) {
      return res.status(400).json({ error: "vpJwt is required" });
    }

    // audience is usually your platform DID or a fixed string
    const targetAudience = audience || "https://membership.euindiaconnect.com";

    const options = {
      // skipAccreditationsValidation: false,   // keep validation on
      // skipStatusValidation: false,
      // timeout: 15000,
    };

    const verifiedVp = await verifyPresentationJwt(
      vpJwt,
      targetAudience,
      ebsiConfig,
      options
    );

    return res.status(200).json({
      success: true,
      message: "Verifiable Presentation is valid",
      data: verifiedVp,
    });

  } catch (error) {
    console.error("Verification failed:", error);

    return res.status(400).json({
      success: false,
      error: error.message || "Invalid Verifiable Presentation",
    });
  }
}