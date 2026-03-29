import { useState, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import BackToTop from "./components/common/BackToTop";
import ScrollProgress from "./components/common/ScrollProgress";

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

  // Scroll to top + smooth behavior
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <BackToTop />
      <Header />
      <div className="sticky top-0 z-[999] w-full" ref={navRef}>
        <Navbar
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          lockedMenu={lockedMenu}
          setLockedMenu={setLockedMenu}
        />
        <ScrollProgress />
      </div>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}