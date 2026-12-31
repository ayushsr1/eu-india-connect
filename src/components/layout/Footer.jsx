import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Facebook, Linkedin, Youtube, Mail, Instagram } from "lucide-react";
import { BUILD_TIME, useHydrated } from "../../utils/hydration";

const XIcon = ({ size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const BlueskyIcon = ({ size = 18, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.375 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.81 9.497 7.823 4.308 4.557-5.073 1.082-6.498-2.83-7.078-.139-.016-.277-.034-.415-.056.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.249-.83.624-5.789.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.3-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8Z"/>
  </svg>
);

// Balanced footer navigation columns
const FOOTER_SECTIONS = [
  {
    title: "Topics and analysis",
    links: [
      { name: "EU–India trade", path: "/trade-and-economy/eu-india-trade" },
      { name: "Investment flows", path: "/trade-and-economy/investment-flows" },
      { name: "Market access", path: "/trade-and-economy/market-access" },
      { name: "News", path: "/news" },
      { name: "Columns", path: "/columns" },
      { name: "Strategic agenda", path: "/framework-and-policy/strategic-agenda" },
      { name: "Policy briefs", path: "/framework-and-policy/policy-briefs" },
      { name: "Talent and mobility", path: "/talent-and-innovation/talent-and-mobility" },
    ],
  },
  {
    title: "Data and tools",
    links: [
      { name: "Trade data", path: "/explore-trade-data" },
      { name: "HS code finder", path: "/misc/hs-codes" },
      { name: "FTA duty lookup", path: "/tools/fta-duty-lookup" },
      { name: "Funding and tenders", path: "/misc/eu-funding-and-tenders" },
      { name: "Company lookup", path: "/tools/company-lookup" },
      { name: "Verify an attestation", path: "/verify" },
      { name: "Consultants and advisers", path: "/consultants" },
      { name: "Business chambers", path: "/chambers" },
    ],
  },
  {
    title: "About",
    links: [
      { name: "About us", path: "/about-us" },
      { name: "Contact", path: "/contact-us" },
      { name: "Membership", path: "/membership-plans" },
      { name: "Privacy policy", path: "/privacy-policy" },
      { name: "Legal", path: "/legal" },
      { name: "Terms", path: "/rules" },
    ],
  },
];

const SOCIAL =
  "grid place-items-center h-10 w-10 rounded-full bg-white/[0.06] text-white/70 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-saffron hover:text-white hover:ring-saffron";

// LinkedIn's widget script is large and only needed at the bottom of the page, so it is loaded once,
// the first time a follow button scrolls near the viewport.
let linkedInScript = null;
function loadLinkedIn() {
  if (!linkedInScript) {
    linkedInScript = document.createElement("script");
    linkedInScript.src = "https://platform.linkedin.com/in.js";
    linkedInScript.async = true;
    linkedInScript.text = "lang: en_US";
    document.head.appendChild(linkedInScript);
  }
}

// LinkedIn Follow Company component
function LinkedInFollowButton({ companyId }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    let timer;
    let tries = 0;
    // in.js finishes setting itself up after it loads; try for up to ten seconds.
    const parse = () => {
      if (window.IN?.parse) window.IN.parse(el);
      else if (++tries < 20) timer = setTimeout(parse, 500);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        loadLinkedIn();
        parse();
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [companyId]);

  return (
    <div ref={containerRef} className="min-h-[36px] flex items-center scale-110 origin-left">
      <script type="IN/FollowCompany" data-id={companyId} data-counter="right"></script>
    </div>
  );
}

export default function Footer() {
  const hydrated = useHydrated();
  // The prerendered page carries the build year; the visitor's clock takes over after hydration.
  const year = hydrated ? new Date().getFullYear() : new Date(BUILD_TIME).getUTCFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      setStatus("error");
      setMessage("Please enter your email");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "subscribe", email }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        setStatus("success");
        setMessage(data.message || "Subscribed successfully!");
        setEmail("");
      } else {
        throw new Error(data.error || "Subscription failed");
      }
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
    setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <footer className="relative isolate overflow-hidden bg-dark-mesh text-ink-200">
      <div className="absolute left-0 top-0 h-1 w-full bg-brand" aria-hidden="true"></div>

      <section className="wrap pt-20 pb-16 lg:pt-24 lg:pb-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Socials */}
          <div className="lg:col-span-3 space-y-6">
            <h3 className="font-display text-4xl text-white flex items-baseline gap-2">
              EU–India
              <span className="bg-gradient-to-r from-saffron-300 to-saffron-500 bg-clip-text text-transparent">Connect</span>
            </h3>
            <p className="text-sm leading-relaxed text-slate-400">
              Independent research, data and services on the partnership
              between the European Union and India.
            </p>

            <div className="pt-2">
              <p className="text-sm font-medium text-slate-300 mb-5 flex items-center gap-2.5">
                <Mail size={16} className="text-orange-400" />
                <a href="mailto:info@euindiaconnect.com" className="hover:text-orange-400 transition-colors">
                  info@euindiaconnect.com
                </a>
              </p>
              
              <div className="flex flex-wrap gap-2">
                <a href="https://www.youtube.com/@EUIndiaConnect" target="_blank" rel="noreferrer" className={SOCIAL} aria-label="YouTube">
                  <Youtube size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.linkedin.com/company/eu-india-connect/" className={SOCIAL} aria-label="LinkedIn">
                  <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.facebook.com/euindiaconnect" className={SOCIAL} aria-label="Facebook">
                  <Facebook size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://www.instagram.com/euindiaconnect/" className={SOCIAL} aria-label="Instagram">
                  <Instagram size={18} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://x.com/EUIndiaConnect" className={SOCIAL} aria-label="X (Twitter)">
                  <XIcon size={16} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="https://bsky.app/profile/euindiaconnect.bsky.social" className={SOCIAL} aria-label="Bluesky">
                  <BlueskyIcon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Links Sections - Expanded to Grid Layout */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
            {FOOTER_SECTIONS.map((section) => (
              <div key={section.title} className="space-y-6">
                <h4 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-saffron-300">
                  {section.title}
                </h4>
                <ul className="space-y-3 text-sm">
                  {section.links.map((link) => (
                    <li key={link.path}>
                      <Link 
                        to={link.path} 
                        className="text-white/70 hover:text-white inline-flex items-center gap-1.5 transition hover:translate-x-0.5"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h4 className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-saffron-300">Newsletter</h4>
              <p className="text-sm text-slate-400">Analysis and data on EU–India cooperation, by email.</p>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <div className="relative flex overflow-hidden rounded-full bg-white/[0.06] p-1 ring-1 ring-white/15 transition focus-within:ring-saffron">
                  <div className="pl-3 flex items-center justify-center text-slate-500">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Email address"
                    className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-500"
                    disabled={status === "loading"}
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="shrink-0 rounded-full bg-saffron px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition-colors hover:bg-white hover:text-ink"
                  >
                    {status === "loading" ? "…" : "Subscribe"}
                  </button>
                </div>
              </div>
              {message && (
                <p className={`text-[11px] font-medium uppercase tracking-wider ${status === "success" ? "text-green-400" : "text-red-400"}`}>
                  {message}
                </p>
              )}
            </form>

            {/* LinkedIn Follow Company Widget */}
            <div className="pt-4 border-t border-white/10 mt-6 space-y-2">
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Follow Us
              </span>
              <LinkedInFollowButton companyId="118084012" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="wrap py-6 text-xs flex flex-col md:flex-row justify-between items-center gap-4 text-white/50">
          <p>© {year} EU–India Connect. Operated by DIALEKTIKA. All rights reserved.</p>
          <Link to="/sitemap" className="hover:text-white">
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
}