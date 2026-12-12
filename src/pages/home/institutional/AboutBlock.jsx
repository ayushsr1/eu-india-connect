import { Link } from "react-router-dom";
import { partners } from "../../../content/home/home";
import SectionHead from "./SectionHead";

export default function AboutBlock() {
  return (
    <section aria-labelledby="about-h" className="border-t border-ink-100 bg-paper-2 py-16 lg:py-24">
      <div className="wrap">
        <SectionHead id="about-h" eyebrow="Who we are" title="About EU–India Connect" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[19px] leading-relaxed text-ink">
              EU–India Connect is an independent platform that follows the partnership between the European Union and India across trade, technology, security,
              climate and connectivity.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-700">
              We bring official documents, data and analysis together in one place for policymakers, researchers, companies and the advisers who work with them.
              The platform is run by Dialektika.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about-us" className="btn-ink">
                About us →
              </Link>
              <Link to="/contact-us" className="btn-line">
                Contact →
              </Link>
            </div>
          </div>

          {partners.length > 0 && (
            <div className="rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card lg:col-span-5">
              <h3 className="eyebrow">Partners</h3>
              <ul className="mt-4 grid grid-cols-3 items-center gap-6">
                {partners.map((p) => (
                  <li key={p.name}>
                    <a href={p.link} target="_blank" rel="noreferrer" title={p.name}>
                      <img src={p.logo} alt={p.name} className="max-h-12 w-auto grayscale transition hover:grayscale-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
