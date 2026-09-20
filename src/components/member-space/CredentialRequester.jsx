import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BadgeCheck, FileCode2, Copy, Check, Link } from "lucide-react";
import schemasData from "../../../api/ebsi/services/schemas.json";

// Dynamically generate the services array from schemas.json
const EBSI_SERVICES = Object.entries(schemasData).map(([id, schema]) => ({
  id,
  name: schema.name,
  schemaId: schema.schema_id,
  format: schema.format || "jwt_vc_json"
}));

export default function CredentialRequester() {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState(EBSI_SERVICES[0] || { id: "", name: "", schemaId: "" });
  const [copied, setCopied] = useState(false);

  // Compile path session link (supports both schema key and base64 encoded token)
  const clientSessionUrl = `${window.location.origin}/member-space/candidate-screen/verify-session/${selectedService.id}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(clientSessionUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Clipboard operational failure:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
          <button onClick={() => navigate("/member-space")} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Member Space
          </button>
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-blue-500" />
            <span className="text-xs text-slate-400 font-semibold">EU-India Connect</span>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">
            ● VaaS Operator Control Panel
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Generate Verification Session</h1>
          <p className="mt-2 text-slate-400">Select a target EBSI credential configuration to deploy an automated, cross-platform client verification link.</p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-blue-500/15 border border-blue-500/25 rounded-2xl">
              <FileCode2 className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Dynamic Service Configurator</h2>
              <p className="text-sm text-slate-400 mt-1">
                Loaded {EBSI_SERVICES.length} verified EBSI credential models from central registry.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Select Document Service Template ({EBSI_SERVICES.length} Schemas Available)
            </label>
            <select
              value={selectedService.id}
              onChange={(e) => {
                const found = EBSI_SERVICES.find((s) => s.id === e.target.value);
                if (found) setSelectedService(found);
              }}
              className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-4 py-3.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer font-medium"
            >
              {EBSI_SERVICES.map((srv) => (
                <option key={srv.id} value={srv.id} className="bg-slate-900 text-slate-200">
                  {srv.name} ({srv.id})
                </option>
              ))}
            </select>
          </div>

          {/* Schema Metadata Card */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">            
              <div>
                <span className="text-slate-500 uppercase block mb-1">Credential Format</span>
                <span className="text-emerald-400 uppercase">{selectedService.format}</span>
              </div>
            </div>
          </div>

          {/* Shareable Link Output */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div>
              <p className="text-xs uppercase font-semibold text-slate-500 mb-1.5 tracking-wider flex items-center gap-1.5">
                <Link className="w-3.5 h-3.5 text-blue-400" /> Shareable Candidate Session URL
              </p>
              <p className="text-sm font-mono text-slate-300 break-all bg-slate-900/50 p-3 rounded-xl border border-slate-800/80">
                {clientSessionUrl}
              </p>
            </div>
            
            <button
              onClick={copyToClipboard}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl transition-all text-sm w-full sm:w-auto"
            >
              {copied ? (
                <><Check className="w-4 h-4 text-emerald-400" /> Copied Session Link</>
              ) : (
                <><Copy className="w-4 h-4" /> Copy Verification Link</>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
