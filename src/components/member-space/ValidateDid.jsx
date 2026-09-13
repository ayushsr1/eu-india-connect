import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  XCircle,
  Loader2,
  Search,
} from "lucide-react";

export default function ValidateDid() {
  const navigate = useNavigate();
  const [did, setDid] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleValidate() {
    if (!did.trim()) return;
    setLoading(true);
    setResult(null);

    try {
      // Replace with your actual API endpoint
      const response = await fetch("/api/ebsi/resolveDid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ did: did.trim() }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ valid: false, error: "Unable to validate DID" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            onClick={() => navigate("/member-space")}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Member Space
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
            ● EBSI Tool
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Validate DID</h1>
          <p className="mt-2 text-slate-400">
            Check if a Decentralized Identifier is valid according to EBSI standards.
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-blue-500/15 border border-blue-500/25 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">DID Validator</h2>
              <p className="text-sm text-slate-400 mt-1">
                Supports did:ebsi and did:key methods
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
              placeholder="did:key:z2dmzD81cgPx8Vki7JbuuMmFYrWPgYoytykUZ3eyqht1j9Kbs..."
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-mono"
            />
          </div>

          <button
            onClick={handleValidate}
            disabled={!did.trim() || loading}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Validating...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Validate DID
              </>
            )}
          </button>

          {/* Result */}
          {result && (
            <div className="mt-8">
              {result.valid ? (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-emerald-500 rounded-xl">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-300">DID is Valid</h3>
                      <p className="text-xs text-emerald-200/80">Format and method accepted</p>
                    </div>
                  </div>
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4">
                    <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                      DID
                    </p>
                    <p className="text-sm font-mono text-white break-all">{did}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-500 rounded-xl">
                      <XCircle className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-red-300">DID is Invalid</h3>
                  </div>
                  <p className="text-sm text-red-200">
                    {result.error || "The provided DID is not valid."}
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