import { useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../../components/common/SEO";
import { useCms } from "../../content/consultants/fromCms";
import { formatColumnDate } from "../columns/columnFormat";

const TOPIC_LABEL = {
  trade: "Trade",
  investment: "Investment",
  policy: "Policy",
  technology: "Technology",
  mobility: "Mobility",
  "climate-energy": "Climate & energy",
  other: "Other",
};

const PERIODS = [
  { id: "day", label: "Daily", heading: "Today and yesterday." },
  { id: "week", label: "Weekly", heading: "What changed this week." },
  { id: "month", label: "Monthly", heading: "The past month." },
];

export default function NewsIndex() {
  const [period, setPeriod] = useState("week");
  const current = PERIODS.find((p) => p.id === period);
  const { data, loading, failed } = useCms({ type: "news", period, limit: 60 });
  const items = Array.isArray(data) ? data : [];

  return (
    <>
      <SEO
        title="EU–India news"
        description="Recent EU–India news from official sources and established publishers, with a link to every original."
        canonical="https://euindiaconnect.com/news"
      />

      <header className="border-b border-ink">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-8">
            <p className="eyebrow reveal">News · updated daily</p>
            <h1 className="display reveal reveal-2 mt-5 text-[clamp(2.75rem,7vw,5.5rem)] text-ink">
              {current.heading}
            </h1>
          </div>
          <p className="reveal reveal-3 self-end text-[17px] leading-relaxed text-ink-700 lg:col-span-4">
            Collected every morning from the European Commission, Government of India sources and established publishers. Every link is opened and checked before it appears here. Read the original for the full story.
          </p>
        </div>
      </header>

      <section className="wrap py-14" aria-busy={loading}>
        <div role="group" aria-label="News period" className="mb-8 flex gap-2">
          {PERIODS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriod(p.id)}
              aria-pressed={period === p.id}
              className={`border px-4 py-2 text-[14px] font-medium ${period === p.id ? "border-ink bg-ink text-paper" : "border-ink-400 text-ink hover:border-ink"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        {/* Holds the footer below the first screen while the list loads, so the page does not jump when it arrives. */}
        <div className="min-h-[70vh]">
          {loading && <p className="eyebrow">Loading…</p>}
          {!loading && items.length === 0 && (
            <div className="border border-dashed border-ink-400 bg-paper-3 p-10">
              <p className="display text-3xl text-ink">{failed ? "News could not be loaded just now." : "No news in this period yet."}</p>
              <p className="mt-3 max-w-xl text-[15px] text-ink-700">
                In the meantime, the <Link to="/framework-and-policy/partnership-timeline" className="link-u">partnership timeline</Link> covers the milestones so far.
              </p>
            </div>
          )}
          {items.length > 0 && (
            <ol className="divide-y divide-rule border-y border-ink">
              {items.map((n) => (
                <li key={n.url} className="grid gap-3 py-6 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <p className="eyebrow">{formatColumnDate(n.publishedOn)}</p>
                    <p className="mt-2 text-[14px] font-medium text-ink">{n.source}</p>
                    <span className="chip-soft mt-2">{TOPIC_LABEL[n.topic] ?? "Other"}</span>
                  </div>
                  <div className="md:col-span-9">
                    <h2 className="font-display text-[26px] leading-tight text-ink">
                      <a href={n.url} target="_blank" rel="noopener noreferrer" className="hover:text-saffron-700">
                        {n.title} <span className="sr-only">(opens the original on {n.source})</span>
                        <span aria-hidden="true" className="text-ink-400">↗</span>
                      </a>
                    </h2>
                    {n.summary && <p className="mt-2 max-w-3xl text-[15px] text-ink-700">{n.summary}</p>}
                    {n.origin === "news-job" && (
                      <p className="meta mt-2">Summary generated automatically from the source. Check the original before relying on it.</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}
