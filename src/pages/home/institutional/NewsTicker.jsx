import { useEffect, useState } from "react";
import { useLiveNews, whenLabel, isFresh } from "./liveNews";

const ROTATE_MS = 5000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Slim live-headline strip above the hero, so the newest story is the first thing on the page. */
export default function NewsTicker() {
  const { news, loading } = useLiveNews();
  const items = news.slice(0, 6);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2 || prefersReducedMotion()) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);

  if (!loading && !items.length) return null;

  const item = items[i % Math.max(items.length, 1)];
  const freshCount = news.filter((n) => isFresh(n.publishedOn)).length;

  return (
    <div
      className="relative z-10 bg-ink text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="wrap flex h-12 items-center gap-3 text-[14px] sm:gap-4">
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-saffron px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em]">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          Live
        </span>
        <p className="hidden shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/60 md:block">EU–India</p>
        <div className="min-w-0 flex-1" aria-live="polite">
          {item ? (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ticker-in block truncate font-medium hover:text-saffron-200"
            >
              <span className="mr-2 text-saffron-300">{whenLabel(item.publishedOn)}</span>
              {item.title}
              <span className="ml-2 text-white/50">· {item.source}</span>
            </a>
          ) : (
            <span className="block h-3 w-2/3 animate-pulse rounded bg-white/15" aria-label="Loading the latest news" />
          )}
        </div>
        <a href="#briefing" className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[13px] font-semibold ring-1 ring-white/20 transition hover:bg-white/20 sm:inline-flex">
          {freshCount > 0 ? `${freshCount} new · ` : ""}Your briefing <span aria-hidden="true">↓</span>
        </a>
      </div>
    </div>
  );
}
