export function getRegionFromHostname() {
  if (typeof window === "undefined") return null;
  const hostname = window.location.hostname;
  
  // Subdomain detection
  if (hostname.startsWith("nordics.")) {
    return "nordics";
  }
  
  // Local development fallback
  const params = new URLSearchParams(window.location.search);
  if (params.get("region") === "nordics") {
    return "nordics";
  }
  
  return null;
}
