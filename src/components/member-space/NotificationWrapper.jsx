import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ArrowRight, X } from "lucide-react";

export default function NotificationWrapper({ children }) {
  const navigate = useNavigate();
  const [activeAlert, setActiveAlert] = useState(null);

  useEffect(() => {
    // Poll our in-memory notification checker API every 3 seconds
    const interval = setInterval(async () => {
      try {
        let res = await fetch("/api/ebsi/services/get-notification");
        const contentType = res.headers.get("content-type") || "";
        
        if (import.meta.env.DEV && !contentType.includes("application/json")) {
          // Dev only: fall back to the local backend on port 1337 if the dev proxy doesn't handle it
          try {
            res = await fetch("http://localhost:1337/api/ebsi/services/get-notification");
          } catch {
            return;
          }
        }

        if (!res.ok) return;

        const text = await res.text();
        if (!text || text.trim().startsWith("<")) return;

        const data = JSON.parse(text);

        if (data.hasNewNotification) {
          setActiveAlert(data.notification);
        }
      } catch {
        // Silent catch for background notification poll
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const routeToVerifierHub = () => {
    if (!activeAlert) return;
    
    // Save tokens inside sessionStorage right before routing
    if (activeAlert.extractedData) {
      if (activeAlert.extractedData.type) {
        sessionStorage.setItem("autofill_type", activeAlert.extractedData.type);
      }
      if (activeAlert.extractedData.vpJwt) {
        sessionStorage.setItem("autofill_vpJwt", activeAlert.extractedData.vpJwt);
      }
      if (activeAlert.extractedData.memberDid) {
        sessionStorage.setItem("autofill_memberDid", activeAlert.extractedData.memberDid);
      }
    }
    
    setActiveAlert(null); // Clear active alert state parameters
    
    // Seamless navigation straight to verifier page
    navigate("/member-space/credential-verifier"); 
  };

  return (
    <div className="relative min-h-screen">
      {/* Visual Slide-in Notification Portal Card Bar */}
      {activeAlert && (
        <div className="fixed bottom-6 right-6 max-w-md w-full bg-slate-900 border border-blue-500/40 rounded-2xl p-5 shadow-2xl z-[9999] animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-start justify-between">
            <div className="flex gap-3">
              <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 shrink-0">
                <Bell className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">EUDI Wallet Action Detected!</h4>
                <p className="text-xs text-slate-400 mt-0.5 font-mono">Status: {activeAlert.status}</p>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">A candidate has successfully responded to your tracking request payload parameters.</p>
              </div>
            </div>
            <button onClick={() => setActiveAlert(null)} className="text-slate-500 hover:text-slate-300"><X className="w-4 h-4" /></button>
          </div>
          
          <button
            onClick={routeToVerifierHub}
            className="mt-4 w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white rounded-xl transition-all"
          >
            Load into Verifier Hub <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {children}
    </div>
  );
}
