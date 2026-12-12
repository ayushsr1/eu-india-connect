import { Link } from "react-router-dom";
import { useCms } from "../../../content/consultants/fromCms";
import { formatColumnDate } from "../../columns/columnFormat";
import SectionHead from "./SectionHead";

/** Newest news items and columns from the CMS. Renders nothing until there is content. */
export default function LatestFromCms() {
  const news = useCms({ type: "news", limit: 5 }).data;
  const columns = useCms({ type: "columns", limit: 3 }).data;
  const hasNews = Array.isArray(news) && news.length > 0;
  const hasColumns = Array.isArray(columns) && columns.length > 0;
  if (!hasNews && !hasColumns) return null;

  return (
    <section aria-labelledby="latest-h" className="py-16 lg:py-20">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        {hasNews && (
          <div className={hasColumns ? "lg:col-span-7" : "lg:col-span-12"}>
            <SectionHead id="latest-h" eyebrow="News" title="This week" link="/news" linkLabel="All news" />
            <ol className="mt-8 divide-y divide-ink-100 rounded-2xl border border-ink-200/70 bg-white px-5 shadow-card">
              {news.map((n) => (
                <li key={n.url} className="grid gap-1 py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                  <p className="meta pt-1">
                    <time dateTime={n.publishedOn}>{formatColumnDate(n.publishedOn)}</time>
                  </p>
                  <div>
                    <a href={n.url} target="_blank" rel="noopener noreferrer" className="text-[17px] font-medium leading-snug text-ink hover:text-eu-700">
                      {n.title} <span aria-hidden="true" className="text-ink-400">↗</span>
                    </a>
                    <p className="meta mt-1">{n.source}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
        {hasColumns && (
          <div className={hasNews ? "lg:col-span-5" : "lg:col-span-12"}>
            <SectionHead id={hasNews ? "columns-h" : "latest-h"} eyebrow="Opinion" title="Columns" link="/columns" linkLabel="All columns" />
            <ul className="mt-8 space-y-4">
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
        )}
      </div>
    </section>
  );
}
