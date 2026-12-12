import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../common/SEO";
import { apiJson } from "../../utils/api";
import { formatDate } from "../attest/formatDate";

const TYPE_LABEL = {
  company_register: "Company register record",
  adviser_verified: "Adviser verification",
  member_credential: "EBSI credential",
};

const emptyCheck = () => ({ item: "", method: "", result: "confirmed", note: "" });

function statusOf(a) {
  if (a.revokedAt) return "Revoked";
  if (a.expiresAt && new Date(a.expiresAt) < new Date()) return "Expired";
  return "Valid";
}

function AdviserForm({ onIssued }) {
  const [name, setName] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [validMonths, setValidMonths] = useState(12);
  const [checks, setChecks] = useState([{ item: "Identity", method: "", result: "confirmed", note: "" }]);
  const [state, setState] = useState({ phase: "idle", path: "", error: "" });

  const update = (i, key, value) => setChecks((cs) => cs.map((c, j) => (j === i ? { ...c, [key]: value } : c)));

  const submit = async (e) => {
    e.preventDefault();
    setState({ phase: "loading", path: "", error: "" });
    try {
      const res = await apiJson("/api/attest/adviser", {
        method: "POST",
        auth: true,
        body: {
          name,
          ...(profileUrl.trim() ? { profileUrl: profileUrl.trim() } : {}),
          validMonths,
          checks: checks.map((c) => ({ ...c, note: c.note.trim() || undefined })),
        },
      });
      setState({ phase: "done", path: res.path, error: "" });
      setName("");
      setProfileUrl("");
      setChecks([{ item: "Identity", method: "", result: "confirmed", note: "" }]);
      onIssued();
    } catch (err) {
      setState({ phase: "error", path: "", error: err.message });
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow mb-1.5 block">Adviser name</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="field" required maxLength={120} />
        </label>
        <label className="block">
          <span className="eyebrow mb-1.5 block">Profile link (optional)</span>
          <input value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} className="field" placeholder="https://euindiaconnect.com/consultants/…" type="url" />
        </label>
      </div>

      <fieldset>
        <legend className="eyebrow mb-2">What was checked</legend>
        <div className="space-y-3">
          {checks.map((c, i) => (
            <div key={i} className="grid gap-2 border border-rule bg-paper-3 p-3 sm:grid-cols-[1fr_1.4fr_9rem_auto]">
              <input aria-label="Item" value={c.item} onChange={(e) => update(i, "item", e.target.value)} className="field" placeholder="Item, e.g. Identity" required maxLength={120} />
              <input aria-label="How it was checked" value={c.method} onChange={(e) => update(i, "method", e.target.value)} className="field" placeholder="How, e.g. Passport seen on video call" required maxLength={160} />
              <select aria-label="Result" value={c.result} onChange={(e) => update(i, "result", e.target.value)} className="field">
                <option value="confirmed">Confirmed</option>
                <option value="not_confirmed">Not confirmed</option>
              </select>
              <button type="button" onClick={() => setChecks((cs) => cs.filter((_, j) => j !== i))} disabled={checks.length === 1} className="btn-line disabled:opacity-40">
                Remove
              </button>
              <input aria-label="Note" value={c.note} onChange={(e) => update(i, "note", e.target.value)} className="field sm:col-span-4" placeholder="Note (optional)" maxLength={300} />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => setChecks((cs) => [...cs, emptyCheck()])} disabled={checks.length >= 12} className="link-u mt-3 text-[14px]">
          Add a check
        </button>
      </fieldset>

      <label className="block max-w-[12rem]">
        <span className="eyebrow mb-1.5 block">Valid for (months)</span>
        <input type="number" min={1} max={24} value={validMonths} onChange={(e) => setValidMonths(Number(e.target.value))} className="field" />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state.phase === "loading"} className="btn-ink disabled:opacity-60">
          {state.phase === "loading" ? "Signing…" : "Sign and publish"}
        </button>
        {state.phase === "done" && <Link to={state.path} className="link-u text-[15px]">Open the new attestation</Link>}
      </div>
      {state.phase === "error" && <p className="text-sm text-saffron-800" role="alert">{state.error}</p>}
    </form>
  );
}

function RevokeButton({ id, onRevoked }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await apiJson(`/api/attest/${id}/revoke`, { method: "POST", auth: true, body: { reason } });
      onRevoked();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!open) return <button type="button" onClick={() => setOpen(true)} className="link-u text-[14px]">Revoke</button>;
  return (
    <form onSubmit={submit} className="mt-2 flex flex-wrap items-center gap-2">
      <input aria-label="Reason for revoking" value={reason} onChange={(e) => setReason(e.target.value)} className="field max-w-xs" placeholder="Reason (shown publicly)" required minLength={3} maxLength={300} />
      <button type="submit" className="btn-line">Confirm</button>
      <button type="button" onClick={() => setOpen(false)} className="link-u text-[14px]">Cancel</button>
      {error && <span className="text-sm text-saffron-800" role="alert">{error}</span>}
    </form>
  );
}

export default function Attestations() {
  const [state, setState] = useState({ phase: "loading", items: [], isAdmin: false, error: "" });

  const load = useCallback(() => {
    apiJson("/api/attest/mine", { auth: true })
      .then((d) => setState({ phase: "done", items: d.attestations, isAdmin: d.isAdmin, error: "" }))
      .catch((err) => setState({ phase: "error", items: [], isAdmin: false, error: err.message }));
  }, []);

  useEffect(load, [load]);

  return (
    <>
      <SEO title="Attestations | EU-India Connect" description="Signed records of company register lookups, adviser reviews and EBSI credentials." noindex />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Member space</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">Attestations</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
          Signed records of what has been checked. Each has a public link anyone can verify, and you can revoke it if it no longer holds.
        </p>

        <section className="mt-12">
          <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Create</h2>
          <ul className="mt-2 divide-y divide-rule border-b border-rule">
            <li className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr_auto] sm:items-center sm:gap-6">
              <span className="text-[17px] font-semibold text-ink">Company register record</span>
              <span className="text-[15px] text-ink-700">Look a company up in VIES and GLEIF, then sign the result.</span>
              <Link to="/tools/company-lookup" className="link-u text-[15px]">Company lookup →</Link>
            </li>
            <li className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr_auto] sm:items-center sm:gap-6">
              <span className="text-[17px] font-semibold text-ink">EBSI credential</span>
              <span className="text-[15px] text-ink-700">Verify a credential or presentation on EBSI, then sign the result.</span>
              <Link to="/member-space/credential-verifier" className="link-u text-[15px]">Credential verifier →</Link>
            </li>
          </ul>
        </section>

        {state.isAdmin && (
          <section className="mt-12">
            <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Adviser verification · staff only</h2>
            <p className="meta mt-2">Record only what you have checked yourself. The record is public at its link.</p>
            <AdviserForm onIssued={load} />
          </section>
        )}

        <section className="mt-12">
          <h2 className="border-t-2 border-ink pt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-ink-500">Yours</h2>
          {state.phase === "loading" && <p className="meta mt-4">Loading…</p>}
          {state.phase === "error" && <p className="mt-4 text-sm text-saffron-800" role="alert">{state.error}</p>}
          {state.phase === "done" && state.items.length === 0 && <p className="meta mt-4">None yet.</p>}
          {state.items.length > 0 && (
            <div className="relative mt-2 overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b-2 border-ink text-[13px] text-ink-600">
                    <th className="py-2 pr-4 font-semibold">Subject</th>
                    <th className="py-2 pr-4 font-semibold">Type</th>
                    <th className="py-2 pr-4 font-semibold">Issued</th>
                    <th className="py-2 pr-4 font-semibold">Status</th>
                    <th className="py-2 font-semibold"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {state.items.map((a) => (
                    <tr key={a.id} className="border-b border-rule align-top">
                      <td className="py-3 pr-4 font-medium text-ink"><Link to={a.path} className="link-u">{a.summary}</Link></td>
                      <td className="py-3 pr-4 text-ink-700">{TYPE_LABEL[a.type] ?? a.type}</td>
                      <td className="py-3 pr-4 text-ink-700">{formatDate(a.issuedAt, false)}</td>
                      <td className="py-3 pr-4">{statusOf(a)}</td>
                      <td className="py-3">{!a.revokedAt && <RevokeButton id={a.id} onRevoked={load} />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
