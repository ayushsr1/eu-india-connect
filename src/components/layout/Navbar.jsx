import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/Logo.webp";
import SearchPalette from "../ui/SearchPalette";
import { clearToken, getToken } from "../../utils/api";
import { EXPLORE, HEADER_LINKS, TOPICS, isExternal } from "../../content/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";

const CLOSED = { path: "", panel: "", mobile: false, user: false };

function MenuLink({ link, className, children, ...rest }) {
  return isExternal(link.path) ? (
    <a href={link.path} className={className} {...rest}>
      {children}
    </a>
  ) : (
    <Link to={link.path} className={className} {...rest}>
      {children}
    </Link>
  );
}

// One panel, three short columns grouped by what the visitor came to do.
function ExplorePanel() {
  return (
    <div className="wrap py-8">
      <div className="grid grid-cols-3 gap-8">
        {EXPLORE.map((group) => (
          <div key={group.title}>
            <p className="eyebrow mb-2 px-3">{group.title}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.path}>
                  <MenuLink link={link} className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-eu-50">
                    <span className="block text-[15px] font-semibold leading-tight text-ink group-hover:text-eu-700">{link.name}</span>
                    <span className="mt-0.5 block text-[13px] leading-snug text-ink-500">{link.desc}</span>
                  </MenuLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// The briefings: trade, talent, the strategic pillars, then analysis and policy.
function TopicsPanel() {
  return (
    <div className="wrap py-8">
      <div className="grid grid-cols-4 gap-6">
        {TOPICS.map((group) => (
          <div key={group.title}>
            <p className="eyebrow mb-2 px-3">{group.title}</p>
            <ul>
              {group.links.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="group block rounded-xl px-3 py-2 transition-colors hover:bg-eu-50">
                    <span className="block text-[15px] font-semibold leading-tight text-ink group-hover:text-eu-700">{link.name}</span>
                    {link.desc && <span className="mt-0.5 block text-[13px] leading-snug text-ink-500">{link.desc}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

const PANELS = [
  { id: "explore", label: "Explore", Panel: ExplorePanel },
  { id: "topics", label: "Topics", Panel: TopicsPanel },
];

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-[15px] font-medium transition ${isActive ? "text-eu-700" : "text-ink-700 hover:bg-ink-50 hover:text-ink"}`;

export default function Navbar() {
  const { pathname } = useLocation();

  // Menu state is tagged with the page it was opened on, so navigating closes
  // every menu without an effect.
  const [ui, setUi] = useState(CLOSED);
  const update = useCallback(
    (fn) =>
      setUi((prev) => {
        const base = prev.path === pathname ? prev : { ...CLOSED, path: pathname };
        return { ...base, ...fn(base), path: pathname };
      }),
    [pathname],
  );
  const setPanel = useCallback((id) => update((b) => ({ panel: b.panel === id ? "" : id })), [update]);
  const closePanel = useCallback(() => update(() => ({ panel: "" })), [update]);
  const setMobileOpen = useCallback((v) => update((b) => ({ mobile: typeof v === "function" ? v(b.mobile) : v })), [update]);
  const setUserMenuOpen = useCallback((v) => update((b) => ({ user: typeof v === "function" ? v(b.user) : v })), [update]);
  const open = ui.path === pathname ? ui : CLOSED;
  const mobileOpen = open.mobile;
  const userMenuOpen = open.user;

  const [searchOpen, setSearchOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const headerRef = useRef(null);
  const userMenuRef = useRef(null);

  // Auth state comes from the stored JWT, re-read when the tab regains focus.
  useEffect(() => {
    const check = () => {
      const token = getToken();
      if (!token) {
        setIsAuthenticated(false);
        setUserEmail("");
        return;
      }
      setIsAuthenticated(true);
      try {
        setUserEmail(JSON.parse(atob(token.split(".")[1])).email || "Member");
      } catch {
        setUserEmail("Member");
      }
    };
    check();
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, []);

  // Click outside closes the contents panel and user menu.
  useEffect(() => {
    const onDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) closePanel();
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [closePanel, setUserMenuOpen]);

  // Cmd/Ctrl+K or "/" opens search; Escape closes panels.
  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        closePanel();
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closePanel, setMobileOpen, setUserMenuOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const logout = () => {
    clearToken();
    localStorage.removeItem("userPersona");
    setIsAuthenticated(false);
    setUserMenuOpen(false);
    window.location.href = "/auth?mode=login";
  };

  const initial = userEmail ? userEmail.charAt(0).toUpperCase() : "M";

  return (
    <>
      <div className="sticky top-0 z-[999] border-b border-ink-200/70 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80" ref={headerRef}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="EU–India Connect, home">
            <img src={logo} alt="" className="h-9 w-auto" width="48" height="36" />
            <span className="font-display text-[26px] leading-none tracking-tight text-ink">
              EU–India <span className="text-gradient">Connect</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {PANELS.map(({ id, label }) => {
              const isOpen = open.panel === id;
              return (
                <button
                  key={id}
                  onClick={() => setPanel(id)}
                  aria-expanded={isOpen}
                  aria-controls={`nav-panel-${id}`}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition ${
                    isOpen ? "bg-ink-50 text-ink" : "text-ink-700 hover:bg-ink-50 hover:text-ink"
                  }`}
                >
                  {label}
                  <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              );
            })}
            {HEADER_LINKS.map((item) => (
              <NavLink key={item.path} to={item.path} className={navClass}>
                {item.label}
                {item.badge && " "}
                {item.badge && (
                  <span className="ml-0.5 rounded-full bg-verified px-1.5 py-0.5 align-[2px] text-[10px] font-bold uppercase tracking-[0.08em] text-white">{item.badge}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden h-10 w-10 place-items-center rounded-full text-ink-600 transition hover:bg-ink-50 hover:text-ink md:grid"
              aria-label="Search the site"
              title="Search (/)"
            >
              <Search size={18} aria-hidden="true" />
            </button>

            {!isAuthenticated ? (
              <>
                <Link to="/auth?mode=login" className="hidden px-2 py-2 text-[15px] font-medium text-ink-700 transition hover:text-ink sm:inline-flex">
                  Sign in
                </Link>
                <Link to="/membership-plans" className="btn-saffron hidden !px-5 !py-2.5 text-[14px] sm:inline-flex">
                  Join
                </Link>
              </>
            ) : (
              <div className="relative hidden sm:block" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  aria-expanded={userMenuOpen}
                  className="flex items-center gap-2.5 rounded-full border border-ink-200 bg-white py-1 pl-1 pr-3.5 shadow-sm transition hover:border-eu-200"
                >
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-aura-gradient text-[12px] font-semibold text-white">{initial}</span>
                  <span className="max-w-[9rem] truncate text-[13px] font-medium">{userEmail.split("@")[0]}</span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-xl animate-fade-in">
                    <div className="border-b border-rule px-4 py-3">
                      <p className="eyebrow">Signed in</p>
                      <p className="mt-1 truncate text-sm">{userEmail}</p>
                    </div>
                    <Link to="/member-space" className="block px-4 py-3 text-sm hover:bg-paper-2">
                      Member space →
                    </Link>
                    <Link to="/membership-plans" className="block px-4 py-3 text-sm hover:bg-paper-2">
                      Change plan
                    </Link>
                    <button onClick={logout} className="block w-full border-t border-rule px-4 py-3 text-left text-sm text-saffron-700 hover:bg-paper-2">
                      Log out
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-700 shadow-sm md:hidden"
              aria-label="Search the site"
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white shadow-md lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Both panels stay in the HTML while closed so crawlers see every topic and tool link. */}
        <div className={open.panel ? "hidden border-t border-ink-200/70 bg-white shadow-xl animate-fade-in lg:block" : "hidden"}>
          {PANELS.map((p) => (
            <div key={p.id} id={`nav-panel-${p.id}`} hidden={open.panel !== p.id}>
              <p.Panel />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[1500] overflow-y-auto bg-paper lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex h-[72px] items-center justify-between border-b border-ink-100">
            <span className="font-display text-[26px] leading-none">
              EU–India <span className="text-gradient">Connect</span>
            </span>
            <button onClick={() => setMobileOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-ink-50 text-ink ring-1 ring-ink-200" aria-label="Close menu">
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="wrap py-6">
            {EXPLORE.map((group) => (
              <div key={group.title} className="mb-7">
                <p className="eyebrow mb-1">{group.title}</p>
                <ul className="divide-y divide-ink-100">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <MenuLink link={link} className="block py-3">
                        <span className="block text-[17px] font-medium text-ink">{link.name}</span>
                        <span className="block text-[14px] text-ink-500">{link.desc}</span>
                      </MenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="eyebrow mb-2 border-t border-ink-100 pt-6">Topics</p>
            <div className="mb-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {TOPICS.map((group) => (
                <div key={group.title}>
                  <p className="text-[13px] font-semibold text-ink-500">{group.title}</p>
                  <ul className="mt-1">
                    {group.links.map((link) => (
                      <li key={link.path}>
                        <Link to={link.path} className="block py-1.5 text-[16px] text-ink hover:text-eu-700">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-100 pt-5 text-[16px] font-medium">
              {HEADER_LINKS.map((item) => (
                <Link key={item.path} to={item.path} className="text-ink-700 hover:text-eu-700">
                  {item.label}
                  {item.badge && " "}
                  {item.badge && (
                    <span className="ml-0.5 rounded-full bg-verified px-1.5 py-0.5 align-[2px] text-[10px] font-bold uppercase tracking-[0.08em] text-white">{item.badge}</span>
                  )}
                </Link>
              ))}
              <Link to="/sitemap" className="text-ink-700 hover:text-eu-700">
                Every page
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {isAuthenticated ? (
                <>
                  <Link to="/member-space" className="btn-ink">
                    Member space
                  </Link>
                  <button onClick={logout} className="btn-line">
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/membership-plans" className="btn-saffron">
                    Join
                  </Link>
                  <Link to="/auth?mode=login" className="btn-line">
                    Sign in
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
