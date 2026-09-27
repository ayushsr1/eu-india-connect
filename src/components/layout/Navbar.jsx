import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import logo from "../../assets/images/Logo.webp";
import SearchVisualizerModal from "../ui/SearchVisualizerModal";
import { KNOWLEDGE_INDEX } from "../../content/searchKnowledge";
import { getRegionFromHostname } from "../../utils/subdomain";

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
  {
    title: "STRATEGIC PILLARS",
    links: [
      { name: "Prosperity and Sustainability", path: "/pillars/sustainability" },
      { name: "Technology and Innovation", path: "/pillars/tech" },
      { name: "Security and Defence", path: "/pillars/security" },
      { name: "Connectivity and Global issues", path: "/pillars/global" },
      { name: "Enabling Factors", path: "/pillars/people" },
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
  const activePillar = getRegionFromHostname();
  const homePath = activePillar ? `/?pillar=${activePillar}` : "/";
  const membershipUrl = import.meta.env.VITE_MEMBERSHIP_URL || 'https://membership.euindiaconnect.com';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchQuery, setActiveSearchQuery] = useState("");
  const [showVisualizer, setShowVisualizer] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);   
  const mobileSearchButtonRef = useRef(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
  const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUserEmail(payload.email || 'Developer Node');
      } catch (e) {
        setUserEmail('Active Node');
      }
    } else {
      setIsAuthenticated(false);
      setUserEmail('');
    }
  };

  // Run once on mount
  checkAuth();

  // Also re-check when user comes back to the tab (optional)
  window.addEventListener('focus', checkAuth);

  return () => window.removeEventListener('focus', checkAuth);
}, []);


  // Auto-suggestion and autocomplete hooks
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);

  const PLACEHOLDERS = [
    "Search Trade Tariffs...",
    "Search Startup Corridor...",
    "Search Talent Mobility...",
    "Search Green Hydrogen...",
    "Search AI Standards..."
  ];    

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

useEffect(() => {
  const pInterval = setInterval(() => {
    setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
  }, 2500);
  return () => clearInterval(pInterval);
}, []);

// Debounce search query updates
useEffect(() => {
  const handler = setTimeout(() => {
    setDebouncedQuery(searchQuery);
  }, 150); // 150ms client-side typing filter debounce
  return () => clearTimeout(handler);
}, [searchQuery]);

// Suggestions compiler
useEffect(() => {
  const queryNormalized = debouncedQuery.trim().toLowerCase();

  if (!queryNormalized) {
    // Default: Trending strategic topics
    setSuggestions([
      { title: "Bilateral Trade Negotiations (FTA)", category: "Trade FTA", value: "trade" },
      { title: "Schengen Tech Visas & Blue Card", category: "Talent Mobility", value: "talent" },
      { title: "Green Hydrogen Corridor Roadmap", category: "Green Tech", value: "green" },
      { title: "Sovereign Startup Venture Bridge", category: "Venture Capital", value: "startups" },
      { title: "Trade & Technology Council (TTC)", category: "Regulations", value: "digital" }
    ]);
    return;
  }

  const filtered = KNOWLEDGE_INDEX.filter(item =>
    item.title.toLowerCase().includes(queryNormalized) ||
    item.subtitle.toLowerCase().includes(queryNormalized) ||
    item.keywords.some(kw => kw.includes(queryNormalized) || queryNormalized.includes(kw))
  ).map(item => ({
    title: item.title,
    category: item.id === "trade" ? "Trade" :
      item.id === "talent" ? "Talent" :
        item.id === "startups" ? "Startups" :
          item.id === "green" ? "Green Energy" : "TTC Regulations",
    value: item.id
  }));

  if (filtered.length === 0) {
    filtered.push({
      title: `Synthesize Dynamic Model for '${searchQuery}'`,
      category: "Bilateral Hub",
      value: searchQuery
    });
  }

  setSuggestions(filtered.slice(0, 5));
  setActiveSuggestion(-1);
}, [debouncedQuery]);

useEffect(() => {
  function handleClickOutside(event) {
    if (searchRef.current && !searchRef.current.contains(event.target)) {
      setIsSearchOpen(false);
    }
  }

  if (isSearchOpen) {
    document.addEventListener('mousedown', handleClickOutside);
  }
  return () => {
    document.removeEventListener('mousedown', handleClickOutside);
  };
}, [isSearchOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        mobileSearchOpen &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(event.target) &&
        !mobileSearchButtonRef.current &&
        !mobileSearchButtonRef.current.contains(event.target)
      ) {
        setMobileSearchOpen(false);
      }
    }

    if (mobileSearchOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileSearchOpen]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    }

    if (userMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [userMenuOpen]);

const handleSearchSubmit = (e) => {
  if (e) e.preventDefault();
  if (searchQuery.trim()) {
    setActiveSearchQuery(searchQuery);
    setShowVisualizer(true);
    setIsFocused(false);
    setMobileSearchOpen(false);
  }
};

const handleKeyDown = (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    setActiveSuggestion((prev) => (prev - 1 + suggestions.length) % suggestions.length);
  } else if (e.key === "Enter") {
    if (activeSuggestion >= 0 && activeSuggestion < suggestions.length) {
      e.preventDefault();
      const selected = suggestions[activeSuggestion];
      const targetVal = selected.title.startsWith("Synthesize") ? selected.value : selected.value;
      setSearchQuery(targetVal);
      setActiveSearchQuery(targetVal);
      setShowVisualizer(true);
      setIsFocused(false);
      setMobileSearchOpen(false);
    }
  } else if (e.key === "Escape") {
    setIsFocused(false);
  }
};

  return (
    <div className={`sticky top-0 z-[999] w-full transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-2" : "bg-gradient-to-r from-primary to-secondary py-4 shadow-xl"
      }`}>

      {/* DESKTOP NAV WRAPPER */}
      <nav className="container mx-auto flex items-center h-full px-4 relative">
        {/* Logo */}
        <Link
        to={homePath}
        className={`flex-shrink-0 transition-all duration-300 flex items-center gap-3
          ${isSearchOpen 
            ? "ml-3 lg:ml-6"          // more compact when search is open
            : "ml-5 lg:ml-10"         // slightly more space when search is closed
          }`}
      >
        <img
          src={logo}
          alt="EU-India Hub"
          className={`w-auto transition-all duration-300
            ${scrolled ? "h-10 md:h-14 scale-90" : "h-11 md:h-16"}
            ${isSearchOpen ? "scale-95" : "scale-100"}
          `}
        />
        {/* Brand Name */}
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-center text-lg md:text-xl font-extrabold tracking-tight">
            <span className="text-[#003399] font-black drop-shadow-sm">EU</span>
            <span className={scrolled ? "text-slate-400 font-light mx-0.5" : "text-white/70 font-light mx-0.5"}>-</span>
            <span className="text-[#FF9933] font-black drop-shadow-sm">India</span>
          </div>
          <div className="mt-1">
            <span className="text-[10px] md:text-xs font-black tracking-[0.25em] uppercase text-white bg-gradient-to-r from-[#003399] via-indigo-600 to-[#FF9933] px-2.5 py-0.5 rounded-full inline-block shadow-sm border border-white/30">
              Connect
            </span>
          </div>
        </div>
      </Link>

      {/* Desktop Links (Hidden on Mobile) */}
        <div className={`hidden lg:flex items-center transition-all duration-300            
          ${isSearchOpen 
            ? "gap-4 ml-6 xl:ml-10"           // tighter when search open
            : "gap-5 ml-8 xl:ml-14 lg:ml-auto" // normal spacing when search closed
          }
          ${scrolled ? "text-slate-900" : "text-white"}
        `}> 

          {/* <Link to={homePath} className="nav-link group">
            <span className="nav-underline" />
          </Link> */}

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

          <Link to="/translate" className="nav-link group">
            Translate
            <span className="nav-underline" />
          </Link>

          <div className="flex items-center gap-4">
            <select 
              className={`bg-transparent text-sm border-none outline-none font-bold cursor-pointer transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}
              onChange={(e) => {
                const url = new URL(window.location);
                url.searchParams.set('lang', e.target.value);
                window.location.href = url.toString();
              }}
              defaultValue={new URLSearchParams(window.location.search).get('lang') || 'EN'}
            >
              <option value="EN" className="text-black">EN</option>
              <option value="BG" className="text-black">BG</option>
              <option value="HR" className="text-black">HR</option>
              <option value="CS" className="text-black">CS</option>
              <option value="DA" className="text-black">DA</option>
              <option value="NL" className="text-black">NL</option>
              <option value="ET" className="text-black">ET</option>
              <option value="FI" className="text-black">FI</option>
              <option value="FR" className="text-black">FR</option>
              <option value="DE" className="text-black">DE</option>
              <option value="EL" className="text-black">EL</option>
              <option value="HU" className="text-black">HU</option>
              <option value="GA" className="text-black">GA</option>
              <option value="IT" className="text-black">IT</option>
              <option value="LV" className="text-black">LV</option>
              <option value="LT" className="text-black">LT</option>
              <option value="MT" className="text-black">MT</option>
              <option value="PL" className="text-black">PL</option>
              <option value="PT" className="text-black">PT</option>
              <option value="RO" className="text-black">RO</option>
              <option value="SK" className="text-black">SK</option>
              <option value="SL" className="text-black">SL</option>
              <option value="ES" className="text-black">ES</option>
              <option value="SV" className="text-black">SV</option>
            </select>

            {!isAuthenticated && (
              <a
                href={`${membershipUrl}/membership-plans`}
                className={`group relative overflow-hidden px-5 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 transform active:scale-95 shadow-lg select-none ${
                  scrolled
                    ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-orange-500/20 hover:shadow-orange-500/40 border border-orange-400/20"
                    : "bg-slate-900/60 text-white border border-slate-700/50 backdrop-blur-md hover:bg-slate-800/80 shadow-black/20"
                }`}
              >
                
                {/* Subtle Inner Glow Layer (Only visible when scrolled) */}
                {scrolled && (
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span>Member Portal</span>
                  <span className="inline-block transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12 text-amber-400">                    
                    ⚡
                  </span>
                </span>
              </a>                
            )}

            {isAuthenticated && (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-200 shadow-sm ${
                    scrolled
                      ? "bg-slate-100 hover:bg-slate-200/80 border-slate-300 text-slate-800"
                      : "bg-white/10 hover:bg-white/20 border-white/30 text-white backdrop-blur-md"
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-[11px] font-black text-white shadow-inner">
                    {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                  </div>

                  <div className="flex flex-col text-left leading-none">
                    <span className="text-xs font-bold tracking-tight font-mono">
                      {userEmail.split('@')[0]}
                    </span>
                    <span className="text-[9px] font-semibold text-emerald-400 opacity-90 mt-0.5">
                      ● Active
                    </span>
                  </div>

                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${userMenuOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2.5 w-72 bg-white rounded-2xl border border-slate-200 shadow-2xl p-4 z-[9999] animate-fade-in text-slate-800">
                    <div className="flex items-center gap-3 pb-3 mb-3 border-b border-slate-100">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500 flex items-center justify-center text-sm font-black text-white shadow-md">
                        {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-sm font-bold text-slate-900 truncate">
                          {userEmail}
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500" />
                          <span className="text-[11px] font-mono font-medium text-slate-500">
                            Verified Member Node
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 mb-3">
                      <a
                        href={`${membershipUrl}/member-space`}
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-950 font-bold text-xs transition-all border border-blue-200/80 shadow-sm group"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">⚡</span>
                          <span>Member Space</span>
                        </div>
                        <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform">→</span>
                      </a>

                      <Link
                        to="/membership-plans"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-all border border-slate-200/80 group"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">🔄</span>
                          <span>Change Tier</span>
                        </div>
                        <span className="text-slate-400 group-hover:translate-x-0.5 transition-transform">→</span>
                      </Link>
                    </div>

                    <button
                      onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('userPersona');

                        setIsAuthenticated(false);
                        setUserMenuOpen(false);

                        window.location.href = '/auth?mode=login';
                      }}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs transition-all border border-red-200/80"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm">⏻</span>
                        <span>Logout</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Search Bar: Pushed to the Right Side */}
        <div
          ref={searchRef}
          className="relative hidden md:flex items-center ml-auto lg:ml-12 mr-4 lg:mr-12"
        >
          <form
            onSubmit={handleSearchSubmit}
            className={`flex items-center transition-all duration-300 ease-in-out overflow-hidden rounded-full border border-white/20
              ${isSearchOpen 
                ? "w-[190px] bg-white/15 backdrop-blur-sm" 
                : "w-10 bg-transparent"
              }`}
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              onKeyDown={handleKeyDown}
              placeholder="Search..."
              className={`bg-transparent text-white outline-none text-[13px] transition-all duration-300
                ${isSearchOpen ? "px-3 py-2 opacity-100 w-full" : "px-0 py-2 opacity-0 w-0"}
              `}
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center justify-center min-w-[40px] p-2 text-white"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
          </form>
        </div>



        {/* Mobile Header Controls */}
        <div className="flex lg:hidden ml-auto items-center gap-2">
          {/* Mobile Search Button */}
          <button
            aria-label="Toggle Search"
            onClick={(e) => {
              e.stopPropagation();
              setMobileSearchOpen(!mobileSearchOpen);
              if (mobileOpen) setMobileOpen(false);
            }}
            className={`p-2 rounded-full transition-all ${scrolled
              ? "text-slate-900 hover:bg-slate-100"
              : "text-white hover:bg-white/10"
              }`}
          >
            <svg
              className="w-6 h-6"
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

          {/* Hamburger Menu Toggle */}
          <button
            aria-label="Toggle Navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              if (mobileSearchOpen) setMobileSearchOpen(false);
            }}
            className={`p-2 rounded-full transition-all z-[1000] ${scrolled
              ? "text-slate-900 hover:bg-slate-100"
              : "text-white hover:bg-white/10"
              }`}
          >
            {mobileOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE SEARCH DRAWER */}
      {mobileSearchOpen && (
        <div
        ref={mobileSearchRef}
        className="md:hidden w-full bg-white border-t border-slate-200 shadow-lg px-4 py-3 animate-slide-down relative z-[998]"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center w-full h-11 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
              onKeyDown={handleKeyDown}
              placeholder={PLACEHOLDERS[placeholderIndex]}
              className="bg-transparent px-4 h-full text-sm outline-none flex-1 text-slate-800 placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Search"
              className="h-full w-12 flex items-center justify-center bg-gradient-to-r from-primary to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white transition-all"
            >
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
          </form>

          {/* Autocomplete Mobile Suggestions Dropdown */}
          {isFocused && suggestions.length > 0 && (
            <div className="absolute left-4 right-4 top-full mt-1.5 z-[9999] rounded-xl border border-slate-200 bg-white p-2 flex flex-col gap-1 shadow-2xl text-slate-800">
              <div className="px-3 pb-1 border-b border-slate-100 mb-1 flex items-center justify-between text-[9px] font-mono tracking-widest text-slate-400 font-bold uppercase">
                <span>{searchQuery ? "Core Matches" : "Trending Policy Corridors"}</span>
                <span className="text-orange-500 font-semibold">SELECT TO VIEW</span>
              </div>

              <div className="flex flex-col gap-0.5">
                {suggestions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onMouseDown={() => {
                      const targetVal = item.title.startsWith("Synthesize") ? item.value : item.value;
                      setSearchQuery(targetVal);
                      setActiveSearchQuery(targetVal);
                      setShowVisualizer(true);
                      setIsFocused(false);
                      setMobileSearchOpen(false);
                    }}
                    onMouseEnter={() => setActiveSuggestion(idx)}
                    className={`w-full flex items-center gap-2.5 text-left px-3 py-2 rounded-lg text-sm transition-all duration-100 ${activeSuggestion === idx
                      ? "bg-slate-100 text-slate-900 font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="truncate flex-1">{item.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border py-6 px-6 shadow-2xl animate-fade-in overflow-y-auto max-h-[80vh]">
          {isAuthenticated && (
            <div className="bg-slate-900 text-white rounded-2xl p-4 mb-6 shadow-xl border border-slate-800">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-amber-500 flex items-center justify-center text-xs font-bold text-white">
                  {userEmail ? userEmail.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-xs font-bold truncate max-w-[200px]">{userEmail}</span>
                  <span className="text-[10px] text-emerald-400 font-mono">● Active Session</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('userPersona');

                  setIsAuthenticated(false);
                  setMobileOpen(false);

                  window.location.href = '/auth?mode=login';
                }}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-500/10 border border-red-400/30 px-3 py-2.5 text-sm font-semibold text-red-200 transition-all hover:bg-red-500/20"
              >
                <span aria-hidden="true">⏻</span>
                <span>Logout</span>
              </button>
            </div>
          )}

          <div className="flex flex-col gap-6">
            <Link to={homePath} onClick={() => setMobileOpen(false)} className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 hover:opacity-80">Home</Link>
            {!isAuthenticated && (
              <a
                href={`${membershipUrl}/membership-plans`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 px-4 py-3 text-sm font-bold text-white shadow-md transition-all hover:from-orange-600 hover:to-amber-700"
              >
                Member Portal⚡
              </a>
            )}
            
            <div className="border-t border-border pt-4">
              <p className="text-[10px] font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 mb-3 uppercase">LANGUAGE</p>
              <div className="flex flex-col gap-3 pl-2">
                <select 
                  className="bg-transparent text-slate-900 border border-slate-300 rounded-md p-2 w-full font-semibold outline-none"
                  onChange={(e) => {
                    const url = new URL(window.location);
                    url.searchParams.set('lang', e.target.value);
                    window.location.href = url.toString();
                  }}
                  defaultValue={new URLSearchParams(window.location.search).get('lang') || 'EN'}
                >
                  <option value="EN" className="text-black">EN</option>
                  <option value="BG" className="text-black">BG</option>
                  <option value="HR" className="text-black">HR</option>
                  <option value="CS" className="text-black">CS</option>
                  <option value="DA" className="text-black">DA</option>
                  <option value="NL" className="text-black">NL</option>
                  <option value="ET" className="text-black">ET</option>
                  <option value="FI" className="text-black">FI</option>
                  <option value="FR" className="text-black">FR</option>
                  <option value="DE" className="text-black">DE</option>
                  <option value="EL" className="text-black">EL</option>
                  <option value="HU" className="text-black">HU</option>
                  <option value="GA" className="text-black">GA</option>
                  <option value="IT" className="text-black">IT</option>
                  <option value="LV" className="text-black">LV</option>
                  <option value="LT" className="text-black">LT</option>
                  <option value="MT" className="text-black">MT</option>
                  <option value="PL" className="text-black">PL</option>
                  <option value="PT" className="text-black">PT</option>
                  <option value="RO" className="text-black">RO</option>
                  <option value="SK" className="text-black">SK</option>
                  <option value="SL" className="text-black">SL</option>
                  <option value="ES" className="text-black">ES</option>
                  <option value="SV" className="text-black">SV</option>
                </select>
              </div>
            </div>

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

      {/* Zero-DB AI-Powered Cognitive Visualizer Modal Overlay */}
      {showVisualizer && (
        <SearchVisualizerModal
          query={activeSearchQuery}
          onClose={() => setShowVisualizer(false)}
        />
      )}
    </div>
  );
}