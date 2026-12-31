import { useEffect, useState } from "react";
import { BUILD_TIME, useHydrated } from "./hydration";

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

// One shared timer for every deadline on the page.
const listeners = new Set();
let timer = null;

function subscribe(fn) {
  listeners.add(fn);
  if (!timer) {
    timer = setInterval(() => {
      const now = Date.now();
      listeners.forEach((l) => l(now));
    }, MINUTE);
  }
  return () => {
    listeners.delete(fn);
    if (!listeners.size) {
      clearInterval(timer);
      timer = null;
    }
  };
}

// The current time, refreshed once a minute so "today" and "tomorrow" turn over at midnight.
// Prerendered pages hydrate with the build time, then switch to the visitor's clock.
export function useNow() {
  const hydrated = useHydrated();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => subscribe(setNow), []);
  return hydrated ? now : BUILD_TIME;
}

const utcDay = (ms) => Math.floor(ms / DAY);

// Calendar days in UTC, so two calls closing on the same date always show the same count.
export const daysLeft = (iso, now = Date.now()) => Math.max(0, utcDay(Date.parse(iso)) - utcDay(now));

// Within this many days a deadline gets a short note next to its date.
export const SOON_DAYS = 7;

// "Today", "Tomorrow", "In 4 days" for deadlines inside a week; null otherwise or once closed.
export function soonLabel(iso, now = Date.now()) {
  if (Date.parse(iso) <= now) return "Closed";
  const d = daysLeft(iso, now);
  if (d > SOON_DAYS) return null;
  return d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d} days`;
}

export const shortDay = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
