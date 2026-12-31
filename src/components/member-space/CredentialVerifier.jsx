import { useState, useEffect } from "react";
import SEO from "../common/SEO";
import { Link, useNavigate } from "react-router-dom";
import { apiJson, getToken } from "../../utils/api";
import IssuerStanding from "../ebsi/IssuerStanding";
import EbsiNote from "../ebsi/EbsiNote";
import {
  ShieldCheck,
  FileKey,
  CheckCircle2,
  XCircle,
  Loader2,
  ArrowLeft,
  BadgeCheck,
  Fingerprint,
  ChevronDown,
  User,
  Calendar,
  Building,
  Key,
  Copy,
  Check,
  Code2
} from "lucide-react";

export default function CredentialVerifier() {
  const navigate = useNavigate();
  const signedIn = Boolean(getToken());

  const [autoFill] = useState(() => {
    if (typeof window === "undefined") return null;
    const autoType = window.sessionStorage.getItem("autofill_type");
    const autoVpJwt = window.sessionStorage.getItem("autofill_vpJwt");
    const autoDid = window.sessionStorage.getItem("autofill_memberDid");
    return autoVpJwt ? { type: autoType, token: autoVpJwt, did: autoDid } : null;
  });
  
  // State variables for dropdown selector and text input fields
  const [verifyType, setVerifyType] = useState(autoFill?.type || (autoFill ? "vp" : "vc")); // Default selection path
  const [tokenInput, setTokenInput] = useState(autoFill?.token || "");
  const [memberDid, setMemberDid] = useState(autoFill?.did || "");
  const [copied, setCopied] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [attest, setAttest] = useState({ phase: "idle", path: "", error: "", identitySync: null });

  const issueAttestation = async () => {
    setAttest({ phase: "loading", path: "", error: "", identitySync: null });
    const body = result?.type === "vp"
      ? { vpJwt: tokenInput.trim(), ...(memberDid.trim() ? { holderDid: memberDid.trim() } : {}) }
      : { vcJwt: tokenInput.trim() };
    try {
      const data = await apiJson("/api/attest/member-credential", { method: "POST", body, auth: true });
      setAttest({ phase: "done", path: data.path, error: "", identitySync: data.identitySync?.status ?? null });
    } catch (err) {
      setAttest({ phase: "error", path: "", error: err.message, identitySync: null });
    }
  };

  useEffect(() => {
    if (!autoFill) return;

    console.log("🎯 Automation pipeline success: Token credentials loaded cleanly into inputs!");
    window.sessionStorage.removeItem("autofill_type");
    window.sessionStorage.removeItem("autofill_vpJwt");
    window.sessionStorage.removeItem("autofill_memberDid");
  }, [autoFill]);

  async function handleVerify() {
    if (!tokenInput.trim()) return;
    setLoading(true);
    setResult(null);
    setShowRawJson(false);
    setAttest({ phase: "idle", path: "", error: "", identitySync: null });

    // Assembling body configuration dynamically based on dropdown selection
    const payload = { type: verifyType };
    if (verifyType === "vc") {
      payload.vcJwt = tokenInput.trim();
    } else {
      payload.vpJwt = tokenInput.trim();
      if (memberDid.trim()) payload.memberDid = memberDid.trim();
    }

    try {
      // Re-routed straight to unified all-in-one /api/ebsi/verify endpoint
      let response = await fetch("/api/ebsi/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get("content-type") || "";
      if (import.meta.env.DEV && !contentType.includes("application/json")) {
        try {
          response = await fetch("http://localhost:1337/api/ebsi/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
        } catch {
          // ignore
        }
      }

      const text = await response.text();
      const data = JSON.parse(text);
      setResult(data);
    } catch (error) {
      console.error("Unified verification service failure:", error);
      setResult({
        verified: false,
        error: "Unable to contact unified verification service gateway",
      });
    } finally {
      setLoading(false);
    }
  }

  // Helper utility to safely pull out subject details from VC or VP token responses
  const getSubjectDetails = () => {
    if (!result || !result.verified) return null;
    const target = result.type === "vp" ? (result.extractedVc || result.presentation) : result.credential;
    if (!target) return null;

    const s = target.credentialSubject || target.verifiablePresentation?.verifiableCredential?.[0]?.credentialSubject;
    
    return {
      firstName: s?.firstName || s?.given_name || s?.gn || s?.name || s?.legal_name || (result.type === "vp" ? "Verifiable Presentation Envelope" : "Holder"),
      lastName: s?.familyName || s?.family_name || s?.fn || "",
      dob: s?.dateOfBirth || s?.birthdate || s?.birth_date || s?.dob || null,
      gender: s?.gender || null,
      personalIdentifier: s?.personalIdentifier || s?.id || null,
      institution: s?.in || "EBSI Network Ledger",
      raw: s || target
    };
  };

  const subject = getSubjectDetails();

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy JSON:", err);
    }
  };

  const getIssuerDid = () => {
    if (!result) return "";
    const target = result.credential || result.extractedVc || result.presentation;
    if (typeof target?.issuer === "string") return target.issuer;
    if (typeof target?.issuer?.id === "string") return target.issuer.id;
    return target?.verifiablePresentation?.holder || "did:ebsi:v2:...";
  };

  const getIssuanceDate = () => {
    if (!result) return null;
    const target = result.credential || result.extractedVc || result.presentation;
    const dateStr = target?.issuanceDate || target?.validFrom || target?.verifiablePresentation?.issuanceDate;
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };

  const getExpirationDate = () => {
    if (!result) return null;
    const target = result.credential || result.extractedVc || result.presentation;
    const dateStr = target?.expirationDate || target?.validUntil;
    if (!dateStr) return null;
    try {
      return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SEO
        title="Check a digital credential"
        description="Verify an EBSI credential or an EU Digital Identity wallet presentation: its signature, its dates and whether the issuer is trusted."
        canonical="https://euindiaconnect.com/tools/credential-check"
      />
      {/* Top Bar Navigation */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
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
            <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
              EU-India Connect
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Layout Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Page Header Titles */}
        <div className="mb-8">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" /> Checked with EBSI
          </p>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Check a digital credential
          </h1>
          <p className="mt-2 text-slate-400 max-w-xl">
            Paste a verifiable credential or presentation: an EBSI JWT, or an SD-JWT from an EU Digital Identity wallet. We check its signature, its dates, and whether its issuer is on EBSI's list of trusted issuers.
          </p>
          <EbsiNote className="mt-3 text-slate-400" />
          <Link
            to="/tools/did-resolver"
            className="mt-3 inline-block text-sm font-medium text-blue-300 underline underline-offset-4 hover:text-white"
          >
            Look up an identifier (DID) instead
          </Link>
        </div>

        {/* Primary Input Panel */}
        <div className="bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-xl">
          
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-blue-500/15 border border-blue-500/25 rounded-2xl">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Verify</h2>
              <p className="text-sm text-slate-400 mt-1">
                Choose what you have, then paste it below.
              </p>
            </div>
          </div>

          {/* Verification Type Selector Dropdown */}
          <div className="mb-5">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              What are you checking?
            </label>
            <div className="relative">
              <select
                value={verifyType}
                onChange={(e) => {
                  setVerifyType(e.target.value);
                  setResult(null); // Wipe outdated configurations
                }}
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none cursor-pointer font-medium"
              >
                <option value="vc">A credential (JWT or SD-JWT)</option>
                <option value="vp">A presentation from a wallet (JWT or SD-JWT)</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-4.5 pointer-events-none" />
            </div>
          </div>

          {/* Dynamic Holder DID Input (Visible when VP mode is selected) */}
          {verifyType === "vp" && (
            <div className="mb-5 animate-in fade-in slide-in-from-top-2 duration-200">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Fingerprint className="w-3.5 h-3.5 text-blue-400" /> Holder DID (optional)
              </label>
              <input
                type="text"
                value={memberDid}
                onChange={(e) => setMemberDid(e.target.value)}
                placeholder="did:ebsi:z2dmzD81cgPx8Vki7JbuuMmFYrWPgYoy..."
                className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 font-mono text-xs"
              />
              <p className="text-[11px] text-slate-500 mt-1.5 pl-1">
                Leave blank and we read it from the presentation.
              </p>
            </div>
          )}

          {/* Token String Payload Input Textarea */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Paste the JWT
            </label>
            <textarea
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder={verifyType === "vc" ? "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJ2YyI6..." : "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3Mi..."}
              rows={6}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none font-mono text-xs leading-normal"
            />
          </div>

          {/* Execution Button Trigger */}
          <button
            onClick={handleVerify}
            disabled={!tokenInput.trim() || loading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-slate-700 disabled:to-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all shadow-lg shadow-blue-900/20 text-sm"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Checking with EBSI…
              </>
            ) : (
              <>
                <FileKey className="w-4 h-4" />
                Verify
              </>
            )}
          </button>

          {/* Dynamic Result Rendering Segment */}
          {result && (
            <div className="mt-8 animate-in fade-in duration-300">
              {result.verified ? (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-3xl overflow-hidden shadow-xl shadow-emerald-900/20">
                  
                  {/* Top Success Status Banner */}
                  <div className="bg-emerald-600/20 border-b border-emerald-500/30 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-500 rounded-xl">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-emerald-300">
                          The signature checks out
                        </h3>
                        <p className="text-xs text-emerald-200/80 font-mono">
                          {result.type === "sd-jwt" ? "SD-JWT credential: issuer signature and disclosures checked" : `${result.type === "vp" ? "Presentation" : "Credential"} checked against EBSI`}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowRawJson(!showRawJson)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-300 font-mono transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5 text-blue-400" />
                      {showRawJson ? "Hide JSON" : "Raw JSON"}
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-6">
                    {/* Identity Avatar & Subject Details */}
                    {subject && (
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shrink-0">
                          {subject.firstName?.[0] || "U"}{subject.lastName?.[0] || ""}
                        </div>
                        <div>
                          <h4 className="text-xl font-bold text-white">
                            {subject.firstName} {subject.lastName}
                          </h4>
                          <p className="text-sm text-slate-300 mt-0.5">
                            {subject.gender !== "N/A" ? subject.gender : ""} {subject.dob ? `• Born ${subject.dob}` : ""}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="px-2.5 py-0.5 bg-blue-600/30 text-blue-200 text-xs font-medium rounded-full border border-blue-500/40">
                              {subject.institution}
                            </span>
                            <span className="px-2.5 py-0.5 bg-emerald-600/30 text-emerald-200 text-xs font-medium rounded-full border border-emerald-500/40">
                              Verified Cryptographically
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    <section aria-labelledby="issuer-h">
                      <p id="issuer-h" className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Who issued it
                      </p>
                      <IssuerStanding did={getIssuerDid()} lookupPath="/tools/did-resolver" />
                      {result.type === "sd-jwt" && result.issuerKey !== "did" && (
                        <p className="text-sm leading-relaxed text-slate-300">
                          {result.issuerKey === "x509"
                            ? `Signed with the issuer's certificate (${getIssuerDid()}). Certificate issuers are not listed on EBSI, so check the name yourself.`
                            : `Signed with the keys ${getIssuerDid()} publishes on its website. Web issuers are not listed on EBSI, so check the name yourself.`}
                        </p>
                      )}
                    </section>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {subject?.personalIdentifier && (
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-blue-400" /> Personal Identifier
                          </p>
                          <p className="text-sm font-mono text-white break-all">
                            {subject.personalIdentifier}
                          </p>
                        </div>
                      )}

                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-blue-400" /> Verification Protocol
                        </p>
                        <p className="text-sm text-white font-medium">
                          {result.type === "sd-jwt"
                            ? `SD-JWT${result.disclosed?.length ? ` · shared: ${result.disclosed.join(", ")}` : ""}`
                            : result.type === "vp" ? "Verifiable Presentation (VP)" : "Verifiable Credential (VC)"}
                        </p>
                      </div>

                      {getIssuanceDate() && (
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-blue-400" /> Issued Date
                          </p>
                          <p className="text-sm text-slate-200 font-medium">
                            {getIssuanceDate()}
                          </p>
                        </div>
                      )}

                      {getExpirationDate() && (
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-blue-400" /> Valid Until
                          </p>
                          <p className="text-sm text-slate-200 font-medium">
                            {getExpirationDate()}
                          </p>
                        </div>
                      )}

                      {getIssuerDid() && (
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:col-span-2">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1 flex items-center gap-1.5">
                            <Key className="w-3.5 h-3.5 text-blue-400" /> Issuer DID
                          </p>
                          <p className="text-xs font-mono text-slate-300 break-all">
                            {getIssuerDid()}
                          </p>
                        </div>
                      )}
                    </div>

                    {result.type !== "sd-jwt" && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                      <p className="text-sm font-semibold text-white">Signed attestation</p>
                      <p className="mt-1 text-xs text-slate-400">
                        Create a public record that this credential checked out on EBSI today. Personal data in the credential is not included.
                      </p>
                      {attest.phase === "done" ? (
                        <div className="mt-3 space-y-2 text-sm">
                          <p className="text-emerald-300">
                            Created.{" "}
                            <Link to={attest.path} className="underline underline-offset-4">Open the attestation</Link>
                          </p>
                          {attest.identitySync && (
                            <p className={attest.identitySync === "verified" || attest.identitySync === "already_manually_verified" ? "text-emerald-300" : "text-amber-300"} role="status">
                              {{
                                verified: "Your linked profile identity status was updated.",
                                already_manually_verified: "Your profile is already verified by staff; that record was preserved.",
                                profile_not_linked: "Your account is not linked to a Strapi profile. Staff must link it before automatic identity verification.",
                                credential_not_approved: "This credential is valid, but its type or schema is not approved for identity verification.",
                                holder_not_bound: "The credential is valid, but a matching signed presentation is required to verify profile identity.",
                                not_configured: "Automatic profile verification is not configured yet; the signed attestation was still created.",
                                failed: "The signed attestation was created, but the profile status could not be updated. Please contact staff.",
                              }[attest.identitySync] ?? "The attestation was created, but profile identity was not updated."}
                            </p>
                          )}
                        </div>
                      ) : !signedIn ? (
                        <Link
                          to={`/auth?mode=login&next=${encodeURIComponent("/tools/credential-check")}`}
                          className="mt-3 inline-block px-4 py-2 rounded-xl bg-white text-slate-900 text-sm font-semibold"
                        >
                          Sign in to create one
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={issueAttestation}
                          disabled={attest.phase === "loading"}
                          className="mt-3 px-4 py-2 rounded-xl bg-white text-slate-900 text-sm font-semibold disabled:opacity-60"
                        >
                          {attest.phase === "loading" ? "Signing…" : "Create signed attestation"}
                        </button>
                      )}
                      {attest.phase === "error" && <p className="mt-2 text-xs text-red-300" role="alert">{attest.error}</p>}
                    </div>
                    )}

                    {/* Raw JSON Debug View */}
                    {showRawJson && (
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 relative animate-in fade-in duration-200">
                        <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-800">
                          <span className="text-xs font-mono text-slate-400 uppercase">Verification Payload Output</span>
                          <button
                            onClick={handleCopyJson}
                            className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-mono"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? "Copied" : "Copy Payload"}
                          </button>
                        </div>
                        <pre className="text-[11px] font-mono text-emerald-400 overflow-x-auto p-2 bg-slate-950 rounded-xl leading-relaxed max-h-72">
                          {JSON.stringify(result, null, 2)}
                        </pre>
                      </div>
                    )}

                  </div>
                </div>
              ) : (
                /* Verification Failed State */
                <div className="bg-slate-950 border border-red-500/40 rounded-3xl p-6 shadow-xl shadow-red-950/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-500 rounded-xl">
                      <XCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-red-300">Verification Failed</h3>
                      <p className="text-xs text-red-400/80 font-mono">Cryptographic Check Error</p>
                    </div>
                  </div>
                  <p className="text-sm text-red-200 mt-2 bg-red-950/30 p-3 rounded-xl border border-red-900/40 font-mono text-xs">
                    {result.error || "The credential or presentation envelope could not be verified against the EBSI network."}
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
