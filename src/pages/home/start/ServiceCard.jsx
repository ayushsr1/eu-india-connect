import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarClock, Languages, LineChart, Percent, ShieldCheck, Users } from "lucide-react";

const ICONS = {
  advisers: Users,
  funding: CalendarClock,
  ebsi: ShieldCheck,
  translate: Languages,
  markets: LineChart,
  company: Building2,
  duties: Percent,
};

// One service: what it does, that it is free, and one clear way in.
export default function ServiceCard({ service }) {
  const Icon = ICONS[service.id];
  return (
    <li className="flex flex-col rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card transition hover:border-eu-200 hover:shadow-xl">
      <div className="flex items-start justify-between gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-eu-50 text-eu-700" aria-hidden="true">
          <Icon size={22} />
        </span>
        <span className="rounded-full bg-verified-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-verified">Free</span>
      </div>
      <h3 className="mt-4 text-[19px] font-semibold leading-snug text-ink">{service.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{service.pitch}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
        <Link to={service.path} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-eu-700 hover:text-eu-800">
          {service.cta}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
        {service.second && (
          <Link to={service.second.path} className="link-u text-[14px] font-medium text-ink-700">
            {service.second.label}
          </Link>
        )}
      </div>
    </li>
  );
}
