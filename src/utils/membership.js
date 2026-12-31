import { useEffect, useMemo, useState } from "react";
import { API_BASE, clearToken, getToken, setToken } from "./api";
import { useHydrated } from "./hydration";

export const FREE_CHECKS = 5;
export const FREE_READS = 3;
export const FREE_ID_REQUESTS = 6;
export const GUEST_ID_REQUESTS = 2;

function decode(token) {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(part));
  } catch {
    return null;
  }
}

const NOBODY = { signedIn: false, isMember: false, memberUntil: null, plan: null, daysLeft: 0 };

// Membership as stated in the signed-in token. The server enforces every limit;
// this only decides what to show.
export function readMembership() {
  const token = getToken();
  const payload = token ? decode(token) : null;
  if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) return NOBODY;
  const until = payload.memberUntil ? new Date(payload.memberUntil) : null;
  const isMember = Boolean(until && until.getTime() > Date.now());
  return {
    signedIn: true,
    email: payload.email ?? null,
    isMember,
    memberUntil: payload.memberUntil ?? null,
    plan: payload.plan ?? null,
    daysLeft: isMember ? Math.ceil((until.getTime() - Date.now()) / 86400000) : 0,
  };
}

let refreshing = null;

// Asks the server once per page load, so a renewal shows without signing in again.
function refreshOnce() {
  const token = getToken();
  if (!token) return Promise.resolve();
  if (!refreshing) {
    refreshing = fetch(`${API_BASE}/api/auth/session`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        if (res.status === 401) {
          clearToken();
          return;
        }
        const data = await res.json().catch(() => ({}));
        if (data.token) setToken(data.token);
      })
      .catch(() => {});
  }
  return refreshing;
}

const MEMBERSHIP_EVENT = "eic-membership";

// Stores a fresh token (after a payment, for instance) and updates every useMembership on the page.
export function applyToken(token) {
  setToken(token);
  window.dispatchEvent(new Event(MEMBERSHIP_EVENT));
}

// Prerendered pages are built signed out, so they hydrate as signed out and switch to the visitor's
// membership straight after.
export function useMembership() {
  const hydrated = useHydrated();
  const [membership, setMembership] = useState(readMembership);
  useEffect(() => {
    let live = true;
    const update = () => live && setMembership(readMembership());
    refreshOnce().then(update);
    window.addEventListener(MEMBERSHIP_EVENT, update);
    return () => {
      live = false;
      window.removeEventListener(MEMBERSHIP_EVENT, update);
    };
  }, []);
  return hydrated ? membership : NOBODY;
}

export const fmtDay = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// Free readers open FREE_READS columns or briefs a month; re-opening one is not counted again.
export function useReadingAllowance(id, isMember) {
  const key = `eic-reads-${new Date().toISOString().slice(0, 7)}`;
  const state = useMemo(() => {
    if (!id || isMember) return { allowed: true, used: 0, limit: FREE_READS, metered: false };
    const read = readList(key);
    const seen = read.includes(id);
    const allowed = seen || read.length < FREE_READS;
    return { allowed, used: allowed && !seen ? read.length + 1 : read.length, limit: FREE_READS, metered: true };
  }, [id, isMember, key]);

  useEffect(() => {
    if (!state.metered || !state.allowed) return;
    const read = readList(key);
    if (read.includes(id)) return;
    try {
      localStorage.setItem(key, JSON.stringify([...read, id]));
    } catch {
      // Private mode: reading is simply not metered.
    }
  }, [id, key, state]);

  return state;
}
