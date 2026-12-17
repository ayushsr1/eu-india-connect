import { useCms } from "../../../content/consultants/fromCms";

const DAY = 86400000;
const startOfUtcDay = (d = new Date()) => Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());

/** Whole days between a YYYY-MM-DD date and today (UTC). */
export const ageInDays = (iso) => Math.round((startOfUtcDay() - Date.parse(`${iso}T00:00:00Z`)) / DAY);

export function whenLabel(iso) {
  const age = ageInDays(iso);
  if (age <= 0) return "Today";
  if (age === 1) return "Yesterday";
  if (age < 7) return `${age} days ago`;
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

export const isFresh = (iso) => ageInDays(iso) <= 1;

/** Both homepage news blocks share this request, so /api/cms is called once per page load. */
export function useLiveNews() {
  const { data, loading } = useCms({ type: "news", limit: 30 });
  return { news: Array.isArray(data) ? data : [], loading };
}

/** Stories matching the audience come first, newest first within each group. */
export function rankFor(news, audience) {
  const score = (n) => (audience.keywords.test(`${n.title} ${n.summary ?? ""}`.toLowerCase()) ? 1 : 0);
  return news
    .map((n, i) => ({ n, i, s: score(n) }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .map(({ n, s }) => ({ ...n, matches: s > 0 }));
}
