import { BadgeCheck, FileText, ShieldCheck } from "lucide-react";
import { FREE_CHECKS } from "../../../utils/membership";

const POINTS = [
  {
    icon: <ShieldCheck size={20} />,
    title: "Official sources first",
    text: "European Commission, Eurostat, EU VIES, GLEIF and EBSI. Every figure names where it comes from.",
  },
  {
    icon: <BadgeCheck size={20} />,
    title: "Free to start",
    text: `No card needed. Funding calls, advisers, translation, EBSI checks and markets are free, and so are ${FREE_CHECKS} company checks a month.`,
  },
  {
    icon: <FileText size={20} />,
    title: "Plain language",
    text: "We read the agreement and the rules, so you get the answer, not the legal text.",
  },
];

// Three reasons not to worry about trust, rules or cost, answered before the visitor asks.
export default function TrustBar() {
  return (
    <section aria-label="Why you can rely on this site" className="border-y border-ink-100 bg-white">
      <ul className="wrap grid gap-6 py-8 md:grid-cols-3 md:gap-10">
        {POINTS.map(({ icon, title, text }) => (
          <li key={title} className="flex gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-verified-soft text-verified" aria-hidden="true">
              {icon}
            </span>
            <span>
              <span className="block text-[16px] font-semibold text-ink">{title}</span>
              <span className="mt-1 block text-[14px] leading-relaxed text-ink-600">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
