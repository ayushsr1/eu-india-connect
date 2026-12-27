import { apiJson, getToken } from "./api";

// Where the person being asked opens a request.
export const sharePath = (id) => `/share-credential/${id}`;

// Without an account, requests are made on a guest pass: a signed token from the server, kept in this
// browser, good for a couple of requests. Signing up moves those requests into the account.
const GUEST_KEY = "eic_guest_pass";

export function getGuestPass() {
  try {
    return localStorage.getItem(GUEST_KEY);
  } catch {
    return null;
  }
}

function setGuestPass(token) {
  try {
    if (token) localStorage.setItem(GUEST_KEY, token);
    else localStorage.removeItem(GUEST_KEY);
  } catch {
    // Private mode: the pass lasts as long as the page.
  }
}

// A wallet-request API call as whoever is asking: the signed-in account, else the guest pass.
export function walletApi(path, options = {}) {
  if (getToken()) return apiJson(path, { ...options, auth: true });
  const pass = getGuestPass();
  return apiJson(path, { ...options, headers: pass ? { Authorization: `Guest ${pass}` } : {} });
}

// A guest pass, fetched the first time someone without an account creates a request.
export async function startGuestPass() {
  const data = await apiJson("/api/wallet-requests/guest", { method: "POST" });
  if (data.token) setGuestPass(data.token);
  return data.allowance ?? null;
}

// After signing in: requests made on this browser's guest pass now belong to the account.
export async function claimGuestRequests() {
  const pass = getGuestPass();
  if (!pass || !getToken()) return 0;
  try {
    const { moved } = await apiJson("/api/wallet-requests/claim", { method: "POST", body: { guest: pass }, auth: true });
    setGuestPass(null);
    return moved;
  } catch (err) {
    if (err.status === 400) setGuestPass(null);
    return 0;
  }
}

// Puts a received presentation into the credential checker, which reads it on load.
export async function loadIntoVerifier(id) {
  const { request } = await walletApi(`/api/wallet-requests/${id}`);
  sessionStorage.setItem("autofill_type", "vp");
  sessionStorage.setItem("autofill_vpJwt", request.vpToken);
  if (request.holder) sessionStorage.setItem("autofill_memberDid", request.holder);
  else sessionStorage.removeItem("autofill_memberDid");
}

const SIGNED_WITH = {
  x509: "The issuer's signature checks out (signed with its certificate). Open it to see who issued it.",
  https: "The issuer's signature checks out against the keys it publishes. Open it to see who issued it.",
  did: "The issuer's signature checks out. Open it to see whether the issuer is on EBSI's list.",
};

// How a received answer fared when it was checked on arrival (api/_lib/presentation-check.js).
export function verdictOf(request) {
  const verdict = request?.verdict ?? {};
  if (verdict.outcome === "verified" && verdict.matchesRequest === false) {
    return { tone: "warn", label: "Different credential", note: "They shared a valid credential, but not the one you asked for." };
  }
  if (verdict.outcome === "verified") {
    if (verdict.format === "sd-jwt") return { tone: "good", label: "Verified", note: SIGNED_WITH[verdict.issuerKey] ?? SIGNED_WITH.did };
    return { tone: "good", label: "Verified", note: "Signed by an issuer on EBSI's trusted list." };
  }
  if (verdict.outcome === "failed") return { tone: "bad", label: "Did not pass", note: verdict.reason };
  return { tone: "plain", label: "Received", note: "Not checked yet. Open it to check it now." };
}
