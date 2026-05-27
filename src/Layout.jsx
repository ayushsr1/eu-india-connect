import { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/common/BackToTop";
import CookieConsent from "./components/common/CookieConsent";
import { trackPageView } from "./content/analytics";

export default function Layout() {
  const [openMenu, setOpenMenu] = useState(null);
  const [lockedMenu, setLockedMenu] = useState(null);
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

  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans">
      <BackToTop />
      <CookieConsent />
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
      <Footer />
    </div>
  );
}