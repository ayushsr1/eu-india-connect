import { useEffect, useState } from "react";
import { apiJson } from "./api";

// Whether this deployment can query India's GSTN and DGFT registers (they need API Setu keys).
// Asked once per page load and shared by every component that needs it.
let connected;

export function useIndiaRegisters() {
  const [isConnected, setConnected] = useState(false);
  useEffect(() => {
    let live = true;
    connected ??= apiJson("/api/company-check?registers=1").then((r) => r?.india === true).catch(() => false);
    connected.then((value) => live && setConnected(value));
    return () => {
      live = false;
    };
  }, []);
  return isConnected;
}

export const GST_SEARCH_URL = "https://services.gst.gov.in/services/searchtp";
export const IEC_SEARCH_URL = "https://www.dgft.gov.in/CP/?opt=view-any-ice";
