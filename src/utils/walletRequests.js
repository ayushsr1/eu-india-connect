import { apiJson } from "./api";

// Where the person being asked opens a request.
export const sharePath = (id) => `/share-credential/${id}`;

// Puts a received presentation into the credential checker, which reads it on load.
export async function loadIntoVerifier(id) {
  const { request } = await apiJson(`/api/wallet-requests/${id}`, { auth: true });
  sessionStorage.setItem("autofill_type", "vp");
  sessionStorage.setItem("autofill_vpJwt", request.vpToken);
  if (request.holder) sessionStorage.setItem("autofill_memberDid", request.holder);
  else sessionStorage.removeItem("autofill_memberDid");
}

// How a received answer fared when it was checked against EBSI on arrival (api/_lib/presentation-check.js).
export function verdictOf(request) {
  const outcome = request?.verdict?.outcome;
  if (outcome === "verified") return { tone: "good", label: "Verified", note: "Signed by an issuer on EBSI's trusted list." };
  if (outcome === "failed") return { tone: "bad", label: "Did not pass", note: request.verdict.reason };
  return { tone: "plain", label: "Received", note: "Not checked yet. Open it to check it now." };
}
