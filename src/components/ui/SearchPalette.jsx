import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchSite } from "../../content/siteIndex";

// Mounted only while open, so every opening starts with a fresh query and selection.
function Palette({ onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchSite(query), [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const go = (item) => {
    if (!item) return;
    onClose();
    navigate(item.path);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-start justify-center bg-ink/60 px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search the site"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-xl border border-ink bg-paper-3 shadow-2xl animate-fade-in" onKeyDown={onKeyDown}>
        <div className="flex items-center gap-3 border-b border-ink px-4">
          <span className="eyebrow">Search</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Trade, visas, consultants, funding…"
            className="h-14 flex-1 bg-transparent text-lg text-ink placeholder:text-ink-400 focus:outline-none"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <button onClick={onClose} className="font-mono text-[11px] uppercase tracking-wider text-ink-500 hover:text-ink">
            Esc
          </button>
        </div>

        <ul id="search-results" role="listbox" className="max-h-[50vh] overflow-y-auto py-1">
          {results.length === 0 && (
            <li className="px-4 py-6 text-sm text-ink-600">
              Nothing matches “{query}”. Try a broader word, or{" "}
              <button className="link-u" onClick={() => go({ path: "/contact-us" })}>
                ask us directly
              </button>
              .
            </li>
          )}
          {results.map((item, i) => (
            <li key={item.path} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => go(item)}
                className={`flex w-full items-baseline justify-between gap-4 px-4 py-3 text-left transition-colors ${
                  i === active ? "bg-ink text-paper" : "text-ink hover:bg-paper-2"
                }`}
              >
                <span className="text-[15px]">{item.title}</span>
                <span className={`eyebrow shrink-0 ${i === active ? "!text-saffron-300" : ""}`}>{item.group}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between border-t border-rule px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-ink-500">
          <span>↑ ↓ to move · Enter to open</span>
          <span>{results.length} results</span>
        </div>
      </div>
    </div>
  );
}

export default function SearchPalette({ open, onClose }) {
  return open ? <Palette onClose={onClose} /> : null;
}
