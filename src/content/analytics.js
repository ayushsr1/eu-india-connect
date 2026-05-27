export const GA_MEASUREMENT_ID = "G-YXV5ZRSF4X";

/**
 * Dynamically injects Google Analytics script tags into the page header.
 * Only called if user grants consent.
 */
export function initializeGA() {
  if (typeof window === "undefined") return;

  // Prevent duplicate script injection
  if (document.getElementById("google-tag-manager")) return;

  // 1. Create script tag for gtag.js
  const scriptEl = document.createElement("script");
  scriptEl.id = "google-tag-manager";
  scriptEl.async = true;
  scriptEl.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(scriptEl);

  // 2. Initialize dataLayer and window.gtag
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  // 3. Configure Google Analytics
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
    anonymize_ip: true, // Enhances user privacy and compliance
  });

  console.log("Google Analytics 4 dynamically loaded and initialized.");
}

/**
 * Tracks a page view event inside Single Page Application (SPA) routing.
 * @param {string} path - The relative URL path (e.g. '/about-us')
 */
export function trackPageView(path) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: path,
    });
  }
}
