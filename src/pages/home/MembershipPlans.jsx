import { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { FREE_CHECKS, FREE_READS, fmtDay, useMembership } from "../../utils/membership";
import { fmtPrice, payForMembership, usePaymentConfig } from "../../utils/payments";

const ROWS = [
  {
    area: "EU funding calls",
    free: "How many calls close in the next 30 days, and the soonest one.",
    member: "Every open and forthcoming call up to 90 days ahead, keyword search, and daily email alerts for up to five searches.",
    link: "/misc/eu-funding-and-tenders",
  },
  {
    area: "Company checks",
    free: `${FREE_CHECKS} checks a month against EU VIES and the GLEIF register.`,
    member: "Unlimited checks, and a signed record of each result you can show to others.",
    link: "/tools/company-lookup",
  },
  {
    area: "Columns and policy briefs",
    free: `${FREE_READS} pieces a month in full.`,
    member: "Every column, analysis, interview and policy brief, as soon as it is published.",
    link: "/columns",
  },
  {
    area: "Trade data",
    free: "Headline figures, the ten-year chart and broad product groups.",
    member: "Full 2014–2024 tables, top HS and SITC product sections, and CSV downloads.",
    link: "/explore-trade-data",
  },
  {
    area: "FTA duty lookup",
    free: "Base rate, staging category, the year-1 rate and the end point for every line of both schedules.",
    member: "The rate for each year until the end point, quota tables, and CSV download of any search.",
    link: "/tools/fta-duty-lookup",
  },
  {
    area: "Advisers",
    free: "Every profile, with verification status and writing.",
    member: "Introductions to the adviser you choose, usually within two working days.",
    link: "/consultants",
  },
];

const PLANS = [
  { id: "academic", name: "Research and policy", who: "Universities, think tanks and policy teams following EU–India cooperation." },
  { id: "professional", name: "Advisers and trade specialists", who: "Consultants, lawyers and trade specialists working between the two markets." },
  { id: "corporate", name: "Companies and institutions", who: "Companies, chambers and public bodies entering the other market." },
];

const period = (days) => (days === 365 ? "one year" : `${days} days`);

function PayButton({ plan, email, label, className, onPaid }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pay = async () => {
    setBusy(true);
    setError("");
    try {
      const user = await payForMembership({ plan, email });
      if (user) onPaid(user);
    } catch (err) {
      setError(err.status === 401 ? "Your session has ended. Sign in again to pay." : err.message || "The payment could not be completed.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <button type="button" onClick={pay} disabled={busy} className={`${className} disabled:cursor-wait disabled:opacity-60`}>
        {busy ? "Opening payment…" : label}
      </button>
      {error && (
        <p role="alert" className="mt-2 text-[14px] text-red-700">
          {error}
        </p>
      )}
    </>
  );
}

function Status({ membership, pay, paid, onPaid }) {
  const online = pay?.enabled;
  const price = online ? fmtPrice(pay.amount, pay.currency) : null;
  if (membership.isMember) {
    return (
      <div className="border border-verified bg-verified-soft p-6 text-verified">
        <p className="eyebrow !text-verified">Your membership</p>
        <p className="display mt-2 text-[28px] leading-tight">Active until {fmtDay(membership.memberUntil)}</p>
        <p className="mt-1 text-[15px]">
          {paid ? "Payment received. Thank you." : `${membership.daysLeft} ${membership.daysLeft === 1 ? "day" : "days"} left.`}
        </p>
        <Link to="/member-space" className="btn-ink mt-5">Open member space</Link>
        {online && !paid && (
          <div className="mt-5 border-t border-verified/30 pt-4 text-ink">
            <p className="text-[15px]">
              Pay now and {period(pay.days)} is added to the date above. {price}, paid once.
            </p>
            <PayButton plan={membership.plan} email={membership.email} label={`Pay ${price}`} className="btn-line mt-3" onPaid={onPaid} />
          </div>
        )}
      </div>
    );
  }
  if (membership.signedIn) {
    return (
      <div className="border border-ink bg-paper-3 p-6">
        <p className="eyebrow">Your membership</p>
        <p className="display mt-2 text-[28px] leading-tight text-ink">
          {membership.memberUntil ? `Ended on ${fmtDay(membership.memberUntil)}` : "Not active"}
        </p>
        {online ? (
          <>
            <p className="mt-2 text-[15px] text-ink-700">
              {price} for {period(pay.days)}, paid once. Nothing renews by itself.
            </p>
            <PayButton plan={membership.plan} email={membership.email} label={`Pay ${price}`} className="btn-ink mt-5" onPaid={onPaid} />
            <p className="meta mt-3">
              Paying for an organisation? <Link to="/contact-us" className="link-u">Ask for an invoice</Link>
            </p>
          </>
        ) : (
          <>
            <p className="mt-2 text-[15px] text-ink-700">Your account has free access. Write to us and we will arrange membership by invoice.</p>
            <Link to="/contact-us" className="btn-ink mt-5">Ask to renew</Link>
          </>
        )}
      </div>
    );
  }
  return (
    <div className="border border-ink bg-paper-3 p-6">
      <p className="eyebrow">First month</p>
      <p className="display mt-2 text-[44px] leading-none text-ink">Free</p>
      <p className="mt-3 text-[15px] text-ink-700">No card. Nothing renews by itself: after 30 days your account returns to free access.</p>
      {online && <p className="mt-2 text-[15px] text-ink-700">After that, membership is {price} for {period(pay.days)}.</p>}
      <a href="#join" className="btn-ink mt-5">Start your free month</a>
      <p className="meta mt-3">
        Already a member? <Link to="/auth?mode=login" className="link-u">Sign in</Link>
      </p>
    </div>
  );
}

export default function MembershipPlans() {
  const membership = useMembership();
  const pay = usePaymentConfig();
  const [paid, setPaid] = useState(false);
  const online = pay?.enabled;
  const price = online ? fmtPrice(pay.amount, pay.currency) : null;
  const onPaid = () => {
    setPaid(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <SEO
        title="Membership"
        description="What EU-India Connect members get: every EU funding call with alerts, unlimited company checks, every column, full trade tables and introductions to advisers. First month free."
        canonical="https://euindiaconnect.com/membership-plans"
      />

      <header className="border-b border-ink">
        <div className="wrap grid gap-10 py-10 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-8">
            <p className="eyebrow">Membership</p>
            <h1 className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] !leading-[1.05] text-ink">What membership adds</h1>
            <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
              Free visitors see how many EU funding calls are closing, run {FREE_CHECKS} company checks a month and read {FREE_READS} columns.
              Members see every call with daily alerts, check companies without limit, read everything and are introduced to advisers.
            </p>
          </div>
          <div className="lg:col-span-4">
            <Status membership={membership} pay={pay} paid={paid} onPaid={onPaid} />
          </div>
        </div>
      </header>

      <section className="wrap py-12" aria-labelledby="compare-h">
        <h2 id="compare-h" className="display text-[34px] text-ink">Free and member access</h2>
        <div className="mt-6 border-y border-ink">
          <div className="hidden grid-cols-[14rem_1fr_1fr] gap-6 border-b border-ink py-3 md:grid">
            <span className="eyebrow">Area</span>
            <span className="eyebrow">Free</span>
            <span className="eyebrow !text-ink">Members</span>
          </div>
          <ul className="divide-y divide-rule">
            {ROWS.map((r) => (
              <li key={r.area} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr_1fr] md:gap-6">
                <Link to={r.link} className="font-display text-[22px] leading-tight text-ink hover:text-saffron-700">{r.area}</Link>
                <p className="text-[15px] leading-relaxed text-ink-700">
                  <span className="eyebrow mr-2 md:hidden">Free</span>
                  {r.free}
                </p>
                <p className="flex gap-2 text-[15px] leading-relaxed text-ink">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-saffron" aria-hidden="true" />
                  <span>
                    <span className="eyebrow mr-2 !text-ink md:hidden">Members</span>
                    {r.member}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {!membership.isMember && (
        <section id="join" className="border-t border-ink bg-paper-3" aria-labelledby="join-h">
          <div className="wrap py-12">
            <h2 id="join-h" className="display text-[34px] text-ink">{membership.signedIn ? "Continue as a member" : "Start your free month"}</h2>
            <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-700">
              Choose what describes you best. Access is the same for all three; your choice tells us what to cover next.
              {membership.signedIn && online && ` Membership is ${price} for ${period(pay.days)}, paid once.`}
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {PLANS.map((p) => (
                <li key={p.id} className="flex flex-col border border-ink bg-paper p-6">
                  <p className="font-display text-[24px] leading-tight text-ink">{p.name}</p>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-700">{p.who}</p>
                  {membership.signedIn && online ? (
                    <div className="mt-6">
                      <PayButton plan={p.id} email={membership.email} label={`Pay ${price}`} className="btn-ink" onPaid={onPaid} />
                    </div>
                  ) : membership.signedIn ? (
                    <Link to="/contact-us" className="btn-line mt-6 self-start">Ask to renew</Link>
                  ) : (
                    <Link to={`/auth?mode=signup&plan=${p.id}`} state={{ mode: "signup", plan: p.id, planName: p.name }} className="btn-ink mt-6 self-start">
                      Start free month
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-ink" aria-label="Questions">
        <dl className="wrap grid gap-8 py-12 md:grid-cols-3">
          <div>
            <dt className="font-display text-[22px] text-ink">After 30 days</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">
              {online
                ? `Your account returns to free access. Nothing is charged automatically and nothing renews by itself. To stay a member, pay ${price} for ${period(pay.days)} on this page, or write to us for an invoice.`
                : "Your account returns to free access. Nothing is charged and nothing renews by itself. To stay a member, write to us and we arrange membership by invoice."}
            </dd>
          </div>
          <div>
            <dt className="font-display text-[22px] text-ink">Where the data comes from</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">
              Funding calls from the European Commission’s Funding &amp; Tenders Portal, company checks from EU VIES and GLEIF, trade figures from Eurostat.
              Each page names its source.
            </dd>
          </div>
          <div>
            <dt className="font-display text-[22px] text-ink">Several people in one organisation</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">
              Each person signs up with their own email. <Link to="/contact-us" className="link-u">Write to us</Link> and we will put the accounts on one invoice.
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
