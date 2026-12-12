import { Link } from "react-router-dom";
import { featuredWork, programmes } from "../../../content/home/home";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "./SectionHead";

const ACCENTS = [
  "from-eu-600 to-eu-400",
  "from-saffron-500 to-saffron-300",
  "from-verified to-emerald-400",
  "from-eu-800 to-eu-500",
  "from-saffron-600 to-eu-500",
  "from-eu-500 to-verified",
];

const fmtDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function WorkItem({ item, accent }) {
  const meta = [item.format, item.authors?.join(", "), item.date && fmtDate(item.date)].filter(Boolean);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200/70 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <span className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${accent}`} aria-hidden="true" />
      <div className="flex items-start justify-between gap-4">
        <p className="kicker">{item.programme}</p>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink-50 text-ink-500 transition group-hover:bg-eu-700 group-hover:text-white" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <h3 className="mt-3 font-display text-[26px] leading-[1.15] text-ink">
        <Link to={item.link} className="after:absolute after:inset-0 group-hover:text-eu-700">
          {item.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-600">{item.summary}</p>
      <p className="meta mt-5 border-t border-ink-100 pt-4">
        {meta.map((m, idx) => (
          <span key={m}>
            {idx > 0 && <span aria-hidden="true"> · </span>}
            {item.date && m === fmtDate(item.date) ? <time dateTime={item.date}>{m}</time> : m}
          </span>
        ))}
      </p>
    </article>
  );
}

export default function LatestWork() {
  return (
    <section aria-labelledby="work-h" className="bg-paper-2 py-16 lg:py-24">
      <div className="wrap">
        <SectionHead
          id="work-h"
          eyebrow="Research"
          title="Research and analysis"
          intro="Briefings on the agreement, market access, investment and the people moving between both sides."
          link="/sitemap"
          linkLabel="Everything we publish"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredWork.map((item, idx) => (
            <WorkItem key={item.link} item={item} accent={ACCENTS[idx % ACCENTS.length]} />
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-ink-200/70 bg-white p-6 shadow-card sm:p-8">
          <h3 className="eyebrow">Programmes and topics</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {programmes.map((p) => (
              <li key={p.link}>
                <Link to={p.link} className="inline-block rounded-full border border-ink-200 bg-ink-50 px-4 py-2 text-[14px] font-medium text-ink-700 transition hover:border-eu-700 hover:bg-eu-700 hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
