import { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/common/BackToTop";
import CookieConsent from "./components/common/CookieConsent";
import Chatbot from "./components/Chatbot";
import { trackPageView } from "./content/analytics";

export default function Layout() {
  const [openMenu, setOpenMenu] = useState(null);
  const [lockedMenu, setLockedMenu] = useState(null);
  // Tracks when the minimized cookie widget is visible at bottom-right
  const [cookieBannerActive, setCookieBannerActive] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  // Close dropdown outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setLockedMenu(null);
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
      } catch (err) {
        // Safe fallback
      }
    };

    document.addEventListener("click", handleSamePageClick);
    return () => document.removeEventListener("click", handleSamePageClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans">
      <BackToTop />
      <CookieConsent onVisibilityChange={setCookieBannerActive} />

      <div className="sticky top-0 z-[999] w-full" ref={navRef}>
        <Navbar
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          lockedMenu={lockedMenu}
          setLockedMenu={setLockedMenu}
        />
      </div>
      <main id="main-content" className="flex-1 w-full">
        <Outlet />
      </main>
      <Chatbot cookieBannerActive={cookieBannerActive} />
      <Footer />
    </div>
  );
}