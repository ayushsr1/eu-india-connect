import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../assets/images/Logo.png";

const NavItem = ({ label, menuId, openMenu, setOpenMenu, lockedMenu, setLockedMenu, children }) => {
  const isOpen = openMenu === menuId;

const NAV_LINKS = [
  {
    title: "TRADE & ECONOMY",
    links: [
      { name: "Overview", path: "/trade-and-economy/eu-india-trade" },
      { name: "Investment", path: "/trade-and-economy/investment-flows" },
      { name: "Market Access", path: "/trade-and-economy/market-access" },
    ],
  },
  {
    title: "FRAMEWORK & POLICY",
    links: [
      { name: "Strategic Agenda", path: "/framework-and-policy/strategic-agenda" },
      { name: "Policy Briefs", path: "/framework-and-policy/policy-briefs" },
      { name: "Timeline", path: "/framework-and-policy/partnership-timeline" },
    ],
  },
  // Add Talent & Innovation here too...
  {
    title: "TALENT & INNOVATION",
    links: [
      { name: "Global Mobility", path: "/talent-and-innovation/global-mobility" },
      { name: "People to People", path: "/talent-and-innovation/people-to-people" },
      { name: "Research & Innovation", path: "/talent-and-innovation/research-and-innovation" },
    ],
  },  
];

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
          ? "bg-white/90 backdrop-blur-md shadow-md py-2 border-b border-border"
          : "bg-primary py-4 shadow-lg"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between text-sm font-medium w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="EU–India Hub"
            className={`h-11 md:h-14 w-auto transition-all duration-300 ${scrolled ? "scale-95" : ""}`}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className={`hidden md:flex items-center gap-6 font-medium ${scrolled ? "text-secondary" : "text-white"}`}>
          <Link
            to="/"
            className={`group relative py-4 px-2 transition-colors hover:text-accent"}`}
          >
            Home
            <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-accent transition-all duration-400 group-hover:w-full" />
          </Link>

          <NavItem 
            label="Trade and Economy" 
            menuId="economic" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/trade-and-economy/eu-india-trade" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">EU-India Trade Overview</Link>
            <Link to="/trade-and-economy/investment-flows" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Investment Flows</Link>
            <Link to="/trade-and-economy/market-access" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Market Access</Link>
          </NavItem>

          <NavItem 
            label="Framework and Policy" 
            menuId="framework" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/framework-and-policy/strategic-agenda" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Strategic Agenda 2030</Link>
            <Link to="/framework-and-policy/policy-briefs" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Policy Briefs</Link>
            <Link to="/framework-and-policy/partnership-timeline" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Partnership Timeline</Link>
          </NavItem>

          <NavItem 
            label="Talent and Innovation" 
            menuId="talent" 
            openMenu={openMenu} 
            setOpenMenu={setOpenMenu} 
            lockedMenu={lockedMenu} 
            setLockedMenu={setLockedMenu}
          >
            <Link to="/talent-and-innovation/global-mobility" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Global Mobility</Link>
            <Link to="/talent-and-innovation/people-to-people" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">People to People</Link>
            <Link to="/talent-and-innovation/research-and-innovation" className="block px-6 py-2.5 text-sm hover:bg-surface hover:text-accent transition-colors">Research & Innovation</Link>
          </NavItem>

          <Link
          to="/About-Us"
          className="group relative py-4 px-2 transition-colors hover:text-accent text-inherit"
          >
            About Us
            <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-accent transition-all duration-400 group-hover:w-full" />
          </Link>

        <Link
          to="/Contact-Us"
          className="group relative py-4 px-2 transition-colors hover:text-accent text-inherit"
        >
          Contact Us
          <span className="absolute left-0 bottom-1.5 h-0.5 w-0 bg-accent transition-all duration-400 group-hover:w-full" />
        </Link>          
        </div>

        {/* Search */}
        <div className={`hidden md:flex items-center rounded-gov shadow-inner w-64 transition-all ${
          scrolled 
            ? "bg-gray-100 border border-border" : "bg-white/10 backdrop-blur" 
        }`}>
          <input
            type="text"
            placeholder="Search FTA..."
            className={`flex-1 bg-transparent px-4 py-2 text-sm outline-none ${
              scrolled ? "text-secondary" : "text-white placeholder:text-white/60"
            }`}
          />
          <button className={"p-2.5 bg-accent text-white rounded-r-gov hover:brightness-110 transition"}>
            🔍
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden text-3xl ${scrolled ? "text-secondary" : "text-white"}`}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border py-6 px-6 shadow-2xl animate-fade-in overflow-y-auto max-h-[80vh]">
          <div className="flex flex-col gap-6">
            {/* Home Link */}
            <Link 
              to="/" 
              onClick={() => setMobileOpen(false)} 
              className="text-lg font-bold text-primary hover:text-accent transition-colors"
            >
              Home
            </Link>

            {/* Categories Mapped Automatically */}
            {NAV_LINKS.map((category) => (
              <div key={category.title} className="border-t border-border pt-4">
                <p className="text-[10px] font-bold tracking-widest text-accent mb-3 uppercase">
                  {category.title}
                </p>
                <div className="flex flex-col gap-3 pl-2">
                  {category.links.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className="text-secondary hover:text-accent border-l-2 border-transparent hover:border-accent pl-3 transition-all"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {/* About & Contact */}
            <div className="border-t border-border pt-4 flex flex-col gap-4">
              <Link to="/About-Us" onClick={() => setMobileOpen(false)} className="hover:text-accent">About Us</Link>
              <Link to="/Contact-Us" onClick={() => setMobileOpen(false)} className="hover:text-accent">Contact Us</Link>
            </div>
          </div>
        </div>
)}
    </div>
  );
}