import { LIVE_WITHIN, clock, daysLeft, spoken, useTimeLeft } from "../../utils/deadlines";

const TONES = {
  chip: {
    soon: "rounded-full bg-saffron-50 px-2.5 py-1 text-[12px] font-bold text-saffron-700 ring-1 ring-saffron-200",
    calm: "rounded-full bg-ink-50 px-2.5 py-1 text-[12px] font-bold text-ink-600",
  },
  plain: { soon: "font-semibold text-saffron-700", calm: "text-ink-600" },
  bare: { soon: "", calm: "" },
};

// Time left before a deadline. Within three days it runs as a clock, to the second.
export default function LiveCountdown({ iso, variant = "chip", className = "" }) {
  const { ms, now } = useTimeLeft(iso);
  const days = daysLeft(iso, now);

  let text;
  if (ms <= 0) text = "Closed";
  else if (ms < LIVE_WITHIN) text = clock(ms);
  else text = `${days} days left`;

  return (
    <span role="timer" aria-label={spoken(ms)} className={`shrink-0 whitespace-nowrap tabular ${TONES[variant][days <= 7 ? "soon" : "calm"]} ${className}`}>
      {text}
    </span>
  );
}
