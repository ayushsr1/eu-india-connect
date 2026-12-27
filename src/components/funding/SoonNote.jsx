import { soonLabel, useNow } from "../../utils/deadlines";

// "Tomorrow", "In 3 days": a quiet note beside a deadline's date, only when it is inside a week.
export default function SoonNote({ iso, className = "" }) {
  const label = soonLabel(iso, useNow());
  if (!label) return null;
  return <span className={`whitespace-nowrap text-[12px] font-semibold text-saffron-700 ${className}`}>{label}</span>;
}
