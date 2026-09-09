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
        <div className="flex flex-col justify-center">
          <span className="text-lg md:text-xl font-bold tracking-tight leading-none" style={{ color: '#FF9933' }}>
          EU-India
          </span>
          <span className="text-xs md:text-sm font-semibold tracking-[0.25e] uppercase mt-1" style={{ color: '#003399' }}>
          Connect
          </span>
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

          <a
          href={`${import.meta.env.VITE_MEMBERSHIP_URL}/auth`}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300
            ${scrolled
              ? "bg-orange-500 text-white hover:bg-orange-600"
              : "bg-white text-blue-900 hover:bg-orange-50 shadow-sm"
            }`}
        >
          Become a Member
          </a>
          
            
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
          <div className="flex flex-col gap-6">
            <Link to={homePath} onClick={() => setMobileOpen(false)} className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-orange-500 hover:opacity-80">Home</Link>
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