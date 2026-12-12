import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "../../../content/home/home";

const SLIDE_MS = 7000;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function Lead() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(prefersReducedMotion);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % heroSlides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused]);

  const slide = heroSlides[i];
  const hold = () => setPaused(true);
  const release = () => setPaused(prefersReducedMotion());

  return (
    <section aria-label="Featured" className="bg-white" onMouseEnter={hold} onMouseLeave={release} onFocus={hold} onBlur={release}>
      <div className="wrap grid gap-6 py-12 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <article className="group relative overflow-hidden rounded-3xl bg-ink shadow-xl lg:col-span-8" aria-live="polite">
          <div className="relative aspect-[4/5] sm:aspect-[16/10]">
            {heroSlides.map((s, idx) => (
              <img
                key={s.image}
                src={s.image}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${idx === i ? "kenburns opacity-100" : "opacity-0"}`}
                loading={idx === 0 ? "eager" : "lazy"}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-eu-950 via-eu-950/55 to-transparent" aria-hidden="true" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <p className="inline-flex rounded-full bg-saffron px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-white">{slide.label}</p>
            <h2 className="display mt-4 max-w-3xl text-[clamp(1.9rem,3.8vw,3.25rem)] !leading-[1.04] text-white">
              <Link to={slide.link} className="after:absolute after:inset-0">
                {slide.title}
              </Link>
            </h2>
            <p className="mt-4 hidden max-w-2xl text-[17px] leading-relaxed text-white/80 sm:block">{slide.fact}</p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-eu-800 transition group-hover:gap-3">
              {slide.ctaText}
              <ArrowRight size={16} aria-hidden="true" />
            </p>
          </div>
        </article>

        <aside className="rounded-3xl border border-ink-200/70 bg-paper-2 p-5 lg:col-span-4" aria-labelledby="in-focus">
          <h2 id="in-focus" className="eyebrow px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
            In focus
          </h2>
          <ol className="mt-3 space-y-2">
            {heroSlides.map((s, idx) => {
              const active = idx === i;
              return (
                <li key={s.image}>
                  <button
                    type="button"
                    onClick={() => setI(idx)}
                    aria-current={active ? "true" : undefined}
                    className={`group relative grid w-full grid-cols-[88px_1fr] items-center gap-4 overflow-hidden rounded-2xl p-2.5 text-left transition ${
                      active ? "bg-white shadow-md ring-1 ring-ink-200/70" : "hover:bg-white/70"
                    }`}
                  >
                    <img src={s.image} alt="" className={`aspect-[4/3] w-full rounded-xl object-cover transition-opacity ${active ? "" : "opacity-75 group-hover:opacity-100"}`} loading="lazy" />
                    <span>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-500">{s.label}</span>
                      <span className={`mt-1 block font-display text-[19px] leading-snug transition-colors ${active ? "text-eu-700" : "text-ink group-hover:text-eu-700"}`}>
                        {s.title}
                      </span>
                    </span>
                    <span className="absolute inset-x-3 bottom-0 h-[3px] overflow-hidden rounded-full" aria-hidden="true">
                      {active &&
                        (paused ? (
                          <span className="absolute inset-0 bg-gradient-to-r from-saffron to-saffron-300" />
                        ) : (
                          <span key={i} className="slidebar absolute inset-y-0 left-0 bg-gradient-to-r from-saffron to-saffron-300" style={{ animationDuration: `${SLIDE_MS}ms` }} />
                        ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
    </section>
  );
}
