import { events } from "../../../content/home/home";
import { useNow } from "../../../utils/deadlines";
import SectionHead from "./SectionHead";

const fmt = (iso) => new Date(`${iso}T00:00:00Z`);

export default function Events() {
  const now = useNow();
  if (!events.length) return null;
  const today = new Date(now).toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const list = (upcoming.length ? upcoming : [...events].sort((a, b) => b.date.localeCompare(a.date))).slice(0, 4);

  return (
    <section aria-labelledby="events-h" className="py-14 lg:py-20">
      <div className="wrap">
        <SectionHead id="events-h" eyebrow="Events" title={upcoming.length ? "Upcoming events" : "Recent events"} />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {list.map((e) => {
            const d = fmt(e.date);
            return (
              <li key={`${e.date}-${e.title}`} className="grid grid-cols-[84px_1fr] items-center gap-5 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
                <time dateTime={e.date} className="rounded-xl bg-aura-gradient py-3 text-center text-white">
                  <span className="block font-display text-[36px] leading-none">{d.getUTCDate()}</span>
                  <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-white/75">
                    {d.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" })}
                  </span>
                </time>
                <div>
                  {e.format && <p className="kicker">{e.format}</p>}
                  <h3 className="mt-1 text-[18px] font-semibold leading-snug text-ink">
                    {e.link ? (
                      <a href={e.link} className="hover:text-eu-700">
                        {e.title}
                      </a>
                    ) : (
                      e.title
                    )}
                  </h3>
                  {e.place && <p className="meta mt-1">{e.place}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
