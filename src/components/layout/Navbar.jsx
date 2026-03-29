import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../assets/images/Logo.png";

const NavItem = ({ label, menuId, openMenu, setOpenMenu, lockedMenu, setLockedMenu, children }) => {
  const isOpen = openMenu === menuId;

  return (
    <div
      className="relative"
      onMouseEnter={() => !lockedMenu && setOpenMenu(menuId)}
      onMouseLeave={() => !lockedMenu && setOpenMenu(null)}
    >
      <button
        onClick={() => {
          if (lockedMenu === menuId) {
            setLockedMenu(null);
            setOpenMenu(null);
          } else {
            setLockedMenu(menuId);
            setOpenMenu(menuId);
          }
        }}
        className="group relative py-4 px-2 text-sm font-medium flex items-center gap-1 transition-colors"
      >
        {label}
        <span className="text-xs transition-transform duration-300 group-hover:rotate-180">▾</span>
        <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-orange-400 transition-all duration-400 group-hover:w-full" />
      </button>

      {isOpen && <div className="absolute left-0 top-full h-4 bg-transparent w-full" />}

      {isOpen && (
        <div 
          className="absolute left-0 top-full mt-2 w-64 bg-white border border-gray-100 shadow-xl rounded-2xl py-3 text-gray-900 z-50"
          onMouseEnter={() => setOpenMenu(menuId)}
        > 
          {children}
        </div>
      )}
    </div>
  );
};

export default function Navbar({
  openMenu,
  setOpenMenu,
  lockedMenu,
  setLockedMenu,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-[999] w-full transition-all duration-500 ${
        scrolled
          ? "bg-blue-400/50 backdrop-blur-md shadow-md py-2 border-b border-blue-300/30"
          : "bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-700 py-4 shadow-lg"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-6 flex items-center justify-between text-sm font-medium w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="EU–India Hub"
            className={`h-11 md:h-14 w-auto transition-all duration-300 ${scrolled ? "scale-95" : ""}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className={`hidden md:flex items-center gap-7 font-medium ${scrolled ? "text-white" : "text-white"}`}>
          <Link
            to="/"
            className={`group relative py-4 px-2 transition-colors ${scrolled ? "hover:text-orange-500" : "hover:text-orange-300"}`}
          >
            Home
            <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-orange-400 transition-all duration-400 group-hover:w-full" />
          </Link>

          <NavItem 
            label="Trade and Economy" 
            menuId="economic" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/trade-and-economy/eu-india-trade" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">EU-India Trade Overview</Link>
            <Link to="/trade-and-economy/investment-flows" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Investment Flows</Link>
            <Link to="/trade-and-economy/market-access" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Market Access</Link>
          </NavItem>

          <NavItem 
            label="Framework and Policy" 
            menuId="framework" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/framework-and-policy/strategic-agenda" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Strategic Agenda 2030</Link>
            <Link to="/framework-and-policy/policy-briefs" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Policy Briefs</Link>
            <Link to="/framework-and-policy/partnership-timeline" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Partnership Timeline</Link>
          </NavItem>

          <NavItem 
            label="Talent and Innovation" 
            menuId="talent" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/talent-and-innovation/global-mobility" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Global Mobility</Link>
            <Link to="/talent-and-innovation/people-to-people" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">People to People</Link>
            <Link to="/talent-and-innovation/research-and-innovation" className="block px-6 py-2.5 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">Research & Innovation</Link>
          </NavItem>

          <Link
            to="/About-Us"
            className={`group relative py-4 px-2 transition-colors ${scrolled ? "hover:text-orange-500" : "hover:text-orange-300"}`}
          >
            About Us
            <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-orange-400 transition-all duration-400 group-hover:w-full" />
          </Link>

          <Link
            to="/Contact-Us"
            className={`group relative py-4 px-2 transition-colors ${scrolled ? "hover:text-orange-500" : "hover:text-orange-300"}`}
          >
            Contact Us
            <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-orange-400 transition-all duration-400 group-hover:w-full" />
          </Link>
        </div>

        {/* Search */}
        <div className={`hidden md:flex items-center rounded-full shadow-inner w-64 lg:w-72 transition-all ${
          scrolled 
            ? "bg-gray-100 border border-gray-200" 
            : "bg-white/20 backdrop-blur"
        }`}>
          <input
            type="text"
            placeholder="Search FTA..."
            className={`flex-1 bg-transparent px-5 py-2.5 text-sm outline-none placeholder:text-gray-500 ${
              scrolled ? "text-gray-800" : "text-white placeholder:text-white/60"
            }`}
          />
          <button className={`p-3 rounded-full mx-0.25 transition ${
            scrolled 
              ? "bg-orange-500 hover:bg-orange-600 text-white" 
              : "bg-orange-500/80 hover:bg-orange-600 text-white"
          }`}>
            🔍
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden text-3xl transition-colors ${scrolled ? "text-gray-700" : "text-white"}`}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-6 px-6 shadow-xl">
          <div className="flex flex-col gap-4 text-base font-medium text-gray-800">
            <Link to="/" onClick={() => setMobileOpen(false)} className="hover:text-orange-600 transition-colors">Home</Link>
            <div className="border-t border-gray-100 pt-2">
              <p className="text-xs font-mono text-orange-500 mb-2">TRADE & ECONOMY</p>
              <Link to="/trade-and-economy/eu-india-trade" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">EU-India Trade Overview</Link>
              <Link to="/trade-and-economy/investment-flows" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Investment Flows</Link>
              <Link to="/trade-and-economy/market-access" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Market Access</Link>
            </div>
            <div className="border-t border-gray-100 pt-2">
              <p className="text-xs font-mono text-orange-500 mb-2">FRAMEWORK & POLICY</p>
              <Link to="/framework-and-policy/strategic-agenda" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Strategic Agenda 2030</Link>
              <Link to="/framework-and-policy/policy-briefs" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Policy Briefs</Link>
              <Link to="/framework-and-policy/partnership-timeline" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Partnership Timeline</Link>
            </div>
            <div className="border-t border-gray-100 pt-2">
              <p className="text-xs font-mono text-orange-500 mb-2">TALENT & INNOVATION</p>
              <Link to="/talent-and-innovation/global-mobility" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Global Mobility</Link>
              <Link to="/talent-and-innovation/people-to-people" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">People to People</Link>
              <Link to="/talent-and-innovation/research-and-innovation" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Research & Innovation</Link>
            </div>
            <div className="border-t border-gray-100 pt-3">
              <Link to="/About-Us" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">About Us</Link>
              <Link to="/Contact-Us" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-orange-600">Contact Us</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}