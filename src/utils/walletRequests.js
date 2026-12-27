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
