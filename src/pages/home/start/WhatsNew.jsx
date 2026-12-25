import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLiveNews, whenLabel, isFresh } from "../institutional/liveNews";

// The three newest stories, nothing else. The full list lives on the News page.
export default function WhatsNew() {
  const { news, loading } = useLiveNews();
  const items = news.slice(0, 3);

  if (!loading && !items.length) return null;

  return (
    <section aria-labelledby="new-h" className="bg-white py-14 lg:py-20">
      <div className="wrap">
        <div className="flex items-end justify-between gap-4">
          <h2 id="new-h" className="display text-[clamp(1.9rem,3vw,2.6rem)] text-ink">
            What’s new
          </h2>
          <Link to="/news" className="link-u text-[15px] font-medium">
            All news
          </Link>
        </div>

        {loading ? (
          <div className="mt-8 space-y-3" aria-label="Loading the latest news">
            {[0, 1, 2].map((k) => (
              <div key={k} className="h-20 animate-pulse rounded-2xl bg-ink-50" />
            ))}
          </div>
        ) : (
          <ul className="mt-6 divide-y divide-ink-100 border-y border-ink-100">
            {items.map((item) => (
              <li key={item.url}>
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="group grid gap-1 py-5 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline sm:gap-6">
                  <span className={`text-[14px] font-semibold ${isFresh(item.publishedOn) ? "text-saffron-700" : "text-ink-500"}`}>{whenLabel(item.publishedOn)}</span>
                  <span className="text-[19px] font-medium leading-snug text-ink transition-colors group-hover:text-eu-700">{item.title}</span>
                  <span className="meta inline-flex items-center gap-1">
                    {item.source}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
