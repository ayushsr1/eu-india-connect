import { useState } from "react";
import { tradeBodies } from "../../../../content/trade-and-economy/eu-india-trade/marketEntry";
import { ExternalLink, MapPin, Building2, Search } from "lucide-react";

const TYPE_FILTERS = ["All", "Bilateral Chamber", "Trade Promotion", "Investment Agency", "EU Advocacy"];

const COLOR_BADGE = {
  slate:  "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
  blue:   "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  amber:  "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  red:    "bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",
  indigo: "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
  orange: "bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
  purple: "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
};

const COLOR_ACCENT = {
  slate:  "bg-slate-700",
  blue:   "bg-blue-600",
  amber:  "bg-amber-500",
  red:    "bg-red-600",
  indigo: "bg-indigo-600",
  orange: "bg-orange-500",
  purple: "bg-purple-600",
};

const COLOR_HIGHLIGHT = {
  slate:  "border-slate-400 bg-slate-50 dark:bg-slate-900/40",
  blue:   "border-blue-400 bg-blue-50 dark:bg-blue-950/20",
  amber:  "border-amber-400 bg-amber-50 dark:bg-amber-950/20",
  red:    "border-red-400 bg-red-50 dark:bg-red-950/20",
  indigo: "border-indigo-400 bg-indigo-50 dark:bg-indigo-950/20",
  orange: "border-orange-400 bg-orange-50 dark:bg-orange-950/20",
  purple: "border-purple-400 bg-purple-50 dark:bg-purple-950/20",
};

export default function TradeBodiesDirectory() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const filtered = tradeBodies.filter((b) => {
    const matchType = activeFilter === "All" || b.type === activeFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.country.toLowerCase().includes(q) ||
      b.focus.some((f) => f.toLowerCase().includes(q)) ||
      b.hq.toLowerCase().includes(q);
    return matchType && matchSearch;
  });

  return (
    <div className="w-full text-slate-900 dark:text-white">

      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-mono font-bold uppercase tracking-widest text-orange-500">
          Who Can Help You
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-3 mb-4 tracking-tight">
          European Chambers &{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-orange-500">
            Trade Bodies in India
          </span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-base md:text-lg font-medium">
          These are the real organisations that connect European and Indian businesses — from market entry
          advisory and B2B matchmaking to regulatory support and investment facilitation.
        </p>
      </div>

      {/* Search + Filters */}
      <div className="max-w-4xl mx-auto mb-10 flex flex-col sm:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by country, sector, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>

        {/* Type Filters */}
        <div className="flex flex-wrap gap-2 justify-center">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                activeFilter === f
                  ? "bg-blue-600 text-white border-transparent shadow-md"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:border-blue-400 hover:text-blue-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="max-w-6xl mx-auto mb-6">
        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
          Showing {filtered.length} of {tradeBodies.length} organisations
        </span>
      </div>

      {/* Directory Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <div className="md:col-span-2 text-center py-16 text-slate-400 dark:text-slate-500 text-sm font-medium">
            No organisations match your search. Try a different keyword.
          </div>
        ) : (
          filtered.map((body) => {
            const isOpen = expanded === body.id;
            return (
              <div
                key={body.id}
                className={`bg-white dark:bg-slate-900 rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-slate-300 dark:border-slate-600 shadow-xl"
                    : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md"
                }`}
              >
                {/* Card Header */}
                <button
                  onClick={() => setExpanded(isOpen ? null : body.id)}
                  className="w-full text-left p-6 flex items-start gap-4 cursor-pointer group"
                >
                  {/* Flag + Accent Bar */}
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <span className="text-3xl leading-none">{body.flag}</span>
                    <div className={`w-1 h-8 rounded-full ${COLOR_ACCENT[body.color]}`} />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1.5">
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${COLOR_BADGE[body.color]}`}>
                        {body.type}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                        {body.country}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
                      {body.name}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                      {body.fullName}
                    </p>

                    {/* HQ + Offices */}
                    <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin size={11} className="shrink-0" />
                      <span>HQ: <strong className="text-slate-700 dark:text-slate-300">{body.hq}</strong></span>
                      {body.offices.length > 0 && body.offices[0] !== body.hq && (
                        <span className="text-slate-400 dark:text-slate-600">
                          · also in {body.offices.slice(0, 3).join(", ")}
                          {body.offices.length > 3 && ` +${body.offices.length - 3} more`}
                        </span>
                      )}
                    </div>

                    {/* Focus Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {body.focus.slice(0, 3).map((f) => (
                        <span key={f} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          {f}
                        </span>
                      ))}
                      {body.focus.length > 3 && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-500">
                          +{body.focus.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded Panel */}
                <div className={`transition-all duration-300 ease-in-out ${isOpen ? "max-h-[600px] overflow-visible" : "max-h-0 overflow-hidden"}`}>
                  <div className="px-6 pb-6 pt-0 border-t border-slate-100 dark:border-slate-800 space-y-4">

                    {/* Description */}
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium pt-4">
                      {body.description}
                    </p>

                    {/* Highlight Strip */}
                    <div className={`border-l-4 pl-4 py-2 rounded-r-xl text-sm font-semibold text-slate-700 dark:text-slate-300 ${COLOR_HIGHLIGHT[body.color]}`}>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-0.5">
                        Key Corridor
                      </span>
                      {body.highlight}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                        <Building2 size={12} />
                        <span>{body.offices.join(" · ")}</span>
                      </div>
                      <a
                        href={body.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all hover:opacity-90 hover:shadow-md ${COLOR_ACCENT[body.color]}`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        Visit Website
                        <ExternalLink size={12} />
                      </a>
                    </div>

                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* Footer Note */}
      <div className="max-w-6xl mx-auto mt-8 text-center">
        <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
          * Chamber coverage and office locations verified from official websites as of 2026. Contact individual organisations for current membership and event schedules.
        </p>
      </div>

    </div>
  );
}
