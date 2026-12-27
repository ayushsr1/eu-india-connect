import { useSyncExternalStore } from "react";
import { FREE_CHECKS } from "./membership";

const KEY = "eic-free-checks";
const EVENT = "eic-free-checks";

const period = () => new Date().toISOString().slice(0, 7);

// The first day of next month, when the server starts a new allowance (UTC months).
export function renewsOn(now = new Date()) {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
}

let cachedRaw;
let cachedRemaining = null;

function snapshot() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cachedRemaining;
  cachedRaw = raw;
  try {
    const saved = JSON.parse(raw || "null");
    cachedRemaining = saved && saved.period === period() && Number.isFinite(saved.remaining) ? saved.remaining : null;
  } catch {
    cachedRemaining = null;
  }
  return cachedRemaining;
}

function subscribe(onChange) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Kept from the last answer of the company-check API, which states the caller's allowance.
export function rememberAllowance(allowance) {
  if (!allowance || !Number.isFinite(allowance.remaining)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ period: period(), remaining: allowance.remaining, limit: allowance.limit }));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(EVENT));
}

// Free company checks left this month. `known` is false until this browser has run a check.
export function useFreeChecks() {
  const remaining = useSyncExternalStore(subscribe, snapshot, () => null);
  return { limit: FREE_CHECKS, remaining: remaining ?? FREE_CHECKS, known: remaining !== null, renews: renewsOn() };
}
