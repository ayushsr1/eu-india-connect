import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CookieConsent from "./components/common/CookieConsent";
import Chatbot from "./components/Chatbot";
import Guide from "./components/guide/Guide";
import WelcomeModal from "./components/guide/WelcomeModal";
import { trackPageView } from "./content/analytics";

export default function Layout() {
  // Tracks when the minimized cookie widget is visible at bottom-right
  const [cookieBannerActive, setCookieBannerActive] = useState(false);
  // The welcome guide waits until the visitor has answered the cookie notice.
  const [cookiePending, setCookiePending] = useState(true);
  const location = useLocation();

  // Scroll to top + smooth behavior + track page views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    trackPageView(location.pathname);
  }, [location.pathname]);

  // Global click listener to handle clicking a link for the current page
  useEffect(() => {
    const handleSamePageClick = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Ignore external links, mailto, tel, etc.
      if (href.startsWith("http") && !href.startsWith(window.location.origin)) return;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) return;

      try {
        const targetUrl = new URL(href, window.location.origin);
        const targetPathname = targetUrl.pathname.replace(/\/$/, "") || "/";
        const currentPathname = window.location.pathname.replace(/\/$/, "") || "/";

        if (targetPathname === currentPathname && !targetUrl.hash) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } catch {
        // Safe fallback
      }
    };

    document.addEventListener("click", handleSamePageClick);
    return () => document.removeEventListener("click", handleSamePageClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-paper font-sans text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[3000] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <CookieConsent onVisibilityChange={setCookieBannerActive} onPendingChange={setCookiePending} />
      <WelcomeModal paused={cookiePending} />

      <Navbar />
      <main id="main-content" className="flex-1 w-full">
        <Outlet />
      </main>
      <Chatbot cookieBannerActive={cookieBannerActive} />
      <Guide />
      <Footer />
    </div>
  );
}