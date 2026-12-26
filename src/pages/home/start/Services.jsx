import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AUDIENCES, SERVICES } from "../../../content/services";
import ServiceCard from "./ServiceCard";

// The core services, up front and free to use: the pitch is one place for everything
// EU–India, for businesses and for public bodies on both sides.
export default function Services() {
  return (
    <section aria-labelledby="svc-h" className="bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow">One place for EU–India business</p>
          <h2 id="svc-h" className="display mt-3 text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
            Everything you need to work across both markets. <span className="text-gradient italic">Free to start.</span>
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-600">
            Advisers, funding, verification, translation, markets and company checks, built from official EU and Indian sources. No card, and most of it needs no account.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-5 border-t border-ink-200/70 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[14px] text-ink-600">
            <span className="font-semibold text-ink">Built for:</span> {AUDIENCES.join(" · ")}
          </p>
          <Link to="/services" className="btn-line self-start lg:self-auto">
            See every service and what is free
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
