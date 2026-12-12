export const FORMAT_LABEL = { column: "Column", analysis: "Analysis", interview: "Interview", brief: "Policy brief" };

export function formatColumnDate(iso) {
  if (!iso) return "";
  const d = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
