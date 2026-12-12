import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/images/Logo.webp";
import SearchPalette from "../ui/SearchPalette";
import { FxStrip } from "../common/FxStrip";
import { clearToken, getToken } from "../../utils/api";
import { MENUS, MEMBERSHIP_URL, isExternal } from "../../content/navigation";
import { openGuide } from "../../utils/guide";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";

const CLOSED = { path: "", panel: false, mobile: false, user: false };
const inSection = (menu, pathname) =>
  menu.groups.some((g) => g.links.some((l) => !isExternal(l.path) && (pathname === l.path || pathname.startsWith(`${l.path}/`))));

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

function MenuPanel({ menu }) {
  return (
    <div className="wrap grid grid-cols-12 gap-10 py-9">
      <div className="col-span-3 rounded-2xl bg-aura-gradient p-6 text-white">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-saffron-300">{menu.label}</p>
        <p className="mt-4 font-display text-[26px] leading-[1.15]">{menu.intro}</p>
      </div>
      <div className={`col-span-9 grid gap-10 ${menu.groups.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {menu.groups.map((group) => (
          <div key={group.title}>
            <p className="eyebrow mb-3 px-3">{group.title}</p>
            <ul className="space-y-1">
              {group.links.map((link) => (
                <li key={link.path}>
                  <MenuLink link={link} className="group block rounded-xl px-3 py-2.5 transition-colors hover:bg-eu-50" data-guide-link={link.path}>
                    <span className="text-[16px] font-semibold leading-tight text-ink transition-colors group-hover:text-eu-700">
                      {link.name}
                      {isExternal(link.path) && <span className="ml-1.5 text-[15px]">↗</span>}
                    </span>
                    {link.desc && <span className="mt-0.5 block text-[13px] leading-snug text-ink-500">{link.desc}</span>}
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

function UtilityBar({ membershipUrl, isAuthenticated }) {
  return (
    <div className="bg-aura-dark text-white/80">
      <div className="wrap flex h-9 items-center justify-between text-[12px] font-medium">
        <FxStrip />
        <div className="hidden items-center gap-6 sm:flex">
          <button type="button" onClick={openGuide} className="text-white/70 transition-colors hover:text-white">
            Show me around
          </button>
          <Link to="/contact-us" className="text-white/70 transition-colors hover:text-white">
            Contact
          </Link>
          <a
            href={isAuthenticated ? `${membershipUrl}/member-space` : `${membershipUrl}/membership-plans`}
            className="rounded-full bg-white/10 px-3 py-0.5 text-saffron-200 ring-1 ring-white/15 transition-colors hover:bg-white/20 hover:text-white"
          >
            Member portal →
          </a>
        </div>
      </div>
    </div>
  );
}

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
  const setPanelOpen = useCallback((v) => update((b) => ({ panel: typeof v === "function" ? v(b.panel) : v })), [update]);
  const setMobileOpen = useCallback((v) => update((b) => ({ mobile: typeof v === "function" ? v(b.mobile) : v })), [update]);
  const setUserMenuOpen = useCallback((v) => update((b) => ({ user: typeof v === "function" ? v(b.user) : v })), [update]);
  const open = ui.path === pathname ? ui : CLOSED;
  const panelOpen = open.panel;
  const openMenu = MENUS.find((m) => m.id === panelOpen);
  const currentSection = MENUS.find((m) => inSection(m, pathname))?.id;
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
      if (headerRef.current && !headerRef.current.contains(e.target)) setPanelOpen(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [setPanelOpen, setUserMenuOpen]);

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
        setPanelOpen(false);
        setMobileOpen(false);
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [setPanelOpen, setMobileOpen, setUserMenuOpen]);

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
      <UtilityBar membershipUrl={membershipUrl} isAuthenticated={isAuthenticated} />

      <div className="sticky top-0 z-[999] border-b border-ink-200/70 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/75" ref={headerRef}>
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="EU–India Connect, home">
            <img src={logo} alt="" className="h-9 w-auto" width="48" height="36" />
            <span className="font-display text-[26px] leading-none tracking-tight text-ink">
              EU–India <span className="text-gradient">Connect</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-ink-200/70 bg-ink-50/70 p-1 lg:flex" aria-label="Primary">
            {MENUS.map((menu) => {
              const isOpen = panelOpen === menu.id;
              const marked = panelOpen ? isOpen : currentSection === menu.id;
              return (
                <button
                  key={menu.id}
                  onClick={() => setPanelOpen((v) => (v === menu.id ? false : menu.id))}
                  onMouseEnter={() => setPanelOpen((v) => (v ? menu.id : v))}
                  aria-expanded={isOpen}
                  aria-controls="nav-panel"
                  data-guide-tab={menu.id}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium transition ${
                    marked ? "bg-white text-eu-700 shadow-sm ring-1 ring-ink-200/70" : "text-ink-600 hover:bg-white/70 hover:text-ink"
                  }`}
                >
                  {menu.label}
                  <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden items-center gap-2.5 rounded-full border border-ink-200 bg-white px-3.5 py-2 text-[13px] text-ink-500 shadow-sm transition hover:border-eu-200 hover:text-ink md:flex"
              aria-label="Search the site"
            >
              <Search size={15} aria-hidden="true" />
              Search
              <kbd className="rounded-md border border-ink-200 bg-ink-50 px-1.5 py-0.5 font-sans text-[11px] text-ink-500">⌘K</kbd>
            </button>

            {!isAuthenticated ? (
              <a href={`${membershipUrl}/membership-plans`} className="btn-saffron hidden !px-5 !py-2.5 text-[13px] sm:inline-flex">
                Join
              </a>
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

        {openMenu && (
          <div id="nav-panel" className="hidden border-t border-ink-200/70 bg-white shadow-xl animate-fade-in lg:block">
            <MenuPanel menu={openMenu} />
            <div className="border-t border-ink-100 bg-aura-soft">
              <div className="wrap flex items-center justify-between py-3 text-[13px]">
                <span className="text-ink-600">
                  The EU–India FTA was concluded on 27 January 2026.
                </span>
                <Link to="/fta-2026" className="inline-flex items-center gap-1.5 font-semibold text-eu-700 hover:text-eu-900">
                  Read what it contains
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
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

          <div className="wrap py-8">
            <div className="space-y-10">
              {MENUS.map((menu) => (
                <section key={menu.id} className="rounded-3xl border border-ink-200/70 bg-paper-2 p-5">
                  <h2 className="font-display text-4xl text-ink">{menu.label}</h2>
                  <div className="mt-5 grid gap-6 sm:grid-cols-2">
                    {menu.groups.map((group) => (
                      <div key={group.title}>
                        <p className="eyebrow mb-3">{group.title}</p>
                        <ul className="space-y-2">
                          {group.links.map((link) => (
                            <li key={link.path}>
                              <MenuLink link={link} className="text-[17px] font-medium text-ink hover:text-eu-700">
                                {link.name}
                              </MenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openGuide();
                }}
                className="btn-line"
              >
                Show me around
              </button>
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
                <a href={`${membershipUrl}/membership-plans`} className="btn-saffron">
                  Join the network
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
