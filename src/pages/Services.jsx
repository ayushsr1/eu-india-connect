import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/common/SEO";
import { AUDIENCES, INDEPENDENCE_NOTE, SERVICES } from "../content/services";
import { MEMBERSHIP_URL } from "../content/navigation";

// Every service in one list, with what is free and what membership adds.
export default function Services() {
  return (
    <>
      <SEO
        title="Services | EU-India Connect"
        description="Vetted advisers and partners, EU funding, EBSI verification, EU translation, live stock markets, company checks and import duties. Free to start."
        canonical="https://euindiaconnect.com/services"
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Services</p>
        <h1 className="display mt-2 max-w-3xl text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">
          One place for EU–India business. <span className="text-gradient italic">Free to start.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          Everything below works without a card, and most of it without an account. Membership only adds depth: more checks, more detail and downloads.
        </p>
        <p className="mt-4 text-[14px] text-ink-600">
          <span className="font-semibold text-ink">Built for:</span> {AUDIENCES.join(" · ")}
        </p>

        <ul className="mt-10 divide-y divide-ink-100 border-y border-ink-100">
          {SERVICES.map((s) => (
            <li key={s.id} className="grid gap-4 py-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:gap-10">
              <div>
                <h2 className="text-[22px] font-semibold leading-snug text-ink">{s.name}</h2>
                <p className="mt-2 text-[16px] leading-relaxed text-ink-600">{s.pitch}</p>
              </div>
              <dl className="space-y-3 text-[15px] leading-snug">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-verified">Free</dt>
                  <dd className="mt-0.5 text-ink-700">{s.free}</dd>
                </div>
                {s.more && (
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-[0.1em] text-saffron-700">Members add</dt>
                    <dd className="mt-0.5 text-ink-700">{s.more}</dd>
                  </div>
                )}
              </dl>
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <Link to={s.path} className="btn-ink">
                  {s.cta}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                {s.second && (
                  <Link to={s.second.path} className="link-u text-[14px] font-medium text-ink-700">
                    {s.second.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-ink-200/70 bg-white p-7 shadow-card">
            <h2 className="font-display text-[26px] leading-tight text-ink">Public bodies and institutions</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-600">
              Working for an EU institution or agency, or a ministry or agency in India? Every service above is open to you. For tailored briefings, data or partnerships, write to us.
            </p>
            <Link to="/contact-us" className="btn-line mt-5">
              Write to the team
            </Link>
          </div>
          <div className="rounded-3xl border border-ink-200/70 bg-white p-7 shadow-card">
            <h2 className="font-display text-[26px] leading-tight text-ink">Want more depth?</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-600">
              Members check companies without limit, see every year of a duty schedule and download full tables. The first month is free.
            </p>
            <a href={`${MEMBERSHIP_URL}/membership-plans`} className="btn-line mt-5">
              See membership
            </a>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-ink-500">{INDEPENDENCE_NOTE}</p>
      </div>
    </>
  );
}
