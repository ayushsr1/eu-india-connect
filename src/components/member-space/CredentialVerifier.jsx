import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  FileKey,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  BadgeCheck,
} from "lucide-react";

export default function CredentialVerifier() {
  const navigate = useNavigate();
  const [vcJwt, setVcJwt] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function verifyCredential() {
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/ebsi/verify-credential", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vcJwt }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({
        verified: false,
        error: "Unable to contact verification service",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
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
            <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
              EU-India Connect
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
            ● EBSI Tool
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Credential Verifier
          </h1>
          <p className="mt-2 text-slate-400 max-w-xl">
            Paste a Verifiable Credential JWT to validate its authenticity on the EBSI network.
          </p>
        </div>

        {/* Verifier Card */}
        <div className="bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-xl">
          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-blue-500/15 border border-blue-500/25 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Verify EBSI Credential</h2>
              <p className="text-sm text-slate-400 mt-1">
                Supports Verifiable Attestations issued on EBSI Mainnet / Pilot
              </p>
            </div>
          </div>

          {/* Textarea */}
          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Verifiable Credential (JWT)
            </label>
            <textarea
              value={vcJwt}
              onChange={(e) => setVcJwt(e.target.value)}
              placeholder="eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9..."
              rows={8}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 resize-none font-mono"
            />
          </div>

          {/* Button */}
          <button
            onClick={verifyCredential}
            disabled={!vcJwt || loading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all shadow-lg shadow-blue-900/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Verifying on EBSI...
              </>
            ) : (
              <>
                <FileKey className="w-4 h-4" />
                Verify Credential
              </>
            )}
          </button>

          {/* Result */}
          {result && (
            <div className="mt-8">
              {result.verified ? (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl overflow-hidden shadow-xl shadow-emerald-900/20">
                  {/* Top Banner */}
                  <div className="bg-emerald-600/20 border-b border-emerald-500/30 px-6 py-4 flex items-center gap-3">
                    <div className="p-2 bg-emerald-500 rounded-xl">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-300">
                        Credential Successfully Verified
                      </h3>
                      <p className="text-xs text-emerald-200/80">
                        EBSI Mainnet • Valid Attestation
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-6">
                    {/* Identity */}
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        {result.credential?.credentialSubject?.firstName?.[0]}
                        {result.credential?.credentialSubject?.familyName?.[0]}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-white">
                          {result.credential?.credentialSubject?.firstName}{" "}
                          {result.credential?.credentialSubject?.familyName}
                        </h4>
                        <p className="text-sm text-slate-300 mt-0.5">
                          {result.credential?.credentialSubject?.gender} • Born{" "}
                          {result.credential?.credentialSubject?.dateOfBirth}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {result.credential?.credentialSubject?.nationality?.map((nat) => (
                            <span
                              key={nat}
                              className="px-2.5 py-0.5 bg-blue-600/30 text-blue-200 text-xs font-medium rounded-full border border-blue-500/40"
                            >
                              {nat}
                            </span>
                          ))}
                          {result.credential?.credentialSubject?.ageOver18 && (
                            <span className="px-2.5 py-0.5 bg-emerald-600/30 text-emerald-200 text-xs font-medium rounded-full border border-emerald-500/40">
                              Age 18+
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Personal Identifier
                        </p>
                        <p className="text-sm font-mono text-white">
                          {result.credential?.credentialSubject?.personalIdentifier}
                        </p>
                      </div>

                      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Place of Birth
                        </p>
                        <p className="text-sm text-white">
                          {result.credential?.credentialSubject?.placeOfBirth?.addressLocality},{" "}
                          {result.credential?.credentialSubject?.placeOfBirth?.addressCountry}
                        </p>
                      </div>

                      <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 sm:col-span-2">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Current Address
                        </p>
                        <p className="text-sm text-white">
                          {result.credential?.credentialSubject?.currentAddress?.fullAddress}
                        </p>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="border-t border-slate-700 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Issued
                        </p>
                        <p className="text-slate-200 font-medium">
                          {new Date(result.credential?.issuanceDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Valid Until
                        </p>
                        <p className="text-slate-200 font-medium">
                          {new Date(result.credential?.expirationDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                          Issuer
                        </p>
                        <p
                          className="text-slate-200 font-mono text-xs truncate"
                          title={result.credential?.issuer}
                        >
                          {result.credential?.issuer?.replace("did:ebsi:", "ebsi:")}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-500 rounded-xl">
                      <XCircle className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-red-300">Verification Failed</h3>
                  </div>
                  <p className="text-sm text-red-200">
                    {result.error || "The credential could not be verified."}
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