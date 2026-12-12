import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import SEO from "../../components/common/SEO";
import AttestationView from "../../components/attest/AttestationView";
import { apiJson } from "../../utils/api";

// Accepts a bare reference or a full /verify/<ref> link.
const referenceFrom = (input) => {
  const trimmed = input.trim();
  const match = trimmed.match(/\/verify\/([A-Za-z0-9_-]{6,32})\/?$/) || trimmed.match(/^([A-Za-z0-9_-]{6,32})$/);
  return match ? match[1] : null;
};

function Lookup() {
  const navigate = useNavigate();
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [state, setState] = useState({ phase: "idle", view: null, error: "" });

  const openReference = (e) => {
    e.preventDefault();
    const ref = referenceFrom(reference);
    if (!ref) {
      setState({ phase: "error", view: null, error: "That does not look like a reference. It is the code at the end of a /verify/ link." });
      return;
    }
    navigate(`/verify/${ref}`);
  };

  const checkToken = async (e) => {
    e.preventDefault();
    if (!token.trim()) return;
    setState({ phase: "loading", view: null, error: "" });
    try {
      const view = await apiJson("/api/attest/verify", { method: "POST", body: { jwt: token.trim() } });
      setState({ phase: "done", view, error: "" });
    } catch (err) {
      setState({ phase: "error", view: null, error: err.message });
    }
  };

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        <form onSubmit={openReference} className="border-t-2 border-ink pt-5">
          <h2 className="text-[20px] font-semibold text-ink">By reference or link</h2>
          <p className="meta mt-1">The code at the end of a link such as euindiaconnect.com/verify/…</p>
          <label className="mt-4 block">
            <span className="eyebrow mb-1.5 block">Reference</span>
            <input value={reference} onChange={(e) => setReference(e.target.value)} className="field font-mono" placeholder="e.g. LHwHC4tVd0OB" autoComplete="off" />
          </label>
          <button type="submit" className="btn-ink mt-4">Open</button>
        </form>

        <form onSubmit={checkToken} className="border-t-2 border-ink pt-5">
          <h2 className="text-[20px] font-semibold text-ink">By signed token</h2>
          <p className="meta mt-1">Paste a token you received. The signature is checked against our published key.</p>
          <label className="mt-4 block">
            <span className="eyebrow mb-1.5 block">Signed token</span>
            <textarea value={token} onChange={(e) => setToken(e.target.value)} rows={4} className="field font-mono text-[12px]" placeholder="eyJhbGciOiJFUzI1NiIs…" spellCheck={false} />
          </label>
          <button type="submit" disabled={state.phase === "loading"} className="btn-ink mt-4 disabled:opacity-60">
            {state.phase === "loading" ? "Checking…" : "Check signature"}
          </button>
        </form>
      </div>

      <p className="mt-4 text-sm text-saffron-800" role="alert">{state.phase === "error" ? state.error : ""}</p>
      {state.view && <div className="mt-10"><AttestationView view={state.view} /></div>}
    </>
  );
}

function Record({ id }) {
  const [state, setState] = useState({ phase: "loading", view: null, error: "" });

  useEffect(() => {
    let live = true;
    apiJson(`/api/attest/${encodeURIComponent(id)}`)
      .then((view) => live && setState({ phase: "done", view, error: "" }))
      .catch((err) => live && setState({ phase: "error", view: null, error: err.status === 404 ? "No attestation has this reference. Check the link, or ask the person who sent it." : err.message }));
    return () => { live = false; };
  }, [id]);

  if (state.phase === "loading") return <p className="meta" role="status">Checking the signature…</p>;
  if (state.phase === "error") {
    return (
      <div className="border-l-4 border-saffron-700 bg-saffron-50 px-5 py-4" role="alert">
        <p className="display text-[28px] text-ink">Not found</p>
        <p className="mt-2 text-[16px] text-ink-700">{state.error}</p>
      </div>
    );
  }
  return <AttestationView view={state.view} />;
}

export default function Verify() {
  const { id } = useParams();
  return (
    <>
      <SEO
        title="Verify an attestation | EU-India Connect"
        description="Check that an EU–India Connect attestation is genuine, unchanged and not revoked."
        canonical={`https://euindiaconnect.com/verify${id ? `/${id}` : ""}`}
        noindex={Boolean(id)}
      />
      <div className="wrap py-12 lg:py-16">
        <p className="kicker">Data and tools</p>
        <h1 className="display mt-2 text-[clamp(2.25rem,4.5vw,3.5rem)] text-ink">
          {id ? "Attestation" : "Verify an attestation"}
        </h1>
        {!id && (
          <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-ink-700">
            EU–India Connect signs records of what it has checked: company register answers, adviser reviews and EBSI credentials. Enter a reference or paste a signed token to see whether it is genuine, unchanged and still in force.
          </p>
        )}
        <div className="mt-10">{id ? <Record key={id} id={id} /> : <Lookup />}</div>
      </div>
    </>
  );
}
