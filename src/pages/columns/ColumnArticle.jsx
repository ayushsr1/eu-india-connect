import Markdown from "react-markdown";
import { Link, Navigate, useParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import MemberGate from "../../components/membership/MemberGate";
import { useCms } from "../../content/consultants/fromCms";
import { useMembership, useReadingAllowance } from "../../utils/membership";
import { FORMAT_LABEL, formatColumnDate } from "./columnFormat";

// Raw HTML in the markdown is not rendered, and unsafe link schemes are dropped by react-markdown.
const mdComponents = {
  a: ({ href, children }) => (
    <a href={href} className="link-u" target="_blank" rel="noopener noreferrer">{children}</a>
  ),
  h2: ({ children }) => <h2 className="display mt-12 text-[34px] text-ink">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-8 font-display text-[26px] text-ink">{children}</h3>,
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-6">{children}</ol>,
  blockquote: ({ children }) => <blockquote className="border-l-2 border-saffron pl-5 italic text-ink-700">{children}</blockquote>,
  img: () => null,
};

function Block({ block }) {
  if (block.type === "text") {
    return <Markdown components={mdComponents} skipHtml>{block.body}</Markdown>;
  }
  if (block.type === "quote") {
    return (
      <figure className="my-10 border-y border-ink py-8">
        <blockquote className="font-display text-[30px] leading-snug text-ink">“{block.body}”</blockquote>
        {block.title && <figcaption className="eyebrow mt-4">{block.title}</figcaption>}
      </figure>
    );
  }
  if (block.type === "image") {
    return (
      <figure className="my-10">
        <img src={block.url} alt={block.alt} loading="lazy" className="w-full border border-ink" />
        {block.alt && <figcaption className="meta mt-2">{block.alt}</figcaption>}
      </figure>
    );
  }
  return null;
}

export default function ColumnArticle() {
  const { slug } = useParams();
  const { data: col, loading, failed } = useCms({ type: "column", slug });
  const membership = useMembership();
  const reading = useReadingAllowance(col?.slug, membership.isMember);

  if (loading) {
    return (
      <div className="wrap py-24" aria-busy="true">
        <p className="eyebrow">Loading…</p>
      </div>
    );
  }
  if (failed) {
    return (
      <div className="wrap py-24">
        <p className="display text-3xl text-ink">This column could not be loaded just now.</p>
        <Link to="/columns" className="btn-line mt-6">All columns</Link>
      </div>
    );
  }
  if (!col) return <Navigate to="/columns" replace />;

  return (
    <>
      <SEO
        title={col.title}
        description={col.description || `${FORMAT_LABEL[col.format] ?? "Column"} by ${col.author?.name ?? "EU-India Connect"}`}
        canonical={`https://euindiaconnect.com/columns/${col.slug}`}
      />

      <article>
        <header className="border-b border-ink">
          <div className="wrap py-12 lg:py-16">
            <nav aria-label="Breadcrumb" className="eyebrow mb-8">
              <Link to="/columns" className="hover:text-ink">Columns</Link> <span className="mx-1">/</span> {FORMAT_LABEL[col.format] ?? "Column"}
            </nav>
            <div className="max-w-4xl">
              <h1 className="display text-[clamp(2.5rem,6vw,4.75rem)] text-ink">{col.title}</h1>
              {col.description && <p className="mt-5 max-w-2xl text-[20px] leading-relaxed text-ink-700">{col.description}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-5 text-[14px]">
                {col.author && (
                  <Link to={`/consultants/${col.author.slug}`} className="font-medium text-ink hover:text-saffron-700">
                    {col.author.name}
                  </Link>
                )}
                <span className="eyebrow">{formatColumnDate(col.publishedAt)}</span>
                {col.category && <span className="chip-soft">{col.category}</span>}
              </div>
            </div>
          </div>
        </header>

        {col.cover && (
          <div className="wrap pt-10">
            <img src={col.cover} alt="" className="max-h-[520px] w-full border border-ink object-cover" />
          </div>
        )}

        <div className="wrap py-12">
          <div className="max-w-[68ch] space-y-5 text-[18px] leading-[1.7] text-ink-800">
            {(reading.allowed ? col.blocks ?? [] : (col.blocks ?? []).slice(0, 1)).map((b, i) => <Block key={i} block={b} />)}
          </div>

          {!reading.allowed && (
            <MemberGate
              className="mt-10 max-w-[68ch]"
              membership={membership}
              title={`You have read your ${reading.limit} free columns this month.`}
              detail="Free reading starts again on the 1st. Members read every column in full, as soon as it is published."
              benefits={["Every column and analysis in full", "EU funding calls with daily alerts", "Unlimited company checks", "Direct contact with advisers"]}
            />
          )}
          {reading.allowed && reading.metered && (
            <p className="meta mt-10 max-w-[68ch]">
              {reading.used} of {reading.limit} free columns read this month. Members read without limit.{" "}
              <Link to="/membership-plans" className="link-u">Start your free month</Link>
            </p>
          )}

          <aside className="mt-16 max-w-[68ch] border-t border-ink pt-6 text-[14px] text-ink-600">
            Views are the author's own. Columns are reviewed by EU-India Connect editors before publication.
            {col.author && (
              <>
                {" "}
                <Link to={`/consultants/${col.author.slug}`} className="link-u">More about {col.author.name}</Link>.
              </>
            )}
          </aside>
        </div>
      </article>
    </>
  );
}
