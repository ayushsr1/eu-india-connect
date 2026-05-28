import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "../../assets/images/Logo.webp";

// 1. DATA: Move this to the very top, OUTSIDE all components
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
  {
    title: "TALENT & INNOVATION",
    links: [
      { name: "Talent & Mobility", path: "/talent-and-innovation/talent-and-mobility" },
      { name: "Premium Career Corridor", path: "/talent-and-innovation/premium-career-corridor" },
      { name: "Industrial Tech & Innovation", path: "/talent-and-innovation/industrial-tech-innovation" },
    ],
  },
];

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
          setLockedMenu(lockedMenu === menuId ? null : menuId);
          setOpenMenu(lockedMenu === menuId ? null : menuId);
        }}
        className="nav-link group flex items-center gap-1.5"
      >
        {label}
        <span className={`text-[10px] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▾</span>
        <span className="nav-underline" />
      </button>

      {isOpen && (
        <div
          className="dropdown-menu"
          onMouseEnter={() => setOpenMenu(menuId)}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export default function Navbar({ openMenu, setOpenMenu, lockedMenu, setLockedMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolledProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrolledProgress);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`sticky top-0 z-[999] w-full transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-2" : "bg-gradient-to-r from-primary to-secondary py-4 shadow-xl"
      }`}>

      {/* DESKTOP NAV WRAPPER */}
      <nav className="container mx-auto flex items-center h-full px-4 relative">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 ml-8 md:ml-14 mr-16 lg:mr-24 transition-all">
          <img src={logo} alt="EU-India Hub" className={`h-11 md:h-16 w-auto ${scrolled ? "scale-90" : "scale-100"}`} />
        </Link>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className={`hidden lg:flex lg:ml-auto items-center gap-5 ${scrolled ? "text-slate-900" : "text-white"}`}>
          <Link to="/" className="nav-link group"> Home
            <span className="nav-underline" />
          </Link>

          {NAV_LINKS.map((section) => (
            <NavItem
              key={section.title}
              label={section.title.toLowerCase().replace(/\b\w/g, l => l.toUpperCase())}
              menuId={section.title}
              openMenu={openMenu} setOpenMenu={setOpenMenu} lockedMenu={lockedMenu} setLockedMenu={setLockedMenu}
            >
              <div className="grid grid-cols-1 gap-1">
                {section.links.map(link => (
                  <Link key={link.path} to={link.path} className="dropdown-item">
                    {link.name}
                  </Link>
                ))}
              </div>
            </NavItem>
          ))}

          <Link to="/about-us" className="nav-link group"> About Us
            <span className="nav-underline" />
          </Link>
          <Link to="/contact-us" className="nav-link group"> Contact Us
            <span className="nav-underline" />
          </Link>
        </div>

        {/* 3. Search Bar: Pushed to the Right Side */}
        <div className="hidden md:flex items-center ml-auto lg:ml-12 mr-4 lg:mr-12">
          <div className={`search-container ${scrolled
              ? "bg-gray-100 border-border"
              : "bg-white/10 border-white/20 backdrop-blur-sm"
            }`}>

            <input
              type="text"
              placeholder="Search Policy..."
              className={`bg-transparent px-4 h-full text-sm outline-none flex-1 ${scrolled ? "text-slate-900" : "text-white placeholder:text-white/40"
                }`}
            />

            <button aria-label="Search" className="h-full w-11 flex items-center justify-center bg-gradient-to-r from-primary to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white transition-all">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.2-5.2m1.7-4.3a6 6 0 11-12 0 6 6 0 0112 0z"
                />
              </svg>
            </button>

          </div>
        </div>

        {/* Hamburger Toggle */}
        <button aria-label="Toggle Navigation" onClick={() => setMobileOpen(!mobileOpen)} className={`lg:hidden ml-auto text-3xl ${scrolled ? "text-slate-900" : "text-white"}`}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border py-6 px-6 shadow-2xl animate-fade-in overflow-y-auto max-h-[80vh]">
          <div className="flex flex-col gap-6">
            <Link to="/" onClick={() => setMobileOpen(false)} className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 hover:opacity-80">Home</Link>
            {NAV_LINKS.map((category) => (
              <div key={category.title} className="border-t border-border pt-4">
                <p className="text-[10px] font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-3 uppercase">{category.title}</p>
                <div className="flex flex-col gap-3 pl-2">
                  {category.links.map((link) => (
                    <Link key={link.path} to={link.path} onClick={() => setMobileOpen(false)} className="text-slate-900 hover:text-orange-600 border-l-2 border-transparent hover:border-orange-500 pl-3 transition-all">
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* TOP Scroll Progress (Blue) */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none overflow-hidden z-[50]">
        <div 
          className="h-full bg-primary transition-all duration-150 ease-out shadow-[0_0_10px_rgba(29,78,216,0.4)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* BOTTOM Scroll Progress (Orange) */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none overflow-hidden z-[50]">
        <div 
          className="h-full bg-secondary transition-all duration-300 ease-out shadow-[0_0_10px_rgba(249,115,22,0.4)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}