import { getToken } from "./api";

// Welcome guide state. `eic-guide` (localStorage) remembers that the visitor has
// seen the welcome and which audience they picked; `eic-guide-tour`
// (sessionStorage) holds the tour in progress so it survives a page reload.
const SEEN_KEY = "eic-guide";
const TOUR_KEY = "eic-guide-tour";
const OPEN_EVENT = "eic-guide-open";

// Pages where an unprompted welcome would get in the way of what the visitor came to do.
const QUIET_PATHS = [/^\/auth/, /^\/verify/, /^\/member-space/, /^\/share-credential/];
const BOT_UA = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;

const read = (store, key) => {
  try {
    return JSON.parse(store.getItem(key) || "null");
  } catch {
    return null;
  }
};
const write = (store, key, value) => {
  try {
    if (value == null) store.removeItem(key);
    else store.setItem(key, JSON.stringify(value));
  } catch {
    // storage can be unavailable (private mode); the guide still works for this visit
  }
};

export const readSeen = () => read(localStorage, SEEN_KEY);
export const markSeen = (persona) => write(localStorage, SEEN_KEY, { persona: persona || readSeen()?.persona || null, at: new Date().toISOString() });
export const readTour = () => read(sessionStorage, TOUR_KEY);
export const saveTour = (tour) => write(sessionStorage, TOUR_KEY, tour);

export function shouldWelcome(pathname) {
  if (typeof window === "undefined" || window.__PRERENDER__) return false;
  if (BOT_UA.test(navigator.userAgent)) return false;
  if (QUIET_PATHS.some((re) => re.test(pathname))) return false;
  if (getToken() || readSeen() || readTour()) return false;
  return true;
}

export const openGuide = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const onOpenGuide = (fn) => {
  window.addEventListener(OPEN_EVENT, fn);
  return () => window.removeEventListener(OPEN_EVENT, fn);
};
