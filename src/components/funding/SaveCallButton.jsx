import { Bookmark } from "lucide-react";
import { useSavedCalls } from "../../utils/savedCalls";

// Keeps a call on this device. The saved list follows the visitor around the site.
export default function SaveCallButton({ call, className = "" }) {
  const { has, toggle } = useSavedCalls();
  const saved = has(call);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(call);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Saved: ${call.title}. Remove from saved calls` : `Save ${call.title}`}
      title={saved ? "Saved" : "Save this call"}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition active:scale-90 ${
        saved ? "bg-saffron text-white shadow-glow" : "bg-ink-50 text-ink-500 ring-1 ring-ink-200 hover:bg-saffron-50 hover:text-saffron-700 hover:ring-saffron-200"
      } ${className}`}
    >
      <Bookmark size={16} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
