export function getPillarFromHostname() {
  if (typeof window === "undefined") return null;
  const hostname = window.location.hostname;
  
  const pillars = ["sustainability", "tech", "security", "people", "global"];
  
  // 1. Subdomain detection (Disabled for now - uncomment for later expansion)
  /*
  for (const pillar of pillars) {
    if (hostname.startsWith(`${pillar}.`)) {
      return pillar;
    }
  }
  */
  
  // 2. Local development fallback (both ?pillar= and ?region=)
  const params = new URLSearchParams(window.location.search);
  const paramValue = params.get("pillar") || params.get("region");
  if (pillars.includes(paramValue)) {
    return paramValue;
  }
  
  // Legacy mappings (Disabled)
  /*
  if (paramValue === "nordics") {
    return "sustainability";
  }
  if (hostname.startsWith("nordics.")) {
    return "sustainability";
  }
  */
  
  return null;
}

// Keep the old function as an alias to avoid breaking imports
export function getRegionFromHostname() {
  return getPillarFromHostname();
}
