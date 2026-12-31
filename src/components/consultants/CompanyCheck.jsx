import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiJson } from "../../utils/api";
import { useMembership, FREE_CHECKS } from "../../utils/membership";
import { rememberAllowance } from "../../utils/freeChecks";
import { useIndiaRegisters, GST_SEARCH_URL, IEC_SEARCH_URL } from "../../utils/indiaRegisters";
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

const shortDate = (iso) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : "";

const GSTN_COPY = {
  active: { tone: "ok", label: "GST registration is active", note: "Registered for GST with the Government of India." },
  inactive: {
    tone: "bad",
    label: "GST registration is not active",
    note: (r) => `The register lists it as ${(r.registerStatus || "inactive").toLowerCase()}${r.cancelledOn ? ` since ${shortDate(r.cancelledOn)}` : ""}.`,
  },
  not_found: { tone: "bad", label: "GSTIN not found", note: "The GST register has no taxpayer with this number." },
  unavailable: { tone: "warn", label: "Register did not answer", note: "GSTN did not answer. This is not a negative result; try again shortly." },
  not_connected: { tone: "warn", label: "Not connected here yet", note: "Look the number up on the GST portal meanwhile.", link: { href: GST_SEARCH_URL, label: "GST taxpayer search" } },
};

const DGFT_COPY = {
  active: { tone: "ok", label: "Importer-exporter code is valid", note: "Registered with DGFT to import and export goods." },
  flagged: {
    tone: "warn",
    label: "IEC found, status flagged",
    note: (r) => `DGFT reports status code ${r.statusCode ?? "unknown"}. Confirm it with DGFT before trading.`,
    link: { href: IEC_SEARCH_URL, label: "DGFT IEC lookup" },
  },
  not_found: { tone: "bad", label: "IEC not found", note: "DGFT has no importer-exporter with this code." },
  unavailable: { tone: "warn", label: "Register did not answer", note: "DGFT did not answer. This is not a negative result; try again shortly." },
  not_connected: { tone: "warn", label: "Not connected here yet", note: "Look the code up on the DGFT site meanwhile.", link: { href: IEC_SEARCH_URL, label: "DGFT IEC lookup" } },
};

const SOURCES = {
  eu: [
    { key: "vies", name: "EU VIES · VAT register", copy: VIES_COPY, asks: "Does this VAT number exist?", nameOf: (d) => d.name, place: (d) => d.address },
    { key: "gleif", name: "GLEIF · legal entity register", copy: GLEIF_COPY, asks: "Is this legal entity active?", nameOf: (d) => d.legalName, record: "Legal entity record" },
    { key: "ebsi", name: "EBSI · verifiable credentials", fixed: { tone: "member", label: "In Member Space", note: "Members verify EU-issued credentials there." } },
  ],
  in: [
    { key: "gstn", name: "GSTN · GST taxpayer register", copy: GSTN_COPY, asks: "Is this GSTIN registered and active?", nameOf: (d) => d.legalName, place: (d) => d.place },
    { key: "dgft", name: "DGFT · importer-exporter register", copy: DGFT_COPY, asks: "May this company import and export?", nameOf: (d) => d.legalName, place: (d) => d.place, record: "Importer-exporter record" },
  ],
};

const MARKETS = [
  ["eu", "EU company"],
  ["in", "Indian company"],
];

const OUTAGE = new Set(["unavailable", "not_connected"]);

const ROW_TONE = {
  ok: "border-verified bg-verified-soft",
  bad: "border-saffron-700 bg-saffron-50",
  warn: "border-dashed border-ink-400 bg-paper-2",
  idle: "border-rule bg-paper-3",
  loading: "border-ink-300 bg-paper-3",
  skipped: "border-rule bg-paper-3",
  member: "border-rule bg-paper-3",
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

export default function CompanyCheck({ defaultCountry = "NL", defaultVat = "", defaultLei = "", defaultGstin = "", defaultIec = "", autoRun = false, className = "" }) {
  const [market, setMarket] = useState(defaultGstin || defaultIec ? "in" : "eu");
  const [country, setCountry] = useState(defaultCountry);
  const [vat, setVat] = useState(defaultVat);
  const [lei, setLei] = useState(defaultLei);
  const [gstin, setGstin] = useState(defaultGstin);
  const [iec, setIec] = useState(defaultIec);
  const [state, setState] = useState({ phase: "idle", data: null, error: "" });
  // How many register answers have been revealed so far; they land one after another.
  const [revealed, setRevealed] = useState(0);
  const [lastQuery, setLastQuery] = useState(null);
  const [record, setRecord] = useState({ phase: "idle", path: "", error: "" });
  const membership = useMembership();
  const indiaConnected = useIndiaRegisters();

  const { phase, data, error } = state;
  const sources = SOURCES[market];

  useEffect(() => {
    if (phase !== "done") return undefined;
    const timers = [1, 2].map((n) => setTimeout(() => setRevealed(n), 450 * n));
    return () => timers.forEach(clearTimeout);
  }, [phase, data]);

  const switchMarket = (next) => {
    if (next === market) return;
    setMarket(next);
    setRevealed(0);
    setRecord({ phase: "idle", path: "", error: "" });
    setState({ phase: "idle", data: null, error: "" });
  };

  const run = async (e) => {
    e?.preventDefault();
    const query = market === "in" ? { gstin: gstin.trim(), iec: iec.trim() } : { vat: vat.trim(), lei: lei.trim() };
    if (!Object.values(query).some(Boolean)) {
      setState({ phase: "error", data: null, error: market === "in" ? "Enter a GSTIN, an IEC, or both." : "Enter a VAT number, an LEI, or both." });
      return;
    }

    setRevealed(0);
    setRecord({ phase: "idle", path: "", error: "" });
    setState({ phase: "loading", data: null, error: "" });
    const params = new URLSearchParams();
    if (query.vat) params.set("country", country);
    for (const [key, value] of Object.entries(query)) if (value) params.set(key, value);

    try {
      const json = await apiJson(`/api/company-check?${params}`, { auth: true });
      rememberAllowance(json.allowance);
      setLastQuery({ market, country, ...query });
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

  const asked = { vies: Boolean(vat.trim()), gleif: Boolean(lei.trim()), gstn: Boolean(gstin.trim()), dgft: Boolean(iec.trim()) };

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
    const copy = src.copy[result.status] ?? src.copy.unavailable;
    return { ...copy, note: typeof copy.note === "function" ? copy.note(result) : copy.note };
  };

  const rows = sources.map((src, idx) => ({ src, row: rowFor(src, idx) }));
  const registers = sources.filter((src) => !src.fixed);
  const registerRows = rows.filter(({ src }) => !src.fixed && (phase === "done" ? data?.[src.key] : asked[src.key]));
  const settled = registerRows.filter(({ row }) => row.tone !== "loading");
  const down = settled.filter(({ src }) => OUTAGE.has(data?.[src.key]?.status)).length;
  const answered = settled.length - down;
  const confirmed = settled.filter(({ row }) => row.tone === "ok").length;

  // Names and places as each register's answer is revealed, in register order.
  const shown = registers.map((src, idx) => (revealed > idx && data?.[src.key] ? { src, result: data[src.key] } : null)).filter(Boolean);
  const names = shown.map(({ src, result }) => ({ label: src.record, value: src.nameOf(result) })).filter((n) => n.value);
  const placeOf = (value) => (typeof value === "string" ? value : value && typeof value === "object" ? Object.values(value).filter(Boolean).join(", ") : "");
  const where = shown.map(({ src, result }) => placeOf(src.place?.(result))).find(Boolean);
  const finished = phase === "done" && revealed >= 2;
  const title = names[0]?.value ?? (finished ? (down > 0 ? "Could not be looked up" : "No name on record") : "No company entered");

  // A few business facts from the Indian registers, once they are revealed.
  const gstn = shown.find(({ src }) => src.key === "gstn")?.result;
  const dgft = shown.find(({ src }) => src.key === "dgft")?.result;
  const facts = [
    gstn?.constitution,
    gstn?.registeredOn && `GST registered ${shortDate(gstn.registeredOn)}`,
    dgft?.issuedOn && `IEC issued ${shortDate(dgft.issuedOn)}`,
  ].filter(Boolean);
  const tradingAs = gstn?.tradeName && gstn.tradeName.toLowerCase() !== gstn.legalName?.toLowerCase() ? gstn.tradeName : null;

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
      {(indiaConnected || market === "in") && (
        <div role="group" aria-label="Where the company is registered" className="mb-4 inline-flex border border-ink">
          {MARKETS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={market === key}
              onClick={() => switchMarket(key)}
              className={`px-4 py-2 text-[14px] font-medium transition-colors ${market === key ? "bg-ink text-paper" : "bg-paper-3 text-ink hover:bg-paper-2"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {market === "in" ? (
        <form onSubmit={run} className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow mb-1.5 block">GSTIN (15 characters)</span>
            <input value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="e.g. 09AAACO4007A1Z3" className="field font-mono" autoComplete="off" maxLength={15} />
          </label>
          <label className="block">
            <span className="eyebrow mb-1.5 block">IEC (optional, 10 characters)</span>
            <input value={iec} onChange={(e) => setIec(e.target.value)} placeholder="e.g. AAACO4007A" className="field font-mono" autoComplete="off" maxLength={10} />
          </label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={phase === "loading"} className="btn-ink w-full sm:w-auto disabled:opacity-60">
              {phase === "loading" ? "Looking up…" : "Look up"}
            </button>
          </div>
        </form>
      ) : (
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
      )}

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
          {tradingAs && <p className="mt-1 text-[13px] text-ink-600">Trading as {tradingAs}</p>}
          {names[1] && names[1].value.toLowerCase() !== names[0]?.value.toLowerCase() && (
            <p className="mt-1 text-[13px] text-ink-600">{names[1].label}: {names[1].value}</p>
          )}

          {where && <p className="mt-1 text-[13px] text-ink-600">{where}</p>}
          {facts.length > 0 && <p className="mt-1 text-[13px] text-ink-600">{facts.join(" · ")}</p>}
          {gstn?.activities?.length > 0 && <p className="mt-1 text-[13px] text-ink-600">{gstn.activities.join(", ")}</p>}

          <div className="mt-5">
            <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }} aria-hidden="true">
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
                {row.link && (
                  <a href={row.link.href} target="_blank" rel="noopener noreferrer" className="link-u mt-1 inline-block text-[13px]">
                    {row.link.label}
                  </a>
                )}
                {src.key === "ebsi" && (
                  <Link to="/auth?mode=signup" className="link-u mt-1 inline-block text-[13px]">Join to verify credentials</Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {finished && down === 0 && lastQuery?.market === "eu" && (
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
        {market === "in" && " Answers from Indian registers are shown here and not stored."}
      </p>
    </div>
  );
}
