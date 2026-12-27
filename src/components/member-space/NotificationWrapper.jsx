import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ArrowRight, X } from "lucide-react";
import { API_BASE, getToken } from "../../utils/api";
import { verdictOf } from "../../utils/walletRequests";

export default function NotificationWrapper({ children }) {
  const navigate = useNavigate();
  const [activeAlert, setActiveAlert] = useState(null);

  useEffect(() => {
    // A wallet answers from someone else's phone; ask now and then whether one of our requests has an answer.
    const interval = setInterval(async () => {
      const token = getToken();
      if (!token || document.hidden) return;
      try {
        const res = await fetch(`${API_BASE}/api/ebsi/services/get-notification`, { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok || !(res.headers.get("content-type") || "").includes("application/json")) return;
        const data = await res.json();
        if (data.hasNewNotification) setActiveAlert(data.notification);
      } catch {
        // Try again at the next tick.
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const routeToVerifierHub = () => {
    if (!activeAlert) return;
    const { vpJwt, memberDid } = activeAlert.extractedData ?? {};
    if (vpJwt) {
      sessionStorage.setItem("autofill_type", "vp");
      sessionStorage.setItem("autofill_vpJwt", vpJwt);
      if (memberDid) sessionStorage.setItem("autofill_memberDid", memberDid);
      else sessionStorage.removeItem("autofill_memberDid");
    }
    setActiveAlert(null);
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
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">{activeAlert.credential} received</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  The person you asked has shared it from their wallet. {verdictOf(activeAlert).label === "Received" ? "Check its issuer and signature on EBSI." : `${verdictOf(activeAlert).label}: ${verdictOf(activeAlert).note}`}
                </p>
              </div>
            </div>
            <button onClick={() => setActiveAlert(null)} className="text-slate-500 hover:text-slate-300"><X className="w-4 h-4" /></button>
          </div>
          
          <button
            onClick={routeToVerifierHub}
            className="mt-4 w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white rounded-xl transition-all"
          >
            See the details <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {children}
    </div>
  );
}
