import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function SectionHead({ id, eyebrow, title, intro, link, linkLabel, tone = "light", align = "split" }) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "flex flex-wrap items-end justify-between gap-x-8 gap-y-4"}>
      <div className={centered ? "" : "max-w-2xl"}>
        {eyebrow && (
          <p className={`eyebrow ${dark ? "!text-saffron-300" : ""}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-saffron-300" : "bg-saffron"}`} aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={`mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.05] tracking-tight ${dark ? "text-white" : "text-ink"}`}
        >
          {title}
        </h2>
        {intro && <p className={`mt-3 text-[17px] leading-relaxed ${dark ? "text-white/70" : "text-ink-600"}`}>{intro}</p>}
      </div>
      {link && (
        <Link
          to={link}
          className={`group inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition ${
            dark
              ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
              : "bg-eu-50 text-eu-700 ring-1 ring-eu-100 hover:bg-eu-100"
          } ${centered ? "mt-6" : ""}`}
        >
          {linkLabel}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
