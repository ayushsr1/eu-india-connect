import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { useCms } from "../../content/consultants/fromCms";
import { FORMAT_LABEL, formatColumnDate } from "./columnFormat";

function ColumnRow({ col, lead = false }) {
  return (
    <article className={lead ? "border border-ink bg-paper-3" : ""}>
      <Link
        to={`/columns/${col.slug}`}
        className={`group grid gap-4 ${lead ? "p-6 md:grid-cols-12 md:p-8" : "py-6 md:grid-cols-12"}`}
      >
        <div className="md:col-span-3">
          <p className="eyebrow">{FORMAT_LABEL[col.format] ?? "Column"} · {formatColumnDate(col.publishedAt)}</p>
          {col.author && <p className="mt-2 text-[14px] font-medium text-ink">{col.author.name}</p>}
          {col.author?.headline && <p className="text-[13px] text-ink-600">{col.author.headline}</p>}
        </div>
        <div className="md:col-span-8">
          <h2 className={`font-display leading-[1.05] text-ink group-hover:text-saffron-700 ${lead ? "text-[clamp(2rem,4vw,3.25rem)]" : "text-[30px]"}`}>
            {col.title}
          </h2>
          {col.description && <p className="mt-3 max-w-2xl text-[16px] text-ink-700">{col.description}</p>}
        </div>
        <span className="hidden self-center text-right font-mono text-[11px] uppercase tracking-wider text-ink-500 transition-transform group-hover:translate-x-1 md:col-span-1 md:block" aria-hidden="true">
          Read →
        </span>
      </Link>
    </article>
  );
}

export default function ColumnsIndex() {
  const { data, loading, failed } = useCms({ type: "columns", limit: 50 });
  const columns = Array.isArray(data) ? data : [];
  const [lead, ...rest] = columns;

  return (
    <>
      <SEO
        title="Columns and Analysis"
        description="Signed columns and analysis from the advisers and honorary council members of EU-India Connect."
        canonical="https://euindiaconnect.com/columns"
      />

      <header className="border-b border-ink">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-8">
            <p className="eyebrow reveal">Columns</p>
            <h1 className="display reveal reveal-2 mt-5 text-[clamp(2.75rem,7vw,5.5rem)] text-ink">
              Written by people who do the work.
            </h1>
          </div>
          <p className="reveal reveal-3 self-end text-[17px] leading-relaxed text-ink-700 lg:col-span-4">
            Every piece is signed by an adviser or honorary council member listed on this site, and reviewed by our editors before it is published.
          </p>
        </div>
      </header>

      <section className="wrap py-14" aria-busy={loading}>
        {loading && <p className="eyebrow">Loading…</p>}
        {!loading && columns.length === 0 && (
          <div className="border border-dashed border-ink-400 bg-paper-3 p-10">
            <p className="display text-3xl text-ink">{failed ? "Columns could not be loaded just now." : "The first columns are being written."}</p>
            <p className="mt-3 max-w-xl text-[15px] text-ink-700">
              {failed ? "Please try again in a minute." : "Advisers and council members write here once their profiles are live."}
            </p>
            <Link to="/consultants" className="btn-line mt-6">Meet the advisers</Link>
          </div>
        )}
        {lead && <ColumnRow col={lead} lead />}
        {rest.length > 0 && (
          <div className="mt-10 divide-y divide-rule border-y border-ink">
            {rest.map((col) => <ColumnRow key={col.slug} col={col} />)}
          </div>
        )}
      </section>
    </>
  );
}
