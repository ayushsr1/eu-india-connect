import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle2, KeyRound, Loader2, ShieldQuestion } from "lucide-react";
import { API_BASE } from "../../utils/api";

const ROLE = {
  TI: { name: "an accredited issuer", note: "It may issue the credentials listed here.", was: "It was accredited to issue the credentials listed here." },
  TAO: { name: "an accreditation body", note: "It may accredit other organisations to issue credentials.", was: "It was accredited to accredit other organisations." },
  RootTAO: { name: "a root of trust", note: "It sits at the top of a chain of accreditations.", was: "It sat at the top of a chain of accreditations." },
};

const date = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const short = (did) => (did.length > 26 ? `${did.slice(0, 14)}…${did.slice(-6)}` : did);

// Folds a registry answer into what a reader needs: one role, what it may issue, who vouches for it, and whether that has lapsed.
function summarise(data, now) {
  const live = data.accreditations.filter((a) => a.role !== "Revoked" && (!a.validUntil || Date.parse(a.validUntil) > now));
  const pool = live.length ? live : data.accreditations;
  const latest = data.accreditations.map((a) => a.validUntil).filter(Boolean).sort().pop();
  return {
    role: ["RootTAO", "TAO", "TI"].find((r) => pool.some((a) => a.role === r)),
    revoked: data.accreditations.length > 0 && data.accreditations.every((a) => a.role === "Revoked"),
    expired: data.accreditations.length > 0 && live.length === 0 && Boolean(latest),
    latest,
    mayIssue: [...new Set(pool.flatMap((a) => a.mayIssue))],
    accreditedBy: [...new Set(pool.map((a) => a.accreditedBy).filter(Boolean))],
  };
}

const TONES = {
  good: "border-emerald-500/30 bg-emerald-500/5 text-emerald-300",
  warn: "border-amber-500/30 bg-amber-500/5 text-amber-300",
  plain: "border-slate-700 bg-slate-900 text-slate-300",
};

function Panel(props) {
  return (
    <div className={`rounded-2xl border p-4 ${TONES[props.tone]}`}>
      <p className="flex items-center gap-2 font-semibold">
        <props.icon className="h-5 w-5 shrink-0" aria-hidden="true" /> {props.title}
      </p>
      {props.children && <div className="mt-2 space-y-1.5 pl-7 text-sm leading-relaxed text-slate-300">{props.children}</div>}
    </div>
  );
}

// Where an issuer stands on EBSI's Trusted Issuers Registry (api/_handlers/ebsi-issuer.js).
export default function IssuerStanding({ did, lookupPath = "/tools/did-resolver" }) {
  const valid = /^did:(ebsi|key):z/.test(did || "");
  const [state, setState] = useState({ did: null });

  useEffect(() => {
    if (!valid) return undefined;
    let cancelled = false;
    fetch(`${API_BASE}/api/ebsi/issuer?did=${encodeURIComponent(did)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || "EBSI could not be reached.");
        return data;
      })
      .then((data) => !cancelled && setState({ did, phase: "done", data, now: Date.now() }))
      .catch((err) => !cancelled && setState({ did, phase: "error", error: err.message }));
    return () => {
      cancelled = true;
    };
  }, [did, valid]);

  if (!valid) return null;
  if (state.did !== did) {
    return (
      <p className="flex items-center gap-2 text-sm text-slate-400">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Looking up the issuer on EBSI…
      </p>
    );
  }
  if (state.phase === "error") return <Panel tone="plain" icon={ShieldQuestion} title="Could not check the issuer on EBSI just now." />;

  const { data } = state;
  if (data.kind === "key") {
    return (
      <Panel tone="warn" icon={KeyRound} title="Issued with a personal key, not by an organisation on EBSI">
        <p>Only organisations can be on EBSI's list of trusted issuers. Treat this as a claim the holder makes about themselves.</p>
      </Panel>
    );
  }
  if (!data.listed) {
    return (
      <Panel tone="warn" icon={AlertTriangle} title="Not on EBSI's list of trusted issuers">
        <p>The signature may be valid, but no accreditation body on EBSI vouches for this issuer.</p>
      </Panel>
    );
  }

  const s = summarise(data, state.now);
  const role = ROLE[s.role];
  const lapsed = s.revoked || s.expired;
  const title = s.revoked
    ? "On EBSI, but its accreditation was revoked"
    : s.expired
      ? `On EBSI, but its accreditation expired on ${date(s.latest)}`
      : `On EBSI as ${role?.name ?? "a listed organisation"}`;
  return (
    <Panel tone={lapsed ? "warn" : "good"} icon={lapsed ? AlertTriangle : CheckCircle2} title={title}>
      {role && !s.revoked && <p>{s.expired ? role.was : role.note}</p>}
      {s.mayIssue.length > 0 && (
        <p>
          <span className="text-slate-400">{lapsed ? "Was accredited for: " : "May issue: "}</span>
          {s.mayIssue.join(", ")}
        </p>
      )}
      {s.accreditedBy.length > 0 && (
        <p>
          <span className="text-slate-400">Accredited by </span>
          {s.accreditedBy.map((by, i) => (
            <span key={by}>
              {i > 0 && ", "}
              <Link to={`${lookupPath}?did=${encodeURIComponent(by)}`} className="font-mono text-[13px] text-blue-300 underline underline-offset-4 hover:text-white">
                {short(by)}
              </Link>
            </span>
          ))}
        </p>
      )}
      {!lapsed && s.latest && <p className="text-slate-400">Valid until {date(s.latest)}</p>}
    </Panel>
  );
}
