import { useState, useEffect, useRef, useCallback } from "react";
import { partnershipTimeline } from "../../../../content/framework-and-policy/partnership-timeline/partnershipTimeline";
import { ChevronRight, Calendar, Users, Briefcase, Building2, GraduationCap } from "lucide-react";

// ─── Intersection Observer Hook ─────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Category Palette (Orange/Blue Theme) ───────────────────────────
const catStyle = {
  Diplomacy:    { dot: "#f97316", bg: "rgba(249,115,22,0.08)", ring: "rgba(249,115,22,0.25)" },
  Policy:       { dot: "#f59e0b", bg: "rgba(245,158,11,0.08)", ring: "rgba(245,158,11,0.25)" },
  Trade:        { dot: "#f97316", bg: "rgba(249,115,22,0.08)", ring: "rgba(249,115,22,0.25)" },
  Talent:       { dot: "#3b82f6", bg: "rgba(59,130,246,0.08)", ring: "rgba(59,130,246,0.25)" },
  Strategy:     { dot: "#f97316", bg: "rgba(249,115,22,0.08)", ring: "rgba(249,115,22,0.25)" },
  Infrastructure:{ dot: "#f59e0b", bg: "rgba(245,158,11,0.08)", ring: "rgba(245,158,11,0.25)" },
  Technology:   { dot: "#3b82f6", bg: "rgba(59,130,246,0.08)", ring: "rgba(59,130,246,0.25)" },
  Regulation:   { dot: "#f97316", bg: "rgba(249,115,22,0.08)", ring: "rgba(249,115,22,0.25)" },
  Innovation:   { dot: "#f59e0b", bg: "rgba(245,158,11,0.08)", ring: "rgba(245,158,11,0.25)" },
  Ecosystem:    { dot: "#3b82f6", bg: "rgba(59,130,246,0.08)", ring: "rgba(59,130,246,0.25)" },
  Execution:    { dot: "#f97316", bg: "rgba(249,115,22,0.08)", ring: "rgba(249,115,22,0.25)" },
};

// ─── Event Card ─────────────────────────────────────────────────────
function EventCard({ event, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  const s = catStyle[event.category] || catStyle.Strategy;
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "translateY(0) rotate(0deg)"
          : `translateY(40px) rotate(${isEven ? "-0.5" : "0.5"}deg)`,
        transition: `all 0.6s ease-out ${index * 0.05}s`,
      }}
    >
      <div
        className="group relative cursor-pointer bg-white rounded-xl border transition-all duration-300 hover:shadow-lg"
        style={{
          borderColor: hovered ? s.ring : "#e5e7eb",
          boxShadow: hovered ? `0 8px 25px -8px ${s.dot}20` : "none",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="p-6">
          {/* Top row: year + category */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-wider text-gray-500 block mb-1">
                {event.date}
              </span>
              <span
                className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border transition-all"
                style={{
                  color: hovered ? s.dot : "#6b7280",
                  borderColor: hovered ? s.ring : "#e5e7eb",
                  backgroundColor: hovered ? s.bg : "transparent",
                }}
              >
                {event.category}
              </span>
            </div>
            <span
              className="text-4xl md:text-5xl font-bold transition-colors"
              style={{
                fontFamily: "'Instrument Serif', serif",
                color: hovered ? `${s.dot}40` : "#9ca3af",
              }}
            >
              {event.year}
            </span>
          </div>

          {/* Title - DARK */}
          <h3
            className="text-xl md:text-2xl font-semibold mb-2 transition-colors text-gray-800"
            style={{
              fontFamily: "'Instrument Serif', serif",
              color: hovered ? s.dot : "#1f2937",
            }}
          >
            {event.title}
          </h3>

          {/* Summary - DARKER */}
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            {event.summary}
          </p>

          {/* Stats row */}
          <div className="flex gap-4 mb-4">
            {event.stats.map((stat, i) => (
              <div key={i}>
                <div
                  className="text-xl font-bold transition-colors text-blue-700"
                  style={{ color: hovered ? s.dot : "#2563eb" }}
                >
                  {stat.val}
                </div>
                <div className="text-[9px] font-mono uppercase text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tags - DARK */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {event.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[8px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-gray-700"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Audience dots */}
          <div className="flex items-center gap-1.5 pt-3 border-t border-gray-100">
            <span className="text-[8px] font-mono text-gray-600 uppercase tracking-wider">
              Tracks:
            </span>
            {event.audience.map((a) => (
              <span
                key={a}
                className="w-1.5 h-1.5 rounded-full transition-all"
                style={{
                  background: a === "policy" ? "#f97316" : a === "business" ? "#f59e0b" : "#3b82f6",
                  boxShadow: hovered ? `0 0 6px ${a === "policy" ? "#f97316" : a === "business" ? "#f59e0b" : "#3b82f6"}50` : "none",
                }}
                title={a}
              />
            ))}
          </div>

          {/* Detail badge - DARK */}
          <div className="mt-3 text-[8px] font-mono text-gray-500">
            {event.detail}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Horizontal Era Bar ─────────────────────────────────────────────
function EraBar({ eras, activeEra, onEraClick }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      <button
        onClick={() => onEraClick("all")}
        className={`text-[10px] font-mono uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
          activeEra === "all"
            ? "bg-orange-500 text-white border-orange-500"
            : "bg-white text-gray-700 border-gray-200 hover:border-orange-300 hover:text-orange-600"
        }`}
      >
        All Eras
      </button>
      {eras.map((era) => (
        <button
          key={era.id}
          onClick={() => onEraClick(era.id)}
          className={`text-[10px] font-mono uppercase tracking-wider px-4 py-2 rounded-full border transition-all flex items-center gap-2 ${
            activeEra === era.id
              ? "border-orange-500 bg-orange-50 text-orange-600"
              : "border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:text-orange-600"
          }`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: era.color }}
          />
          {era.label}
          <span className="text-gray-500 text-[8px]">{era.range}</span>
        </button>
      ))}
    </div>
  );
}

// ─── Audience Filter ────────────────────────────────────────────────
function AudienceFilter({ tracks, activeAudience, onAudienceClick }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <button
        onClick={() => onAudienceClick("all")}
        className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all ${
          activeAudience === "all"
            ? "bg-orange-500 text-white border-orange-500"
            : "bg-white text-gray-700 border-gray-200 hover:border-orange-300 hover:text-orange-600"
        }`}
      >
        All Audiences
      </button>
      {tracks.map((t) => (
        <button
          key={t.id}
          onClick={() => onAudienceClick(t.id)}
          className={`text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all flex items-center gap-1.5 ${
            activeAudience === t.id
              ? "border-orange-500 bg-orange-50 text-orange-600"
              : "border-gray-200 bg-white text-gray-700 hover:border-orange-300 hover:text-orange-600"
          }`}
        >
          <span>{t.icon}</span>
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────
export default function PartnershipTimeline() {
  const { kicker, title, subtitle, description, eras, events, audienceTracks } = partnershipTimeline;
  const [headerRef, headerInView] = useInView();
  const [activeEra, setActiveEra] = useState("all");
  const [activeAudience, setActiveAudience] = useState("all");

  const filtered = events.filter((e) => {
    const eraMatch = activeEra === "all" || e.era === activeEra;
    const audMatch = activeAudience === "all" || e.audience.includes(activeAudience);
    return eraMatch && audMatch;
  });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div
          ref={headerRef}
          className="text-center mb-12"
          style={{
            opacity: headerInView ? 1 : 0,
            transform: headerInView ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s ease-out",
          }}
        >
          <span className="text-xs font-mono uppercase tracking-wider text-orange-500">
            {kicker}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
            {title}
            <span className="block text-orange-500">Timeline</span>
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            {subtitle}
          </p>
          <p className="text-gray-600 text-sm max-w-md mx-auto mt-4">
            {description}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-px bg-orange-400" />
            <span className="text-[9px] font-mono text-gray-600 uppercase tracking-wider">
              Filter by Era
            </span>
          </div>
          <EraBar eras={eras} activeEra={activeEra} onEraClick={setActiveEra} />

          <div className="flex items-center gap-2 mb-3 mt-6">
            <span className="w-6 h-px bg-orange-400" />
            <span className="text-[9px] font-mono text-gray-600 uppercase tracking-wider">
              Filter by Audience
            </span>
          </div>
          <AudienceFilter
            tracks={audienceTracks}
            activeAudience={activeAudience}
            onAudienceClick={setActiveAudience}
          />
        </div>

        {/* Event Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-sm">
              No events match this combination. Try adjusting your filters.
            </p>
          </div>
        )}

        {/* Audience Legend */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-px bg-orange-400" />
            <span className="text-[9px] font-mono text-gray-600 uppercase tracking-wider">
              Audience Tracks
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {audienceTracks.map((track) => (
              <div key={track.id} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{track.icon}</span>
                  <h4 className="text-sm font-semibold text-gray-800">
                    {track.label}
                  </h4>
                </div>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {track.description}
                </p>
                <div className="flex gap-1 mt-3">
                  {events
                    .filter((e) => e.audience.includes(track.id))
                    .slice(0, 8)
                    .map((e) => (
                      <span
                        key={e.id}
                        className="w-1 h-1 rounded-full"
                        style={{ background: track.color === "#f97316" ? "#f97316" : "#3b82f6" }}
                        title={e.title}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 flex justify-center items-center gap-4 border-t border-gray-200">
          <span className="w-8 h-px bg-orange-400" />
          <span className="text-[9px] font-mono text-gray-500 tracking-wider">
            2000 — 2026 — ∞
          </span>
          <span className="w-8 h-px bg-blue-400" />
        </div>

      </div>
    </section>
  );
}