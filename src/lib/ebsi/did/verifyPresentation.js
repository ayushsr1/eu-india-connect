import { verifyPresentationJwt } from "@europeum-ebsi/verifiable-presentation/vcdm11.js";
import { ebsiConfig } from "./config.js";

export async function verifyEbsPresentation(vpJwt, audience) {
  if (!vpJwt || typeof vpJwt !== "string") {
    throw new Error("A VP JWT is required");
  }

  if (!audience || typeof audience !== "string") {
    throw new Error("Audience is required");
  }

  return await verifyPresentationJwt(
    vpJwt,
    audience,
    ebsiConfig,
    {
      proofPurpose: "authentication",
    }
  );
}