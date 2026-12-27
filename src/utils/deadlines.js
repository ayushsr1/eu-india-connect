import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// Under this, a deadline is shown as a running clock instead of a day count.
export const LIVE_WITHIN = 3 * DAY;

// One shared timer per period for every clock on the page.
const clocks = new Map();

function subscribe(fn, period) {
  let c = clocks.get(period);
  if (!c) {
    c = { listeners: new Set(), timer: null };
    clocks.set(period, c);
  }
  c.listeners.add(fn);
  if (!c.timer) {
    c.timer = setInterval(() => {
      const now = Date.now();
      c.listeners.forEach((l) => l(now));
    }, period);
  }
  return () => {
    c.listeners.delete(fn);
    if (!c.listeners.size) {
      clearInterval(c.timer);
      c.timer = null;
    }
  };
}

// Milliseconds until a deadline. Updates every second inside the last three days, every minute before.
export function useTimeLeft(iso) {
  const target = Date.parse(iso);
  const [now, setNow] = useState(() => Date.now());
  const live = target > now && target - now < LIVE_WITHIN;
  useEffect(() => subscribe(setNow, live ? SECOND : MINUTE), [live]);
  return { ms: target - now, now };
}

const utcDay = (ms) => Math.floor(ms / DAY);

// Calendar days in UTC, so two calls closing on the same date always show the same count.
export const daysLeft = (iso, now = Date.now()) => Math.max(0, utcDay(Date.parse(iso)) - utcDay(now));

const pad = (n) => String(n).padStart(2, "0");

// "2d 17:29:10", "05:12:09", or null once the deadline has passed.
export function clock(ms) {
  if (ms <= 0) return null;
  const d = Math.floor(ms / DAY);
  const h = Math.floor((ms % DAY) / HOUR);
  const m = Math.floor((ms % HOUR) / MINUTE);
  const s = Math.floor((ms % MINUTE) / SECOND);
  return `${d ? `${d}d ` : ""}${pad(h)}:${pad(m)}:${pad(s)}`;
}

// Spoken form for screen readers, without the seconds.
export function spoken(ms) {
  if (ms <= 0) return "Closed";
  const d = Math.floor(ms / DAY);
  const h = Math.floor((ms % DAY) / HOUR);
  const m = Math.floor((ms % HOUR) / MINUTE);
  const parts = [];
  if (d) parts.push(`${d} ${d === 1 ? "day" : "days"}`);
  if (h) parts.push(`${h} ${h === 1 ? "hour" : "hours"}`);
  if (!d && m) parts.push(`${m} ${m === 1 ? "minute" : "minutes"}`);
  return `Closes in ${parts.join(", ") || "under a minute"}`;
}

export const shortDay = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
