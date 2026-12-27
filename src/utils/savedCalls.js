import { useCallback, useSyncExternalStore } from "react";

const KEY = "eic-saved-calls";
const EVENT = "eic-saved-calls";
const EMPTY = [];

export const callKey = (call) => `${call.id}|${call.deadline}`;

let cachedRaw = null;
let cachedList = EMPTY;

// Parsed once per change of the stored string, so React sees a stable snapshot.
function snapshot() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw) return cachedList;
  cachedRaw = raw;
  try {
    const list = JSON.parse(raw || "[]");
    const now = Date.now();
    const open = Array.isArray(list) ? list.filter((c) => c && c.key && c.url && Date.parse(c.deadline) > now) : [];
    cachedList = open.length ? open : EMPTY;
  } catch {
    cachedList = EMPTY;
  }
  return cachedList;
}

function subscribe(onChange) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // Private mode: nothing is kept.
  }
  window.dispatchEvent(new Event(EVENT));
}

const byDeadline = (a, b) => Date.parse(a.deadline) - Date.parse(b.deadline);

// Calls the visitor has saved on this device, soonest deadline first. Closed calls drop out.
export function useSavedCalls() {
  const list = useSyncExternalStore(subscribe, snapshot, () => EMPTY);

  const toggle = useCallback((call) => {
    const key = callKey(call);
    const current = snapshot();
    if (current.some((c) => c.key === key)) {
      write(current.filter((c) => c.key !== key));
    } else {
      const { id, title, url, deadline, programme } = call;
      write([...current, { key, id, title, url, deadline, programme: programme ?? "" }].sort(byDeadline));
    }
  }, []);

  const remove = useCallback((key) => write(snapshot().filter((c) => c.key !== key)), []);
  const has = useCallback((call) => list.some((c) => c.key === callKey(call)), [list]);

  return { list, has, toggle, remove };
}

// iCalendar text lines are folded at 75 bytes (RFC 5545, 3.1).
function fold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const size = enc.encode(ch).length;
    if (bytes + size > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += size;
  }
  out.push(cur);
  return out.join("\r\n ");
}

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

// One event per call, ending at the deadline, with reminders a week and a day before.
export function calendarFile(calls, now = Date.now()) {
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//EU-India Connect//EU funding deadlines//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  for (const call of calls) {
    const end = Date.parse(call.deadline);
    const when = new Date(end).toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" });
    lines.push(
      "BEGIN:VEVENT",
      `UID:${callKey(call).replace(/[^A-Za-z0-9.-]/g, "-")}@euindiaconnect.com`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART:${stamp(end - 30 * 60000)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${esc(`Deadline: ${call.title}`)}`,
      `DESCRIPTION:${esc(`${call.programme ? `${call.programme}. ` : ""}Closes ${when} UTC. ${call.url}`)}`,
      `URL:${call.url}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc(`A week left: ${call.title}`)}`,
      "TRIGGER;RELATED=END:-P7D",
      "END:VALARM",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc(`One day left: ${call.title}`)}`,
      "TRIGGER;RELATED=END:-P1D",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function downloadCalendar(calls) {
  const url = URL.createObjectURL(new Blob([calendarFile(calls)], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = calls.length === 1 ? "eu-funding-deadline.ics" : "eu-funding-deadlines.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
