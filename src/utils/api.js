// Base URL of the Express API. Empty in production (same origin).
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

// On euindiaconnect.com and its subdomains (www, membership) the session token lives in one
// cookie on the parent domain, so signing in on one host signs you in on all of them.
// Elsewhere (localhost, previews) it stays in localStorage.
const PARENT_DOMAIN = "euindiaconnect.com";
const COOKIE = "eic_token";
const shared = () => typeof window !== "undefined" && (window.location.hostname === PARENT_DOMAIN || window.location.hostname.endsWith(`.${PARENT_DOMAIN}`));

function readCookie() {
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}

function writeCookie(token, maxAge) {
  document.cookie = `${COOKIE}=${encodeURIComponent(token)}; Domain=.${PARENT_DOMAIN}; Path=/; Max-Age=${maxAge}; Secure; SameSite=Lax`;
}

function secondsLeft(token) {
  try {
    const { exp } = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return exp ? Math.max(0, Math.floor(exp - Date.now() / 1000)) : 86400;
  } catch {
    return 86400;
  }
}

export function getToken() {
  if (typeof window === "undefined") return null;
  if (!shared()) return localStorage.getItem("token");
  // Tokens stored before the shared cookie existed move over once.
  const legacy = localStorage.getItem("token");
  if (legacy) {
    if (!readCookie()) writeCookie(legacy, secondsLeft(legacy));
    localStorage.removeItem("token");
  }
  return readCookie();
}

export function setToken(token) {
  if (shared()) writeCookie(token, secondsLeft(token));
  else localStorage.setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
  if (shared()) writeCookie("", 0);
}

// JSON request to the API. Throws an Error carrying the server's message on failure.
// `headers` adds to (or overrides) the defaults, e.g. a guest pass instead of the session token.
export async function apiJson(path, { method = "GET", body, auth = false, headers: extra } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  Object.assign(headers, extra);

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
