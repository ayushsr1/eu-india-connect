import { Link } from "react-router-dom";
import { fmtDay } from "../../utils/membership";

// Shown where free access ends. States exactly what is held back and what membership adds.
// No countdowns or pressure: the withheld content is the argument.
export default function MemberGate({ title, detail, benefits = [], membership, className = "" }) {
  const expired = membership?.signedIn && !membership.isMember;
  return (
    <aside className={`border border-ink bg-paper-3 ${className}`} aria-label="Members only">
      <div className="flex items-center justify-between border-b border-ink px-5 py-2.5">
        <span className="eyebrow !text-ink">Members</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">First month free</span>
      </div>
      <div className="px-5 py-5">
        <p className="display text-[24px] leading-tight text-ink">{title}</p>
        {detail && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-700">{detail}</p>}
        {benefits.length > 0 && (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className="flex gap-2 text-[14px] text-ink-800">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-saffron" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          {expired ? (
            <>
              <Link to="/membership-plans" className="btn-ink">Renew membership</Link>
              <p className="meta">
                {membership.memberUntil ? `Your membership ended on ${fmtDay(membership.memberUntil)}.` : "Your account has no active membership."}
              </p>
            </>
          ) : (
            <>
              <Link to="/membership-plans" className="btn-ink">Start your free month</Link>
              <p className="meta">
                No card needed. Already a member? <Link to="/auth?mode=login" className="link-u">Sign in</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
