import { useEffect, useState } from "react";
import { apiJson } from "./api";
import { applyToken } from "./membership";

const CHECKOUT_SRC = "https://checkout.razorpay.com/v1/checkout.js";

let configRequest = null;

// Whether online payment is configured on the server, and at what price.
export function usePaymentConfig() {
  const [config, setConfig] = useState(null);
  useEffect(() => {
    let live = true;
    configRequest ??= apiJson("/api/payments/config").catch(() => ({ enabled: false }));
    configRequest.then((c) => live && setConfig(c));
    return () => {
      live = false;
    };
  }, []);
  return config;
}

export const fmtPrice = (amount, currency) =>
  new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-GB", { style: "currency", currency, minimumFractionDigits: amount % 100 ? 2 : 0 }).format(amount / 100);

let scriptRequest = null;
function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  scriptRequest ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = CHECKOUT_SRC;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => {
      scriptRequest = null;
      reject(new Error("The payment window could not be loaded. Check your connection and try again."));
    };
    document.body.appendChild(script);
  });
  return scriptRequest;
}

// Opens Razorpay Checkout for one membership period. Resolves with the confirmed membership
// once the server has verified the payment, or with null if the window was closed.
export async function payForMembership({ plan, email }) {
  const [order] = await Promise.all([apiJson("/api/payments/order", { method: "POST", body: { plan }, auth: true }), loadCheckout()]);

  return new Promise((resolve, reject) => {
    const checkout = new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: "EU–India Connect",
      description: `Membership, ${order.days} days`,
      prefill: email ? { email } : undefined,
      theme: { color: "#0F2A72" },
      handler: async (response) => {
        try {
          const result = await apiJson("/api/payments/verify", { method: "POST", body: response, auth: true });
          applyToken(result.token);
          resolve(result.user);
        } catch (err) {
          reject(err);
        }
      },
      modal: { ondismiss: () => resolve(null) },
    });
    checkout.on("payment.failed", () => {
      // Checkout shows the failure itself and lets the payer retry in the same window.
    });
    checkout.open();
  });
}
