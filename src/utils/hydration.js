import { useSyncExternalStore } from "react";

// When this bundle was built. Prerendered pages are rendered at build time, so anything that depends
// on today's date uses this value until the page has hydrated.
export const BUILD_TIME = __BUILD_TIME__;

const subscribe = () => () => {};

// False while React hydrates the prerendered HTML (and while the prerender itself runs), true on the
// render straight after and for anything that mounts later. Values that differ between the build and
// the visitor (signed-in state, today's date) should only be shown once this is true.
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
