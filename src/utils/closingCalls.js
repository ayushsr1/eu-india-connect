import { useEffect, useState } from "react";
import { apiJson } from "./api";

let request = null;

// Open calls closing in the next 30 days, soonest first. Fetched once per page load and shared,
// so the homepage hero and the services card ask the API only once.
function load() {
  if (!request) {
    request = apiJson("/api/tenders?days=30").then((data) => {
      const all = Array.isArray(data.calls) ? data.calls : [];
      // The list can come from a saved copy: drop calls that have closed since.
      const calls = all.filter((c) => c.deadline && Date.parse(c.deadline) > Date.now()).sort((a, b) => Date.parse(a.deadline) - Date.parse(b.deadline));
      return { calls, total: Math.max(0, (data.total ?? all.length) - (all.length - calls.length)) };
    });
    request.catch(() => {
      request = null;
    });
  }
  return request;
}

export function useClosingCalls() {
  const [state, setState] = useState({ phase: "loading" });
  useEffect(() => {
    let live = true;
    load()
      .then((data) => live && setState({ phase: "done", ...data }))
      .catch(() => live && setState({ phase: "error" }));
    return () => {
      live = false;
    };
  }, []);
  return state;
}
