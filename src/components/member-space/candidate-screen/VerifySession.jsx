import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import QRCode from "qrcode";
import { ShieldCheck, QrCode, Smartphone, ExternalLink, Copy, Check } from "lucide-react";
import schemasData from "../../../../api/ebsi/services/schemas.json";

export default function VerifySession() {
  const { sessionId } = useParams(); // Dynamic URL path parameter
  const canvasRef = useRef(null);

  const [schemaId, setSchemaId] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [sameDeviceUrl, setSameDeviceUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    try {
      if (!sessionId) throw new Error("Missing session ID parameter");

      // 1. Direct key match from schemas.json
      if (schemasData[sessionId]) {
        setSchemaId(schemasData[sessionId].schema_id);
        setServiceName(schemasData[sessionId].name);
        setError(false);
        return;
      }

      // 2. Base64 payload decoding fallback
      let base64 = sessionId.replace(/-/g, "+").replace(/_/g, "/");
      while (base64.length % 4) base64 += "=";
      
      const parsedData = JSON.parse(atob(base64));
      
      if (!parsedData.s) throw new Error("Invalid Session Metadata Payload Context");
      
      setSchemaId(parsedData.s);
      setServiceName(parsedData.n || "EBSI Verifiable Credential");
      setError(false);
    } catch (e) {
      console.error("Path processing structural decoding mismatch error:", e);
      setError(true);
    }
  }, [sessionId]);

  useEffect(() => {
    if (!schemaId) return;

    const baseDomain = window.location.origin;

    // 1. Same-Device Flow [3.1]: Mobile switching utilizing client redirect targets
    const sameDevicePayload = "openid4vp://" +
      `?client_id=${encodeURIComponent(baseDomain + "/callback-page")}` +
      `&response_type=vp_token` +
      `&response_mode=fragment` +
      `&presentation_definition_uri=${encodeURIComponent(baseDomain + "/api/ebsi/definition?schema=" + schemaId)}`;
    
    setSameDeviceUrl(sameDevicePayload);

    // 2. Cross-Device Flow [3.2]: Minimal matrix footprint using RFC9101 Request Object query configurations
    const crossDevicePayload = "openid4vp://" +
      `?client_id=${encodeURIComponent(baseDomain)}` +
      `&request_uri=${encodeURIComponent(baseDomain + "/api/ebsi/request-object?schema=" + schemaId)}`;

    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        crossDevicePayload,
        {
          width: 240,
          margin: 2,
          color: { dark: "#f8fafc", light: "#020617" }
        },
        (err) => {
          if (err) console.error("QR Rendering Loop Exception:", err);
        }
      );
    }
  }, [schemaId]);

  const copySameDeviceLink = async () => {
    try {
      await navigator.clipboard.writeText(sameDeviceUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Clipboard pipeline blocked:", err);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-red-400 font-mono text-sm px-4 text-center">
        ❌ Error: Invalid, expired, or structural session token identification.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-slate-900/80 border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-2xl">
        
        {/* Verification Status Header Title */}
        <div className="flex items-center gap-3.5 border-b border-slate-800 pb-5 mb-6">
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">Identity Gateway Authentication</h1>
            <p className="text-xs text-blue-400 font-mono mt-0.5">{serviceName}</p>
          </div>
        </div>

        <p className="text-sm text-slate-300 mb-6 leading-relaxed">
          Please authorize transmission logs of your verifiable credential records to link authentication layers securely with <span className="text-blue-400 font-semibold">euindiaconnect.com</span>.
        </p>

        {/* Dynamic Presentation Layout Framework Split Channel Tunnels */}
        <div className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            
            {/* FLOW 1: Same-Device Handheld Direct Link Option [3.1] */}
            <div className="p-5 bg-slate-950 border border-slate-800/80 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  <Smartphone className="w-4 h-4 text-blue-400" /> Option A: Direct Open Link
                </div>
                <p className="text-xs text-slate-400 mb-4 leading-normal">
                  If you are running a compatible wallet app natively on this handheld device, launch it directly:
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={sameDeviceUrl}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl transition-all text-sm shadow-md text-center"
                >
                  <ExternalLink className="w-4 h-4" /> Open Identity Wallet App
                </a>
                <button
                  onClick={copySameDeviceLink}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-400 rounded-xl font-mono transition-all"
                >
                  {copied ? <span className="text-emerald-400">✔ String Copied!</span> : "Copy OpenID Intent String"}
                </button>
              </div>
            </div>

            {/* FLOW 2: Cross-Device Desktop Monitor Scanning Option [3.2] */}
            <div className="p-5 bg-slate-950 border border-slate-800/80 rounded-2xl flex flex-col items-center text-center justify-center">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                <QrCode className="w-4 h-4 text-orange-400" /> Option B: Scan Matrix Code
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl mb-3">
                <canvas ref={canvasRef}></canvas>
              </div>
              <p className="text-[11px] text-slate-500 max-w-xs leading-normal">
                Scan using a separate physical camera client to link profiles over the public internet network securely.
              </p>
            </div>

          </div>        
        </div>
      </div>
    </div>
  );
}
