import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Building2, CalendarClock, Languages, Percent, ShieldCheck } from "lucide-react";
import { VAT_COUNTRIES } from "../../../components/consultants/vatCountries";
import { useFreeChecks } from "../../../utils/freeChecks";

const VAT_CODES = new Set(VAT_COUNTRIES.map(([code]) => code));
const enc = encodeURIComponent;

// "IE 6388047V", "ie6388047v" or an LEI, to the company lookup with the fields filled in.
function companyPath(value) {
  const s = value.replace(/[\s.-]/g, "").toUpperCase();
  if (!s) return "/tools/company-lookup";
  if (/^[A-Z0-9]{18}\d{2}$/.test(s)) return `/tools/company-lookup?lei=${s}`;
  const m = s.match(/^([A-Z]{2})([0-9A-Z+*]{2,14})$/);
  const country = m && (m[1] === "GR" ? "EL" : m[1]);
  if (country && VAT_CODES.has(country)) return `/tools/company-lookup?country=${country}&vat=${enc(m[2])}`;
  return `/tools/company-lookup?vat=${enc(s)}`;
}

const DUTY_DIRS = {
  eu: { label: "India → EU", hint: ["cotton T-shirts", "shrimps", "footwear", "6109"] },
  in: { label: "EU → India", hint: ["wine", "chocolate", "olive oil", "8703"] },
};

const ACTIONS = [
  {
    id: "duty",
    label: "Duty",
    icon: Percent,
    button: "See my duty",
    verb: "Try",
    hint: (dir) => DUTY_DIRS[dir].hint,
    go: (v, dir) => `/tools/fta-duty-lookup?${dir === "in" ? "dir=in&" : ""}${v ? `q=${enc(v)}` : ""}`.replace(/[?&]$/, ""),
  },
  {
    id: "funding",
    label: "EU funding",
    icon: CalendarClock,
    button: "Find calls",
    verb: "Try",
    hint: () => ["hydrogen", "artificial intelligence", "health", "culture"],
    go: (v) => (v ? `/misc/eu-funding-and-tenders?q=${enc(v)}` : "/misc/eu-funding-and-tenders"),
  },
  {
    id: "company",
    label: "Check a company",
    icon: Building2,
    button: "Check",
    verb: "Enter",
    hint: () => ["an EU VAT number, e.g. IE6388047V", "an LEI (20 characters)"],
    go: (v) => companyPath(v),
  },
  {
    id: "translate",
    label: "Translate",
    icon: Languages,
    button: "Translate",
    verb: "Paste",
    hint: () => ["English text, into 21 EU languages"],
    go: (v) => (v ? `/translate?text=${enc(v.slice(0, 1500))}` : "/translate"),
  },
  {
    id: "ebsi",
    label: "EBSI",
    icon: ShieldCheck,
    button: "Look up",
    verb: "Paste",
    hint: () => ["did:ebsi:…", "did:key:…"],
    go: (v) => (v ? `/tools/did-resolver?did=${enc(v)}` : "/tools/did-resolver"),
  },
];

const ID_ASKS = [
  ["Ask a doctor for their wallet ID", "doctor_id"],
  ["Ask an engineer for their wallet ID", "engineer_id"],
];

const DUTY_EXAMPLES = [
  ["T-shirts into the EU", "eu", "6109"],
  ["Shrimps into the EU", "eu", "shrimp"],
  ["Wine into India", "in", "wine"],
  ["Chocolate into India", "in", "1806"],
];

const FUNDING_EXAMPLES = ["Hydrogen", "Artificial intelligence", "Health", "Culture"];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

function FreeChecksMeter() {
  const { limit, remaining, renews } = useFreeChecks();
  return (
    <span className="flex items-center gap-2 text-[13px] text-ink-600">
      <span className="flex gap-0.5" aria-hidden="true">
        {Array.from({ length: limit }, (_, i) => (
          <span key={i} className={`h-2 w-4 rounded-full ${i < remaining ? "bg-verified" : "bg-ink-200"}`} />
        ))}
      </span>
      {remaining} of {limit} free checks this month · renews{" "}
      {renews.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })}
    </span>
  );
}

// One box for the five things visitors come to do. Whatever is typed goes straight into the tool.
export default function ActionBar() {
  const navigate = useNavigate();
  const [active, setActive] = useState("duty");
  const [dir, setDir] = useState("eu");
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduced = useReducedMotion();
  const tabs = useRef({});

  const action = ACTIONS.find((a) => a.id === active);
  const hints = action.hint(dir);
  const cycling = !value && !focused && !reduced && hints.length > 1;

  useEffect(() => {
    if (!cycling) return undefined;
    const id = setInterval(() => setTick((t) => t + 1), 2600);
    return () => clearInterval(id);
  }, [cycling]);

  const choose = (id, focus) => {
    setActive(id);
    setTick(0);
    if (focus) tabs.current[id]?.focus();
  };

  const onTabKey = (e) => {
    const i = ACTIONS.findIndex((a) => a.id === active);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    choose(ACTIONS[(i + step + ACTIONS.length) % ACTIONS.length].id, true);
  };

  const submit = (e) => {
    e.preventDefault();
    navigate(action.go(value.trim(), dir));
  };

  const Icon = action.icon;
  const hint = hints[tick % hints.length];
  const placeholder = action.verb === "Try" ? `Try “${hint}”` : `${action.verb} ${hint}`;

  return (
    <div className="relative mt-8 max-w-xl">
      <div aria-hidden="true" className="animate-glow pointer-events-none absolute -inset-1.5 rounded-[2.1rem] bg-brand opacity-40 blur-xl" />
      <div className="relative rounded-[1.9rem] bg-white p-2 shadow-2xl ring-1 ring-ink-200/80">
        <div role="tablist" aria-label="What do you want to do?" className="scrollbar-hide flex gap-1 overflow-x-auto p-1" onKeyDown={onTabKey}>
          {ACTIONS.map((a) => {
            const TabIcon = a.icon;
            const on = a.id === active;
            return (
              <button
                key={a.id}
                ref={(el) => (tabs.current[a.id] = el)}
                type="button"
                role="tab"
                id={`act-tab-${a.id}`}
                aria-selected={on}
                aria-controls="act-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => choose(a.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
                  on ? "bg-ink text-white shadow-md" : "text-ink-600 hover:bg-ink-50 hover:text-ink"
                }`}
              >
                <TabIcon size={15} aria-hidden="true" />
                {a.label}
              </button>
            );
          })}
        </div>

        <form id="act-panel" role="tabpanel" aria-labelledby={`act-tab-${active}`} onSubmit={submit} className="p-1">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative block flex-1">
              <span className="sr-only">{action.label}</span>
              <Icon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-eu-600" aria-hidden="true" />
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={placeholder}
                className="h-14 w-full rounded-2xl border border-transparent bg-ink-50 pl-12 pr-4 text-[17px] text-ink placeholder:text-ink-400 transition focus:border-eu-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-eu-100"
                autoComplete="off"
                spellCheck={active === "translate"}
                maxLength={active === "translate" ? 1500 : 200}
              />
            </label>
            <button type="submit" className="btn-saffron h-14 !rounded-2xl !px-6 !text-[16px]">
              {action.button}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-h-[2.75rem] flex-wrap items-center gap-2 px-1 pt-2.5">
            {active === "duty" && (
              <>
                <span role="group" aria-label="Direction" className="flex rounded-full bg-ink-50 p-0.5 ring-1 ring-ink-200">
                  {Object.entries(DUTY_DIRS).map(([id, d]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={dir === id}
                      onClick={() => setDir(id)}
                      className={`rounded-full px-3 py-1 text-[12px] font-semibold transition ${dir === id ? "bg-white text-ink shadow-sm" : "text-ink-500 hover:text-ink"}`}
                    >
                      {d.label}
                    </button>
                  ))}
                </span>
                {DUTY_EXAMPLES.filter(([, d]) => d === dir).map(([label, d, q]) => (
                  <Link key={label} to={ACTIONS[0].go(q, d)} className="chip-soft hover:border-eu-200 hover:bg-eu-50 hover:text-eu-700">
                    {label}
                  </Link>
                ))}
              </>
            )}
            {active === "funding" &&
              FUNDING_EXAMPLES.map((label) => (
                <Link key={label} to={ACTIONS[1].go(label.toLowerCase())} className="chip-soft hover:border-eu-200 hover:bg-eu-50 hover:text-eu-700">
                  {label}
                </Link>
              ))}
            {active === "company" && <FreeChecksMeter />}
            {active === "translate" && <span className="text-[13px] text-ink-600">The European Commission’s eTranslation service. No account needed.</span>}
            {active === "ebsi" && (
              <>
                {ID_ASKS.map(([label, type]) => (
                  <Link key={type} to={`/tools/id-request?type=${type}`} className="chip-soft hover:border-eu-200 hover:bg-eu-50 hover:text-eu-700">
                    {label}
                  </Link>
                ))}
                <span className="text-[13px] text-ink-600">
                  or{" "}
                  <Link to="/tools/credential-check" className="font-semibold text-eu-700 hover:text-eu-800">
                    check a digital credential
                  </Link>
                </span>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
