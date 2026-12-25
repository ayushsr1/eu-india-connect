import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FREE_CHECKS, useMembership } from "../../../utils/membership";

const MEMBERSHIP_URL = import.meta.env.VITE_MEMBERSHIP_URL || "https://membership.euindiaconnect.com";

function Card({ title, text, children }) {
  return (
    <div className="flex flex-col rounded-3xl border border-ink-200/70 bg-white p-7 shadow-card sm:p-8">
      <h3 className="font-display text-[28px] leading-[1.1] text-ink">{title}</h3>
      <p className="mt-3 max-w-md text-[16px] leading-relaxed text-ink-600">{text}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

// For visitors who would rather not handle the rules alone. Two options, side by side.
export default function NextSteps() {
  const membership = useMembership();

  return (
    <section aria-labelledby="next-h" className="bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <h2 id="next-h" className="display text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
          Rather not do it alone?
        </h2>

        <div className={`mt-8 grid gap-6 ${membership.isMember ? "" : "md:grid-cols-2"}`}>
          <Card title="Talk to an adviser" text="Consultants who work between Europe and India. Each profile shows which business registrations have been confirmed, and when.">
            <Link to="/consultants" className="btn-ink">
              Browse advisers
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Card>

          {!membership.isMember && (
            <Card
              title="Become a member"
              text={`Free to use: every EU funding call, ${FREE_CHECKS} company checks a month and the headline figures. Members check without limit, download the full tables and get the first month free.`}
            >
              <a href={`${MEMBERSHIP_URL}/membership-plans`} className="btn-line">
                See what members get
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
