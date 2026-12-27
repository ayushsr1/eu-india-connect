import { Link } from "react-router-dom";
import { TOPICS } from "../../../content/navigation";

// The briefings, one click from the homepage: trade, talent, the strategic pillars, analysis and policy.
export default function Briefings() {
  return (
    <section aria-labelledby="brief-h" className="border-t border-ink-100 bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <h2 id="brief-h" className="display text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
          Briefings
        </h2>
        <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-ink-700">
          Plain-language guides to trade, talent and the five pillars of the EU–India partnership, from official sources.
        </p>
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {TOPICS.map((group) => (
            <div key={group.title}>
              <h3 className="border-t-2 border-ink pt-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">{group.title}</h3>
              <ul className="mt-1">
                {group.links.map((link) => (
                  <li key={link.path} className="border-b border-rule">
                    <Link to={link.path} className="group block py-3">
                      <span className="block text-[16px] font-semibold leading-snug text-ink group-hover:text-eu-700">{link.name}</span>
                      {link.desc && <span className="mt-0.5 block text-[14px] leading-snug text-ink-500">{link.desc}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
