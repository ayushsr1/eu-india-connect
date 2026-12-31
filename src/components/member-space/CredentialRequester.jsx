import { useCallback, useEffect, useState } from "react";
import SEO from "../common/SEO";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building2, Check, ChevronDown, Copy, FileSignature, Loader2, Lock, Mail, MessageCircle, ShieldCheck, Trash2, Truck } from "lucide-react";
import schemasData from "../../../api/_ebsi/services/schemas.json";
import { FREE_ID_REQUESTS, GUEST_ID_REQUESTS, useMembership } from "../../utils/membership";
import { claimGuestRequests, getGuestPass, loadIntoVerifier, sharePath, startGuestPass, verdictOf, walletApi } from "../../utils/walletRequests";

const TYPES = Object.entries(schemasData).map(([id, s]) => ({ id, name: s.name }));
const PRESETS = [
  { id: "lpid", label: "Company identity", note: "The company's registered name and number", Icon: Building2 },
  { id: "power_of_attorney", label: "Authority to sign", note: "That this person may act for the company", Icon: FileSignature },
  { id: "customs_clearance_poa", label: "Customs representative", note: "That this agent may clear goods for the company", Icon: Truck },
];

// The rest of the list, grouped so a business finds its credential without reading all fifty.
const GROUPS = [
  {
    label: "Company and trade",
    ids: ["legal_entity_id", "organization_id", "verifiable_business_card", "importer_poa", "vat_representation", "commercial_invoice", "euipo_trademark", "delegated_authorisation"],
  },
  {
    label: "People and qualifications",
    ids: [
      "professional_id",
      "certificate_professional_competence",
      "professional_suitability",
      "training_certificate",
      "cpd_credentials",
      "engineer_id",
      "doctor_id",
      "medical_certifications",
      "pid_natural_person",
      "natural_person_id",
      "europass_edc",
      "educational_id",
      "pda1_document",
      "ehic_card",
    ],
  },
];
const named = (ids) => ids.map((id) => TYPES.find((t) => t.id === id)).filter(Boolean);
const GROUPED = new Set([...PRESETS.map((p) => p.id), ...GROUPS.flatMap((g) => g.ids)]);
const OPTION_GROUPS = [
  ...GROUPS.map((g) => ({ label: g.label, types: named(g.ids) })),
  { label: "Other EBSI credentials", types: TYPES.filter((t) => !GROUPED.has(t.id)).sort((a, b) => a.name.localeCompare(b.name)) },
];

const STEPS = ["Choose what they should prove.", "Send them the link, by email or WhatsApp.", "They share it from their wallet. It arrives here, already checked against EBSI."];

const day = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

const CHIP = {
  waiting: "bg-saffron-500/15 text-saffron-300 ring-saffron-400/30",
  expired: "bg-slate-500/15 text-slate-400 ring-slate-500/30",
  good: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
  bad: "bg-red-500/15 text-red-300 ring-red-400/30",
  warn: "bg-amber-500/15 text-amber-300 ring-amber-400/30",
  plain: "bg-blue-500/15 text-blue-200 ring-blue-400/30",
};

function statusChip(r) {
  if (r.status === "waiting") return { label: "Waiting", className: CHIP.waiting };
  if (r.status === "expired") return { label: "Expired", className: CHIP.expired };
  const v = verdictOf(r);
  return { label: v.label, className: CHIP[v.tone], note: v.note };
}

// One line on what the person can do next; a sign-up prompt only once a guest has used their requests.
function Allowance({ signedIn, isMember, allowance, needsAccount, here }) {
  if (isMember) return <p className="text-sm text-slate-400">Unlimited requests with your membership.</p>;
  if (signedIn) {
    if (!allowance) return <p className="text-sm text-slate-400">{FREE_ID_REQUESTS} requests a month with your account.</p>;
    return (
      <p className="text-sm text-slate-300">
        {allowance.remaining === 1 ? "1 request" : `${allowance.remaining} requests`} left this month.{" "}
        <Link to="/membership-plans" className="text-saffron-300 underline underline-offset-4 hover:text-white">
          Unlimited with membership
        </Link>
      </p>
    );
  }
  if (needsAccount) {
    return (
      <div className="rounded-2xl border border-slate-700/60 bg-slate-950/60 p-4">
        <p className="font-semibold text-white">Create a free account to send more</p>
        <p className="mt-1 text-sm text-slate-300">
          {FREE_ID_REQUESTS} requests a month, free. The requests you have already sent move into your account.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link to={`/auth?mode=signup&next=${encodeURIComponent(here)}`} className="btn-saffron !py-2 text-sm">
            Create a free account
          </Link>
          <Link to={`/auth?mode=login&next=${encodeURIComponent(here)}`} className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 ring-1 ring-slate-600 hover:bg-slate-800">
            Sign in
          </Link>
        </div>
      </div>
    );
  }
  const left = allowance?.remaining ?? GUEST_ID_REQUESTS;
  return (
    <p className="text-sm text-slate-400">
      {left === GUEST_ID_REQUESTS ? `No account needed for your first ${GUEST_ID_REQUESTS} requests.` : `${left} more without an account.`}
    </p>
  );
}

function ShareBox({ request }) {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}${sharePath(request.id)}`;
  const message = `Please share your ${request.name} with me from your digital identity wallet. Open this link and follow the steps: ${url}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5">
      <p className="text-sm font-semibold text-emerald-300">Your link is ready. Send it to the person you are asking.</p>
      <p className="mt-3 break-all rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-sm text-slate-200">{url}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={copy} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500">
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy link"}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a
          href={`mailto:?subject=${encodeURIComponent(`Please share your ${request.name}`)}&body=${encodeURIComponent(message)}`}
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800"
        >
          <Mail className="h-4 w-4" /> Email
        </a>
      </div>
      <p className="mt-3 text-xs text-slate-400">The link works until {day(request.expiresAt)} and can be answered once. You will see the answer below.</p>
    </div>
  );
}

export default function CredentialRequester() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const { signedIn, isMember } = useMembership();

  const asked = params.get("type");
  const [choice, setChoice] = useState(TYPES.some((t) => t.id === asked) ? asked : PRESETS[0].id);
  const [list, setList] = useState({ phase: "idle", requests: [], allowance: null });
  const [create, setCreate] = useState({ phase: "idle" });
  const [opening, setOpening] = useState(null);

  const load = useCallback(async () => {
    try {
      const data = await walletApi("/api/wallet-requests");
      setList({ phase: "done", requests: data.requests, allowance: data.allowance });
    } catch (err) {
      setList((prev) => ({ ...prev, phase: "error", error: err.message }));
    }
  }, []);

  // After signing up or in, requests made on this browser's guest pass join the account first.
  useEffect(() => {
    if (signedIn) claimGuestRequests().then(load);
    else if (getGuestPass()) load();
  }, [signedIn, load]);

  // Answers arrive from someone else's phone, so look again while a request is open.
  const waiting = list.requests.some((r) => r.status === "waiting");
  useEffect(() => {
    if (!waiting) return undefined;
    const timer = setInterval(() => !document.hidden && load(), 10000);
    return () => clearInterval(timer);
  }, [waiting, load]);

  async function submit() {
    setCreate({ phase: "loading" });
    try {
      if (!signedIn && !getGuestPass()) await startGuestPass();
      const data = await walletApi("/api/wallet-requests", { method: "POST", body: { type: choice } });
      setCreate({ phase: "done", request: data.request });
      setList((prev) => ({ ...prev, requests: [data.request, ...prev.requests], allowance: data.allowance }));
    } catch (err) {
      setCreate({ phase: "error", error: err.message, code: err.data?.code ?? null });
      if (err.data?.allowance) setList((prev) => ({ ...prev, allowance: err.data.allowance }));
    }
  }

  async function open(id) {
    setOpening(id);
    try {
      await loadIntoVerifier(id);
      navigate("/tools/credential-check");
    } catch {
      setOpening(null);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this request and anything received with it?")) return;
    try {
      await walletApi(`/api/wallet-requests/${id}`, { method: "DELETE" });
    } catch {
      // Already gone: refresh the list either way.
    }
    if (create.request?.id === id) setCreate({ phase: "idle" });
    load();
  }

  const chosen = TYPES.find((t) => t.id === choice);
  const usedUp = !isMember && list.allowance && list.allowance.remaining <= 0;
  const needsAccount = !signedIn && (usedUp || create.code === "guest-used" || create.code === "guest-limit");
  const blocked = signedIn && usedUp;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SEO
        title="Check a new company or contact"
        description="Ask a company or contact you don't know yet to share a verified credential from their EU digital wallet before you deal with them."
        canonical="https://euindiaconnect.com/tools/id-request"
      />
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <button onClick={() => navigate(signedIn ? "/member-space" : "/services")} className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> {signedIn ? "Member space" : "All services"}
          </button>
          <span className="text-xs font-semibold text-slate-400">EU-India Connect</span>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-10">
        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-saffron-300">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Verification with EBSI
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Check a new company or contact before you deal with them</h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-slate-300">
          A supplier, agent, buyer or candidate you have not worked with before? Send them one link. They share a credential from their EU digital wallet, and it arrives here already checked: signed by whoever issued it, with that issuer looked up on EBSI.
        </p>

        <section aria-labelledby="ask-h" className="mt-8 rounded-3xl border border-slate-700/60 bg-slate-900/80 p-6 shadow-xl sm:p-8">
          <h2 id="ask-h" className="text-xl font-bold text-white">
            What do you need them to prove?
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {PRESETS.map((preset) => {
              const { id, label, note } = preset;
              const active = choice === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChoice(id)}
                  className={`flex items-start gap-3 rounded-2xl p-4 text-left ring-1 transition ${
                    active ? "bg-blue-500/15 ring-2 ring-blue-400" : "bg-slate-950 ring-slate-700 hover:ring-slate-500"
                  }`}
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${active ? "bg-blue-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                    <preset.Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-white">{label}</span>
                    <span className="block text-sm leading-snug text-slate-400">{note}</span>
                  </span>
                  {active && <Check className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-slate-400" htmlFor="other-type">
            Or choose another credential
          </label>
          <div className="relative mt-2">
            <select
              id="other-type"
              value={PRESETS.some((p) => p.id === choice) ? "" : choice}
              onChange={(e) => e.target.value && setChoice(e.target.value)}
              className="w-full cursor-pointer appearance-none rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              <option value="">Choose…</option>
              {OPTION_GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.types.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-3.5 h-4 w-4 text-slate-500" aria-hidden="true" />
          </div>

          <div className="mt-6 border-t border-slate-800 pt-6">
            <Allowance signedIn={signedIn} isMember={isMember} allowance={list.allowance} needsAccount={needsAccount} here={`${location.pathname}?type=${choice}`} />
            {!needsAccount && (
              <button
                type="button"
                onClick={submit}
                disabled={create.phase === "loading" || blocked}
                className="btn-saffron mt-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {create.phase === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : blocked ? <Lock className="h-4 w-4" /> : null}
                Create a link for {chosen?.name.replace(/\s*\(.*\)$/, "")}
                {create.phase !== "loading" && !blocked && <ArrowRight className="h-4 w-4" />}
              </button>
            )}
            {create.phase === "error" && !needsAccount && (
              <p className="mt-3 text-sm text-red-300">
                {create.error}{" "}
                {create.code === "account-used" && (
                  <Link to="/membership-plans" className="font-semibold text-saffron-300 underline underline-offset-4">
                    See membership
                  </Link>
                )}
              </p>
            )}
            {create.phase === "done" && <ShareBox key={create.request.id} request={create.request} />}
          </div>
        </section>

        <ol className="mt-8 grid gap-3 sm:grid-cols-3">
          {STEPS.map((text, i) => (
            <li key={text} className="flex gap-3 text-sm leading-relaxed text-slate-300">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-800 font-semibold text-white">{i + 1}</span>
              {text}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">
          The person needs the credential in a wallet that supports OpenID4VP, such as an EBSI or EU Digital Identity wallet. Answers are kept for 90 days, or until you delete them.
          {!signedIn && " Without an account, your requests are kept in this browser only."}
        </p>

        {list.requests.length > 0 && (
          <section aria-labelledby="mine-h" className="mt-10">
            <h2 id="mine-h" className="text-lg font-bold text-white">
              Your requests
            </h2>
            <ul className="mt-3 divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60">
              {list.requests.map((r) => {
                const chip = statusChip(r);
                return (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-white">{r.name}</span>
                      <span className="block text-xs text-slate-500">
                        Sent {day(r.createdAt)}
                        {r.status === "waiting" && ` · open until ${day(r.expiresAt)}`}
                        {r.status === "received" && ` · received ${day(r.answeredAt)}`}
                      </span>
                      {chip.note && <span className="mt-0.5 block text-xs text-slate-400">{chip.note}</span>}
                    </span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${chip.className}`}>{chip.label}</span>
                    {r.status === "received" && (
                      <button onClick={() => open(r.id)} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-500">
                        {opening === r.id ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                        Open
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    )}
                    {r.status === "waiting" && create.request?.id !== r.id && (
                      <button onClick={() => setCreate({ phase: "done", request: r })} className="text-sm text-blue-300 underline underline-offset-4 hover:text-white">
                        Show link
                      </button>
                    )}
                    <button onClick={() => remove(r.id)} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200" aria-label={`Delete the ${r.name} request`}>
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
