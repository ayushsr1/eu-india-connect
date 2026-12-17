import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AUDIENCES, DEFAULT_AUDIENCE } from "../../../content/home/briefing";
import { useLiveNews, rankFor, whenLabel, isFresh, ageInDays } from "./liveNews";

const STORAGE_KEY = "eic-audience";
const listeners = new Set();
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const readAudience = () => {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return AUDIENCES.some((a) => a.id === saved) ? saved : DEFAULT_AUDIENCE;
};
// Prerendered HTML always uses the default, so hydration matches before the saved choice is applied.
const serverAudience = () => DEFAULT_AUDIENCE;
const TOPIC_LABELS = {
  trade: "Trade",
  investment: "Investment",
  policy: "Policy",
  technology: "Technology",
  mobility: "Talent & mobility",
  "climate-energy": "Climate & energy",
  other: "EU–India",
};

function Chip({ children, tone = "light" }) {
  const tones = {
    light: "bg-eu-50 text-eu-700 ring-eu-100",
    new: "bg-saffron text-white ring-saffron",
    match: "bg-verified-soft text-verified ring-verified/15",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] ring-1 ${tones[tone]}`}>{children}</span>;
}

function TopStory({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-3xl bg-aura-gradient p-6 text-white shadow-xl transition hover:-translate-y-0.5 hover:shadow-2xl sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        {isFresh(item.publishedOn) && <Chip tone="new">New</Chip>}
        <span className="text-[13px] font-semibold text-white/80">
          {whenLabel(item.publishedOn)} · {TOPIC_LABELS[item.topic] ?? "EU–India"}
        </span>
      </div>
      <h3 className="display mt-4 text-[clamp(1.6rem,2.6vw,2.25rem)] !leading-[1.1]">{item.title}</h3>
      {item.summary && <p className="mt-3 line-clamp-3 max-w-2xl text-[16px] leading-relaxed text-white/80">{item.summary}</p>}
      <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-eu-800 transition group-hover:gap-3">
        Read at {item.source}
        <ArrowUpRight size={16} aria-hidden="true" />
      </p>
    </a>
  );
}

function StoryRow({ item }) {
  return (
    <li>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="group grid gap-1 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
        <span className={`pt-0.5 text-[13px] font-semibold ${isFresh(item.publishedOn) ? "text-saffron-700" : "text-ink-500"}`}>{whenLabel(item.publishedOn)}</span>
        <span>
          <span className="text-[17px] font-medium leading-snug text-ink group-hover:text-eu-700">
            {item.title} <span aria-hidden="true" className="text-ink-400">↗</span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-2">
            <span className="meta">{item.source}</span>
            {item.matches && <Chip tone="match">For you</Chip>}
          </span>
        </span>
      </a>
    </li>
  );
}

function Skeleton() {
  return (
    <div className="space-y-4" aria-label="Loading the latest news">
      <div className="h-64 animate-pulse rounded-3xl bg-ink-100" />
      {[0, 1, 2].map((k) => (
        <div key={k} className="h-12 animate-pulse rounded-xl bg-ink-100" />
      ))}
    </div>
  );
}

function AdvantagePanel({ audience }) {
  return (
    <aside className="relative overflow-hidden rounded-3xl bg-dark-mesh p-6 text-white shadow-xl sm:p-8" aria-labelledby="advantage-h">
      <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-saffron-300">Your advantage</p>
      <h3 id="advantage-h" className="display mt-2 text-[30px] !leading-[1.1]">
        {audience.hook}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-white/75">{audience.pitch}</p>
      <dl className="mt-6 grid grid-cols-3 gap-3">
        {audience.facts.map((f) => (
          <div key={f.label} className="rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/10">
            <dt className="sr-only">{f.label}</dt>
            <dd className="text-[26px] font-semibold leading-none tracking-tight tabular text-saffron-300">{f.value}</dd>
            <dd className="mt-2 text-[12px] leading-snug text-white/80">{f.label}</dd>
            <dd className="mt-1 text-[11px] text-white/45">{f.source}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 space-y-2">
        {audience.actions.map((a) => (
          <li key={a.to}>
            <Link
              to={a.to}
              className="group flex items-center justify-between gap-3 rounded-xl bg-white/[0.08] px-4 py-3 text-[15px] font-semibold ring-1 ring-white/10 transition hover:bg-white hover:text-eu-800"
            >
              {a.label}
              <ArrowRight size={16} className="shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** The day's EU–India news, ranked for the visitor's side of the corridor, with what it means for them. */
export default function LiveBriefing() {
  const { news, loading } = useLiveNews();
  const audienceId = useSyncExternalStore(subscribe, readAudience, serverAudience);

  const choose = (id) => {
    window.localStorage.setItem(STORAGE_KEY, id);
    listeners.forEach((fn) => fn());
  };

  const audience = AUDIENCES.find((a) => a.id === audienceId);
  const ranked = rankFor(news, audience);
  const [top, ...rest] = ranked;
  const thisWeek = news.filter((n) => ageInDays(n.publishedOn) < 7).length;

  return (
    <section id="briefing" aria-labelledby="briefing-h" className="scroll-mt-20 bg-paper-2 py-14 lg:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron" />
              </span>
              Live briefing{news[0] ? ` · updated ${whenLabel(news[0].publishedOn).toLowerCase()}` : ""}
            </p>
            <h2 id="briefing-h" className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-tight text-ink">
              What moved between the EU and India this week
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-600">
              {thisWeek > 0 ? (
                <>
                  <strong className="font-semibold text-ink">{thisWeek} EU–India {thisWeek === 1 ? "story" : "stories"}</strong> in the last 7 days, from the European Commission and trusted Indian publishers. Here is what they mean for you.
                </>
              ) : (
                "Verified EU–India news from the European Commission and trusted Indian publishers, refreshed every morning."
              )}
            </p>
          </div>
          <div role="tablist" aria-label="I am a" className="inline-flex flex-wrap gap-1 rounded-2xl bg-white p-1 shadow-card ring-1 ring-ink-200/70">
            {AUDIENCES.map((a) => {
              const active = a.id === audienceId;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="briefing-panel"
                  onClick={() => choose(a.id)}
                  className={`rounded-xl px-4 py-2.5 text-[14px] font-semibold transition ${active ? "bg-ink text-white shadow" : "text-ink-600 hover:bg-paper-2 hover:text-ink"}`}
                >
                  <span aria-hidden="true" className="mr-1.5">{a.flag}</span>
                  {a.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id="briefing-panel" role="tabpanel" className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {loading ? (
              <Skeleton />
            ) : top ? (
              <>
                <TopStory item={top} />
                {rest.length > 0 && (
                  <ol className="mt-6 divide-y divide-ink-100 rounded-2xl border border-ink-200/70 bg-white px-5 shadow-card">
                    {rest.slice(0, 4).map((n) => (
                      <StoryRow key={n.url} item={n} />
                    ))}
                  </ol>
                )}
                <Link to="/news" className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-eu-700 hover:text-eu-900">
                  All EU–India news <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </>
            ) : (
              <p className="rounded-2xl border border-dashed border-ink-300 bg-white px-6 py-10 text-[15px] text-ink-600">
                Today’s stories are being collected. <Link to="/news" className="link-u">Open the news page</Link>
              </p>
            )}
          </div>
          <div className="lg:col-span-5">
            <AdvantagePanel audience={audience} />
          </div>
        </div>
      </div>
    </section>
  );
}
