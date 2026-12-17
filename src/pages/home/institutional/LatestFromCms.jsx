import { Link } from "react-router-dom";
import { useCms } from "../../../content/consultants/fromCms";
import { formatColumnDate } from "../../columns/columnFormat";
import SectionHead from "./SectionHead";

/** Newest columns from the CMS (news lives in the live briefing near the top). Renders nothing until there is content. */
export default function LatestFromCms() {
  const columns = useCms({ type: "columns", limit: 3 }).data;
  if (!Array.isArray(columns) || columns.length === 0) return null;

  return (
    <section aria-labelledby="latest-h" className="py-16 lg:py-20">
      <div className="wrap">
        <SectionHead id="latest-h" eyebrow="Opinion" title="Columns" link="/columns" linkLabel="All columns" />
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {columns.map((c) => (
            <li key={c.slug} className="group relative rounded-2xl border border-ink-200/70 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
              <p className="kicker">{c.author?.name ?? "EU-India Connect"}</p>
              <h3 className="mt-1 font-display text-[24px] leading-[1.15] text-ink">
                <Link to={`/columns/${c.slug}`} className="after:absolute after:inset-0 group-hover:text-eu-700">
                  {c.title}
                </Link>
              </h3>
              <p className="meta mt-1">{formatColumnDate(c.publishedAt)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
