import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Sparkles, Users } from "lucide-react";

const MEMBERSHIP_URL = import.meta.env.VITE_MEMBERSHIP_URL || "https://membership.euindiaconnect.com";

export default function Services() {
  return (
    <section aria-label="Advisers and membership" className="pb-16 lg:pb-24">
      <div className="wrap grid gap-6 lg:grid-cols-2">
        <div className="relative isolate overflow-hidden rounded-3xl bg-dark-mesh p-8 text-white shadow-xl sm:p-10 lg:p-12">
          <Users className="absolute -right-6 -top-6 -z-10 h-48 w-48 text-white/[0.06]" aria-hidden="true" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-saffron-300 ring-1 ring-white/15">
            <BadgeCheck size={14} aria-hidden="true" />
            Adviser directory
          </p>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[1.08]">Consultants who work between Europe and India</h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/75">
            Market entry, customs, tax, compliance and investment advice. Each profile states which business registrations have been confirmed and when.
          </p>
          <Link
            to="/consultants"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-eu-900 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Browse the directory
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-saffron-600 via-saffron-700 to-saffron-800 p-8 text-white shadow-xl sm:p-10 lg:p-12">
          <Sparkles className="absolute -right-6 -top-6 -z-10 h-48 w-48 text-white/[0.1]" aria-hidden="true" />
          <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-white ring-1 ring-white/25">
            <Sparkles size={14} aria-hidden="true" />
            Membership
          </p>
          <h2 className="mt-5 font-display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[1.08]">For researchers, trade specialists and companies</h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/90">
            Members use the full tariff and HS code tools, trade datasets, business chamber introductions and the member portal. The first month is free.
          </p>
          <a
            href={`${MEMBERSHIP_URL}/membership-plans`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            See membership plans
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
