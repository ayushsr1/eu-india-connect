import { Link } from "react-router-dom";
import { ArrowRight, Check, Lock } from "lucide-react";
import { FREE_CHECKS, useMembership } from "../../../utils/membership";

const MEMBERSHIP_URL = import.meta.env.VITE_MEMBERSHIP_URL || "https://membership.euindiaconnect.com";

const FREE = [
  "Every EU funding call, with search",
  "Every adviser profile and introductions",
  "EBSI credential and identifier checks",
  "EU translation and live stock markets",
  `${FREE_CHECKS} company checks a month`,
];

const MEMBER = [
  "Unlimited company checks, each with a signed record",
  "Duty rates for every year, quota tables, CSV downloads",
  "Full trade-data tables and every column and brief",
];

function Panel({ title, intro, items, children, tone, locked = false }) {
  const Icon = locked ? Lock : Check;
  return (
    <div className={`flex flex-col rounded-3xl border p-7 sm:p-8 ${tone === "dark" ? "border-transparent bg-dark-mesh text-white" : "border-ink-200/70 bg-white shadow-card"}`}>
      <h3 className="font-display text-[28px] leading-[1.1]">{title}</h3>
      <p className={`mt-3 max-w-md text-[16px] leading-relaxed ${tone === "dark" ? "text-white/80" : "text-ink-600"}`}>{intro}</p>
      <ul className="mt-5 space-y-2.5">
        {items.map((item) => (
          <li key={item} className={`flex items-start gap-2.5 text-[15px] leading-snug ${locked ? "text-white/70" : ""}`}>
            <Icon size={locked ? 16 : 18} className={`mt-0.5 shrink-0 ${tone === "dark" ? "text-saffron-300" : "text-verified"}`} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">{children}</div>
    </div>
  );
}

// Freemium, stated plainly: what is free for everyone, and what membership adds.
export default function NextSteps() {
  const membership = useMembership();

  return (
    <section aria-labelledby="next-h" className="bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <h2 id="next-h" className="display max-w-2xl text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
          Free to start. Pay only when you need more.
        </h2>

        <div className={`mt-8 grid gap-6 ${membership.isMember ? "" : "md:grid-cols-2"}`}>
          <Panel title="Free, for everyone" intro="No card. Most of it needs no account." items={FREE}>
            <Link to="/services" className="btn-ink">
              Start with the services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Panel>

          {!membership.isMember && (
            <Panel title="Membership" intro="For teams that use the platform every week. The first month is free." items={MEMBER} tone="dark" locked>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`${MEMBERSHIP_URL}/membership-plans`} className="btn-saffron">
                  See what members get
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <Link to="/contact-us" className="text-[14px] font-medium text-white/85 underline underline-offset-4 hover:text-white">
                  Public body or institution? Write to us
                </Link>
              </div>
            </Panel>
          )}
        </div>
      </div>
    </section>
  );
}
