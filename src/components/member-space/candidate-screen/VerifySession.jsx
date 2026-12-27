import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import QRCode from "qrcode";
import { CircleCheck, Clock, Loader2, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import { API_BASE } from "../../../utils/api";

async function readStatus(id) {
  try {
    const res = await fetch(`${API_BASE}/api/wallet-requests/${encodeURIComponent(id)}/public`);
    if (res.status === 404) return { phase: "invalid" };
    if (!res.ok) return null;
    const data = await res.json();
    return { phase: data.status, name: data.name, expiresAt: data.expiresAt };
  } catch {
    return null;
  }
}

// The page a request link opens, for the person asked: share one credential from their wallet.
export default function VerifySession() {
  const { sessionId } = useParams();
  const canvasRef = useRef(null);
  const [state, setState] = useState({ phase: "loading" });

  useEffect(() => {
    let live = true;
    readStatus(sessionId).then((next) => live && setState((prev) => next ?? (prev.phase === "loading" ? { phase: "error" } : prev)));
    return () => {
      live = false;
    };
  }, [sessionId]);

  // Sharing happens in the wallet app; this page notices when it is done.
  const waiting = state.phase === "waiting";
  useEffect(() => {
    if (!waiting) return undefined;
    let live = true;
    const timer = setInterval(() => {
      if (!document.hidden) readStatus(sessionId).then((next) => live && next && setState(next));
    }, 5000);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, [waiting, sessionId]);

  const origin = typeof window === "undefined" ? "" : window.location.origin;
  const walletUrl =
    "openid4vp://" +
    `?client_id=${encodeURIComponent(origin)}` +
    `&request_uri=${encodeURIComponent(`${origin}/api/ebsi/request-object?request=${encodeURIComponent(sessionId)}`)}`;

  useEffect(() => {
    if (!waiting || !canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, walletUrl, { width: 220, margin: 1, color: { dark: "#0B1220", light: "#FFFFFF" } }, () => {});
  }, [waiting, walletUrl]);

  return (
    <div className="min-h-[70vh] bg-paper-2 py-12">
      <div className="wrap max-w-3xl">
        <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-200/70 sm:p-10">
          {state.phase === "loading" && (
            <p className="flex items-center gap-2 text-ink-600">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Opening the request…
            </p>
          )}

          {(state.phase === "invalid" || state.phase === "error") && (
            <>
              <h1 className="display text-[28px] text-ink">{state.phase === "invalid" ? "This link is not valid" : "This request could not be opened"}</h1>
              <p className="mt-3 text-[17px] text-ink-600">
                {state.phase === "invalid"
                  ? "It may be mistyped or out of date. Ask the person who sent it for a new link."
                  : "Please try again in a minute."}
              </p>
            </>
          )}

          {state.phase === "expired" && (
            <>
              <h1 className="display text-[28px] text-ink">This request has expired</h1>
              <p className="mt-3 text-[17px] text-ink-600">Ask the person who sent it for a new link.</p>
            </>
          )}

          {state.phase === "received" && (
            <div className="text-center">
              <CircleCheck className="mx-auto h-14 w-14 text-verified" aria-hidden="true" />
              <h1 className="display mt-4 text-[30px] text-ink">Sent</h1>
              <p className="mt-2 text-[17px] text-ink-600">Your {state.name} has been shared with the person who asked. You can close this page.</p>
            </div>
          )}

          {waiting && (
            <>
              <p className="eyebrow">A request sent through EU–India Connect</p>
              <h1 className="display mt-3 text-[clamp(1.8rem,3.4vw,2.4rem)] text-ink">Share your {state.name}</h1>
              <p className="mt-3 text-[17px] leading-relaxed text-ink-600">
                Someone has asked you to share this credential from your digital identity wallet. Only they receive it, and nothing is shared until you approve it in your
                wallet.
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="flex flex-col rounded-2xl bg-paper-2 p-5 ring-1 ring-ink-200/70">
                  <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-500">
                    <Smartphone className="h-4 w-4" aria-hidden="true" /> On this phone
                  </p>
                  <p className="mt-2 text-[15px] text-ink-600">If your wallet app is on this device, open it directly.</p>
                  <a href={walletUrl} className="btn-ink mt-auto justify-center pt-3">
                    Open my wallet
                  </a>
                </div>
                <div className="flex flex-col items-center rounded-2xl bg-paper-2 p-5 text-center ring-1 ring-ink-200/70">
                  <p className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-500">
                    <QrCode className="h-4 w-4" aria-hidden="true" /> On a computer
                  </p>
                  <canvas ref={canvasRef} className="mt-3 rounded-xl" aria-label="QR code to scan with your wallet app" role="img" />
                  <p className="mt-2 text-[14px] text-ink-500">Scan it with your wallet app.</p>
                </div>
              </div>

              <p className="mt-6 flex items-center gap-2 text-[15px] text-ink-600" role="status">
                <Clock className="h-4 w-4 text-saffron-600" aria-hidden="true" />
                Waiting for your wallet. This page updates by itself.
              </p>
              <p className="mt-4 flex gap-2 border-t border-rule pt-4 text-[13px] leading-relaxed text-ink-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-verified" aria-hidden="true" />
                Works with wallets that support OpenID4VP and EBSI credentials. The link can be used once, until{" "}
                {new Date(state.expiresAt).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
