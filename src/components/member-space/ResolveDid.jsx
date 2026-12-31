import { useEffect, useRef, useState } from "react";
import SEO from "../common/SEO";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Search,
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  XCircle,
  Loader2,
  FileJson,
  ShieldCheck,
} from "lucide-react";
import IssuerStanding from "../ebsi/IssuerStanding";
import EbsiNote from "../ebsi/EbsiNote";

// A new ?did= (from the homepage box, or an "Accredited by" link) starts a fresh lookup.
export default function ResolveDidPage() {
  const [params] = useSearchParams();
  const did = (params.get("did") || "").trim().slice(0, 500);
  return (
    <>
      <SEO
        title="Look up an identifier (DID)"
        description="Resolve an EBSI decentralised identifier (DID) and see whether the organisation behind it is a trusted issuer."
        canonical="https://euindiaconnect.com/tools/did-resolver"
      />
      <ResolveDid key={did} initialDid={did} />
    </>
  );
}

function ResolveDid({ initialDid }) {
  const navigate = useNavigate();
  const [did, setDid] = useState(initialDid);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleResolve(value = did) {
    const target = value.trim();
    if (!target) return;
    setLoading(true);
    setResult(null);

    try {
      let response = await fetch("/api/ebsi/resolveDid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ did: target }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (import.meta.env.DEV && !contentType.includes("application/json")) {
        try {
          response = await fetch("http://localhost:1337/api/ebsi/resolveDid", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ did: target }),
          });
        } catch {
          // ignore
        }
      }

      const text = await response.text();
      const data = JSON.parse(text);
      setResult(data);
    } catch {
      setResult({ resolved: false, error: "Unable to resolve DID" });
    } finally {
      setLoading(false);
    }
  }

  const autoRan = useRef(false);
  useEffect(() => {
    if (!initialDid || autoRan.current) return;
    autoRan.current = true;
    handleResolve(initialDid);
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            onClick={() => navigate("/services")}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All services
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center">
              <BadgeCheck className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-8">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Checked with EBSI
          </p>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Look up an identifier (DID)</h1>
          <p className="mt-2 text-slate-400">
            See where a did:ebsi or did:key identifier stands on EBSI: whether it is a trusted issuer, who accredited it, and which keys it uses.
          </p>
          <EbsiNote className="mt-3 text-slate-400" />
          <Link
            to="/tools/credential-check"
            className="mt-3 inline-block text-sm font-medium text-emerald-300 underline underline-offset-4 hover:text-white"
          >
            Check a digital credential instead
          </Link>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-emerald-500/15 border border-emerald-500/25 rounded-2xl">
              <Search className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Identifier</h2>
              <p className="text-sm text-slate-400 mt-1">
                For example the issuer shown on a credential
              </p>
            </div>
          </div>

          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Decentralized Identifier (DID)
            </label>
            <input
              type="text"
              value={did}
              onChange={(e) => setDid(e.target.value)}
              placeholder="did:ebsi:zxaYaUtb8pvoAtYNWbKcveg"
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-mono"
            />
          </div>

          <button
            onClick={() => handleResolve()}
            disabled={!did.trim() || loading}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Looking up…
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Look up
              </>
            )}
          </button>

          {/* Result */}
          {result && (
            <div className="mt-8">
              {result.resolved !== false && !result.error ? (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl overflow-hidden">
                  <div className="bg-emerald-600/20 border-b border-emerald-500/30 px-6 py-4 flex items-center gap-3">
                    <div className="p-2 bg-emerald-500 rounded-xl">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-300">Identifier found</h3>
                      <p className="text-xs text-emerald-200/80 font-mono break-all">{result.didDocument?.didDocument?.id || did.trim()}</p>
                    </div>
                  </div>
                  <div className="space-y-5 p-6">
                    <IssuerStanding did={result.didDocument?.didDocument?.id || did.trim()} lookupPath="/tools/did-resolver" />
                    <details className="group">
                      <summary className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-300 hover:text-white">
                        <FileJson className="h-4 w-4" aria-hidden="true" /> Technical record (DID document)
                      </summary>
                      <pre className="mt-3 text-xs text-slate-300 overflow-x-auto bg-slate-900 border border-slate-700 rounded-2xl p-4 font-mono">
                        {JSON.stringify(result.didDocument || result, null, 2)}
                      </pre>
                    </details>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-500 rounded-xl">
                      <XCircle className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-red-300">Identifier not found</h3>
                  </div>
                  <p className="text-sm text-red-200">
                    {result.error || "Could not resolve the provided DID."}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}