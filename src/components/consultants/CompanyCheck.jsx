import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiJson } from "../../utils/api";
import { useMembership, FREE_CHECKS } from "../../utils/membership";
import { rememberAllowance } from "../../utils/freeChecks";
import { VAT_COUNTRIES } from "./vatCountries";

const VIES_COPY = {
  valid: { tone: "ok", label: "VAT number is valid", note: "Registered in the EU VAT Information Exchange System." },
  invalid: { tone: "bad", label: "VAT number not found", note: "VIES has no active registration for this number." },
  unavailable: { tone: "warn", label: "Register did not answer", note: "The member state's database is down. This is not a negative result; try again shortly." },
};

const GLEIF_COPY = {
  active: { tone: "ok", label: "Legal entity is active", note: "LEI is issued and the entity is active in the GLEIF register." },
  inactive: { tone: "warn", label: "LEI found but not active", note: "The record exists but is lapsed or the entity is no longer active." },
  not_found: { tone: "bad", label: "LEI not found", note: "No such identifier exists in the GLEIF register." },
  unavailable: { tone: "warn", label: "Register did not answer", note: "GLEIF did not answer. Try again shortly." },
};

const SOURCES = [
  { key: "vies", name: "EU VIES · VAT register", copy: VIES_COPY, asks: "Does this VAT number exist?" },
  { key: "gleif", name: "GLEIF · legal entity register", copy: GLEIF_COPY, asks: "Is this legal entity active?" },
  { key: "ebsi", name: "EBSI · verifiable credentials", fixed: { tone: "member", label: "In Member Space", note: "Members verify EU-issued credentials there." } },
  { key: "digilocker", name: "DigiLocker · Government of India", fixed: { tone: "soon", label: "Opening soon", note: "Identity and documents for Indian residents. Access approved; integration in progress." } },
];

const ROW_TONE = {
  ok: "border-verified bg-verified-soft",
  bad: "border-saffron-700 bg-saffron-50",
  warn: "border-dashed border-ink-400 bg-paper-2",
  idle: "border-rule bg-paper-3",
  loading: "border-ink-300 bg-paper-3",
  skipped: "border-rule bg-paper-3",
  member: "border-rule bg-paper-3",
  soon: "border-dashed border-rule bg-paper-3",
};

const SEG_TONE = {
  ok: "bg-verified",
  bad: "bg-saffron-600",
  warn: "bg-ink-400",
};

function Glyph({ tone }) {
  const base = "flex h-6 w-6 shrink-0 items-center justify-center font-mono text-xs";
  if (tone === "ok") return <span className={`${base} bg-verified text-white`} aria-hidden="true">✓</span>;
  if (tone === "bad") return <span className={`${base} bg-saffron-700 text-white`} aria-hidden="true">✕</span>;
  if (tone === "warn") return <span className={`${base} border border-dashed border-ink-500 text-ink-600`} aria-hidden="true">?</span>;
  if (tone === "loading") return <span className={`${base} border border-ink-400`} aria-hidden="true"><span className="h-2 w-2 animate-ping bg-ink-500" /></span>;
  return <span className={`${base} border border-rule text-ink-400`} aria-hidden="true">·</span>;
}

export default function CompanyCheck({ defaultCountry = "NL", defaultVat = "", defaultLei = "", autoRun = false, className = "" }) {
  const [country, setCountry] = useState(defaultCountry);
  const [vat, setVat] = useState(defaultVat);
  const [lei, setLei] = useState(defaultLei);
  const [state, setState] = useState({ phase: "idle", data: null, error: "" });
  // How many register answers have been revealed so far; they land one after another.
  const [revealed, setRevealed] = useState(0);
  const [lastQuery, setLastQuery] = useState(null);
  const [record, setRecord] = useState({ phase: "idle", path: "", error: "" });
  const membership = useMembership();

  const { phase, data, error } = state;

  useEffect(() => {
    if (phase !== "done") return undefined;
    const timers = [1, 2].map((n) => setTimeout(() => setRevealed(n), 450 * n));
    return () => timers.forEach(clearTimeout);
  }, [phase, data]);

  const run = async (e) => {
    e?.preventDefault();
    if (!vat.trim() && !lei.trim()) {
      setState({ phase: "error", data: null, error: "Enter a VAT number, an LEI, or both." });
      return;
    }

    setRevealed(0);
    setRecord({ phase: "idle", path: "", error: "" });
    setState({ phase: "loading", data: null, error: "" });
    const params = new URLSearchParams();
    if (vat.trim()) {
      params.set("country", country);
      params.set("vat", vat.trim());
    }
    if (lei.trim()) params.set("lei", lei.trim());

    try {
      const json = await apiJson(`/api/company-check?${params}`, { auth: true });
      rememberAllowance(json.allowance);
      setLastQuery({ country, vat: vat.trim(), lei: lei.trim() });
      setState({ phase: "done", data: json, error: "" });
    } catch (err) {
      rememberAllowance(err.data?.allowance);
      setState({ phase: err.status === 402 ? "spent" : "error", data: err.data ?? null, error: err.message || "The check could not be completed." });
    }
  };

  // Arriving with a number already entered (from the homepage), the check runs once by itself.
  const autoRan = useRef(false);
  useEffect(() => {
    if (!autoRun || autoRan.current) return;
    autoRan.current = true;
    run();
  });

  const asked = { vies: Boolean(vat.trim()), gleif: Boolean(lei.trim()) };

  // The resolved state of one source row.
  const rowFor = (src, idx) => {
    if (src.fixed) return { ...src.fixed, key: src.key };
    if (phase === "idle" || phase === "error" || phase === "spent") return { tone: "idle", label: "Not checked yet", note: src.asks };
    if (phase === "loading") {
      return asked[src.key]
        ? { tone: "loading", label: "Asking the register…", note: src.asks }
        : { tone: "skipped", label: "Not asked", note: "Nothing entered for this register." };
    }
    const result = data?.[src.key];
    if (!result) return { tone: "skipped", label: "Not asked", note: "Nothing entered for this register." };
    if (idx >= revealed) return { tone: "loading", label: "Asking the register…", note: src.asks };
    return src.copy[result.status] ?? src.copy.unavailable;
  };

  const rows = SOURCES.map((src, idx) => ({ src, row: rowFor(src, idx) }));
  const registerRows = rows.slice(0, 2).filter(({ src }) => (phase === "done" ? data?.[src.key] : asked[src.key]));
  const settled = registerRows.filter(({ row }) => row.tone !== "loading");
  const down = settled.filter(({ src }) => data?.[src.key]?.status === "unavailable").length;
  const answered = settled.length - down;
  const confirmed = settled.filter(({ row }) => row.tone === "ok").length;

  const names = [];
  if (revealed >= 1 && data?.vies?.name) names.push(data.vies.name);
  if (revealed >= 2 && data?.gleif?.legalName) names.push(data.gleif.legalName);
  const finished = phase === "done" && revealed >= 2;
  const title = names[0] ?? (finished ? (down > 0 ? "Could not be looked up" : "No name on record") : "No company entered");

  let verdict = "Nothing looked up yet";
  if (settled.length > 0) {
    verdict = answered > 0
      ? `Found in ${confirmed} of ${answered} ${answered === 1 ? "register" : "registers"} that answered`
      : "No register answered";
    if (down > 0 && answered > 0) verdict += ` · ${down} did not answer`;
  }

  const createRecord = async () => {
    setRecord({ phase: "loading", path: "", error: "" });
    try {
      const body = { ...(lastQuery.vat ? { country: lastQuery.country, vat: lastQuery.vat } : {}), ...(lastQuery.lei ? { lei: lastQuery.lei } : {}) };
      const res = await apiJson("/api/attest/company", { method: "POST", body, auth: true });
      setRecord({ phase: "done", path: res.path, error: "" });
    } catch (err) {
      setRecord({ phase: "error", path: "", error: err.status === 401 ? "Your session has expired. Sign in again." : err.message });
    }
  };

  return (
    <div className={className}>
      <form onSubmit={run} className="grid gap-3 sm:grid-cols-[9rem_1fr]">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Country</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="field">
            {VAT_COUNTRIES.map(([code, name]) => (
              <option key={code} value={code}>
                {name} ({code})
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">EU VAT number</span>
          <input value={vat} onChange={(e) => setVat(e.target.value)} placeholder="e.g. 6388047V" className="field" autoComplete="off" />
        </label>
        <label className="block sm:col-span-2">
          <span className="eyebrow mb-1.5 block">LEI (optional, 20 characters)</span>
          <input value={lei} onChange={(e) => setLei(e.target.value)} placeholder="e.g. 724500Y6DUVHQD6OXN27" className="field font-mono" autoComplete="off" maxLength={20} />
        </label>
        <div className="sm:col-span-2">
          <button type="submit" disabled={phase === "loading"} className="btn-ink w-full sm:w-auto disabled:opacity-60">
            {phase === "loading" ? "Looking up…" : "Look up"}
          </button>
        </div>
      </form>

      <p className="mt-4 text-sm text-saffron-800" role="alert">{phase === "error" ? error : ""}</p>
      {phase === "spent" && (
        <p className="mb-2 border-l-2 border-saffron pl-3 text-[15px] text-ink" role="alert">
          {error} Members check without limit and can save signed records.{" "}
          <Link to="/membership-plans" className="link-u">Start your free month</Link>
        </p>
      )}

      <section className="mt-2 border border-ink bg-paper-3" aria-label="Register results" aria-live="polite">
        <div className="flex items-center justify-between border-b border-ink px-4 py-2.5">
          <span className="eyebrow !text-ink">Register results</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
            {phase === "done" && revealed >= 2 ? "Looked up just now" : "Live registers"}
          </span>
        </div>

        <div className="px-4 pb-4 pt-5">
          <p
            className={`display text-[30px] leading-tight transition-colors duration-500 ${names[0] ? "text-ink" : "text-ink-400"}`}
          >
            {title}
          </p>
          {names[1] && names[1].toLowerCase() !== names[0]?.toLowerCase() && (
            <p className="mt-1 text-[13px] text-ink-600">Legal entity record: {names[1]}</p>
          )}

          {data?.vies?.address && revealed >= 1 && (
            <p className="mt-1 text-[13px] text-ink-600">
              {typeof data.vies.address === 'string' 
                ? data.vies.address 
                : typeof data.vies.address === 'object' 
                  ? Object.values(data.vies.address).filter(Boolean).join(', ')
                  : ''}
            </p>
          )}

          <div className="mt-5">
            <div className="grid grid-cols-4 gap-1" aria-hidden="true">
              {rows.map(({ src, row }) => (
                <span key={src.key} className={`h-1.5 transition-colors duration-500 ${SEG_TONE[row.tone] ?? "bg-rule"}`} />
              ))}
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-ink-600">
              {verdict}
            </p>
          </div>
        </div>

        <ul className="border-t border-ink">
          {rows.map(({ src, row }) => (
            <li key={src.key} className={`flex items-start gap-3 border-b border-l-4 px-4 py-3 last:border-b-0 transition-colors duration-500 ${ROW_TONE[row.tone]}`}>
              <Glyph tone={row.tone} />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-600">{src.name}</p>
                <p className="mt-0.5 text-[15px] font-medium text-ink">{row.label}</p>
                <p className="text-[13px] text-ink-700">{row.note}</p>
                {src.key === "ebsi" && (
                  <Link to="/auth?mode=signup" className="link-u mt-1 inline-block text-[13px]">Join to verify credentials</Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {finished && down === 0 && lastQuery && (
        <div className="mt-4 border-t border-rule pt-4">
          {record.phase === "done" ? (
            <p className="text-[15px] text-ink">
              Signed record created.{" "}
              <Link to={record.path} className="link-u">Open and share it</Link>
            </p>
          ) : membership.isMember ? (
            <>
              <button type="button" onClick={createRecord} disabled={record.phase === "loading"} className="btn-line disabled:opacity-60">
                {record.phase === "loading" ? "Signing…" : "Create a signed record"}
              </button>
              <p className="meta mt-2">The registers are asked again and their answers signed by EU–India Connect, with a link anyone can verify.</p>
            </>
          ) : (
            <p className="meta">
              Members can save a signed record of this result, with a link anyone can verify.{" "}
              {membership.signedIn ? (
                <Link to="/membership-plans" className="link-u">Renew membership</Link>
              ) : (
                <>
                  <Link to="/membership-plans" className="link-u">Start your free month</Link> or <Link to="/auth?mode=login" className="link-u">sign in</Link>
                </>
              )}
            </p>
          )}
          {record.phase === "error" && <p className="mt-2 text-sm text-saffron-800" role="alert">{record.error}</p>}
        </div>
      )}

      <p className="mt-3 text-xs text-ink-500">
        {data?.allowance
          ? `${data.allowance.remaining} of ${data.allowance.limit} free checks left this month. `
          : !membership.isMember && phase === "idle"
            ? `${FREE_CHECKS} free checks a month; members check without limit. `
            : ""}
        A valid registration shows a company exists. It does not vouch for how it behaves.
      </p>
    </div>
  );
}
