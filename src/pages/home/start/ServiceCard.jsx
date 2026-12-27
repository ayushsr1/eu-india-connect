import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICE_ICONS } from "../../../content/serviceIcons";

const TONES = {
  light: "bg-white ring-1 ring-ink-200/70 shadow-card hover:shadow-2xl hover:ring-eu-200",
  warm: "bg-gradient-to-br from-saffron-50 via-white to-white ring-1 ring-saffron-200 shadow-card hover:shadow-2xl hover:ring-saffron-300",
  dark: "bg-dark-mesh text-white ring-1 ring-white/10 shadow-xl hover:shadow-2xl",
};

// One service: what it does, that it is free, and one clear way in. The whole card is clickable;
// anything interactive inside `children` sits above the card link.
export default function ServiceCard({ service, tone = "light", className = "", children }) {
  const Icon = SERVICE_ICONS[service.id];
  const dark = tone === "dark";
  return (
    <li className={`group relative isolate flex flex-col overflow-hidden rounded-3xl p-6 transition duration-300 hover:-translate-y-1 sm:p-7 ${TONES[tone]} ${className}`}>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <Link to={service.path} tabIndex={-1} aria-hidden="true" className="absolute inset-0 z-0" />

      <div className="pointer-events-none relative flex items-start justify-between gap-3">
        <span
          className={`grid h-12 w-12 place-items-center rounded-2xl transition duration-300 group-hover:scale-105 ${
            dark ? "bg-white/10 text-saffron-300 ring-1 ring-white/15" : "bg-aura-gradient text-white shadow-glow-eu"
          }`}
          aria-hidden="true"
        >
          <Icon size={22} />
        </span>
        <span className="rounded-full bg-verified px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-sm">Free</span>
      </div>
      <h3 className={`pointer-events-none relative mt-5 text-[20px] font-semibold leading-snug ${dark ? "text-white" : "text-ink"}`}>{service.name}</h3>
      <p className={`pointer-events-none relative mt-2 text-[15px] leading-relaxed ${dark ? "text-white/75" : "text-ink-600"}`}>{service.pitch}</p>

      {children && <div className="pointer-events-none relative mt-5 [&_a]:pointer-events-auto [&_button]:pointer-events-auto">{children}</div>}

      <div className="pointer-events-none relative mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 [&_a]:pointer-events-auto">
        <Link to={service.path} className={`${dark ? "btn-saffron" : "btn-ink"} !py-2.5`}>
          {service.cta}
          <ArrowRight size={15} className="transition group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        {service.second && (
          <Link to={service.second.path} className={`link-u text-[14px] font-medium ${dark ? "text-white/85 hover:text-white" : "text-ink-700"}`}>
            {service.second.label}
          </Link>
        )}
      </div>
    </li>
  );
}
