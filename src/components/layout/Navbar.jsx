import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../../assets/images/Logo.webp";
import SearchPalette from "../ui/SearchPalette";
import { clearToken, getToken } from "../../utils/api";
import { MENUS, PRIMARY_NAV, MEMBERSHIP_URL, isExternal } from "../../content/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";

const CLOSED = { path: "", more: false, mobile: false, user: false };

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

// The whole site map in one panel, five short columns. It is one click away, not in the way.
function MorePanel() {
  return (
    <div className="wrap grid grid-cols-5 gap-8 py-8">
      {MENUS.map((menu) => (
        <div key={menu.id}>
          <p className="eyebrow mb-3">{menu.label}</p>
          <ul className="space-y-1.5">
            {menu.groups
              .flatMap((g) => g.links)
              .map((link) => (
                <li key={link.path}>
                  <MenuLink link={link} className="block py-0.5 text-[15px] text-ink-700 transition-colors hover:text-eu-700">
                    {link.name}
                    {isExternal(link.path) && <span className="ml-1">↗</span>}
                  </MenuLink>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const navClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-[15px] font-medium transition ${isActive ? "bg-eu-50 text-eu-700" : "text-ink-700 hover:bg-ink-50 hover:text-ink"}`;

export default function Navbar() {
  const membershipUrl = MEMBERSHIP_URL;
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
  const setMoreOpen = useCallback((v) => update((b) => ({ more: typeof v === "function" ? v(b.more) : v })), [update]);
  const setMobileOpen = useCallback((v) => update((b) => ({ mobile: typeof v === "function" ? v(b.mobile) : v })), [update]);
  const setUserMenuOpen = useCallback((v) => update((b) => ({ user: typeof v === "function" ? v(b.user) : v })), [update]);
  const open = ui.path === pathname ? ui : CLOSED;
  const moreOpen = open.more;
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
      if (headerRef.current && !headerRef.current.contains(e.target)) setMoreOpen(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [setMoreOpen, setUserMenuOpen]);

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
        setMoreOpen(false);
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setMoreOpen, setMobileOpen, setUserMenuOpen]);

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
            {PRIMARY_NAV.map((item) => (
              <NavLink key={item.path} to={item.path} className={navClass}>
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-controls="nav-panel"
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition ${
                moreOpen ? "bg-ink-50 text-ink" : "text-ink-700 hover:bg-ink-50 hover:text-ink"
              }`}
            >
              More
              <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2 rounded-full border border-ink-200 bg-white px-3.5 py-2 text-[14px] text-ink-600 transition hover:border-eu-200 hover:text-ink md:flex"
              aria-label="Search the site"
            >
              <Search size={15} aria-hidden="true" />
              Search
            </button>

            {!isAuthenticated ? (
              <>
                <Link to="/auth?mode=login" className="hidden px-2 py-2 text-[15px] font-medium text-ink-700 transition hover:text-ink sm:inline-flex">
                  Sign in
                </Link>
                <a href={`${membershipUrl}/membership-plans`} className="btn-saffron hidden !px-5 !py-2.5 text-[14px] sm:inline-flex">
                  Join
                </a>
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
                    <a href={`${membershipUrl}/member-space`} className="block px-4 py-3 text-sm hover:bg-paper-2">
                      Member space →
                    </a>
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

        {moreOpen && (
          <div id="nav-panel" className="hidden border-t border-ink-200/70 bg-white shadow-xl animate-fade-in lg:block">
            <MorePanel />
          </div>
        )}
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
            <ul className="divide-y divide-ink-100 border-y border-ink-100">
              {PRIMARY_NAV.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="flex items-center justify-between py-4 font-display text-[28px] leading-none text-ink">
                    {item.label}
                    <span aria-hidden="true" className="text-[20px] text-ink-400">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="eyebrow mb-1 mt-8">More</p>
            <div className="divide-y divide-ink-100">
              {MENUS.map((menu) => (
                <details key={menu.id} className="group py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[17px] font-medium text-ink">
                    {menu.label}
                    <ChevronDown size={18} aria-hidden="true" className="text-ink-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <ul className="space-y-1 pb-3 pl-1">
                    {menu.groups
                      .flatMap((g) => g.links)
                      .map((link) => (
                        <li key={link.path}>
                          <MenuLink link={link} className="block py-2 text-[16px] text-ink-700 hover:text-eu-700">
                            {link.name}
                            {isExternal(link.path) && <span className="ml-1">↗</span>}
                          </MenuLink>
                        </li>
                      ))}
                  </ul>
                </details>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {isAuthenticated ? (
                <>
                  <a href={`${membershipUrl}/member-space`} className="btn-ink">
                    Member space
                  </a>
                  <button onClick={logout} className="btn-line">
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <a href={`${membershipUrl}/membership-plans`} className="btn-saffron">
                    Join
                  </a>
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
